/**
 * Headers for the /v2 and /v3 proxy to the Verifik API.
 *
 * The address comes from `x-real-ip` on the request Routing Middleware
 * receives. Vercel sets it to the address its edge accepted and replaces any
 * visitor-supplied value before middleware runs. `request.ip` is used only
 * when `x-real-ip` is not exactly one IP. A visitor cannot set that property.
 *
 * `x-forwarded-for` and `x-vercel-forwarded-for` are never the source. All
 * visitor forwarding headers and internal proxy/middleware headers are stripped
 * first, then set to the single platform address (`x-verifik-client-ip` +
 * standard forwarding headers) alongside `x-verifik-edge-secret`.
 *
 * The body is not read (`skipMiddlewareRequestBody: true`). Middleware rewrites
 * the request so the platform proxies uploads and response streams.
 */

const { isIP } = require('node:net');

const PRODUCTION_ORIGIN = 'https://api.verifik.co';
const STAGING_ORIGIN = 'https://sandbox-api.verifik.co';
const STAGING_HOSTS = new Set([
    'sandbox-access.verifik.co',
    'sandbox-auth.verifik.co',
    'staging-access.verifik.co',
]);

const EDGE_SECRET_HEADER = 'x-verifik-edge-secret';
const CLIENT_IP_HEADER = 'x-verifik-client-ip';
const EDGE_SECRET_MIN_LENGTH = 24;
const EDGE_SECRET_MAX_LENGTH = 4096;

/** Replaced with the platform IP, or removed when that IP is missing. */
const REPLACED_WITH_PLATFORM_IP = [
    'x-vercel-forwarded-for',
    'x-forwarded-for',
    'x-real-ip',
    'forwarded',
    'cf-connecting-ip',
    CLIENT_IP_HEADER,
];

/**
 * Visitor-supplied names that must not be copied. The platform IP headers
 * are added back afterwards. `x-middleware-*` would be interpreted as
 * rewrite instructions if they were copied into the override list.
 */
const STRIPPED = new Set([
    ...REPLACED_WITH_PLATFORM_IP,
    EDGE_SECRET_HEADER,
    'host',
    'connection',
    'keep-alive',
    'proxy-connection',
    'transfer-encoding',
    'te',
    'trailer',
    'upgrade',
    'x-verifik-bridge',
    'true-client-ip',
    'x-client-ip',
    'x-cluster-client-ip',
    'fastly-client-ip',
    'x-forwarded-host',
    'x-forwarded-proto',
    'x-vercel-trusted-oidc-idp-token',
    'x-vercel-protection-bypass',
    'x-vercel-set-bypass-cookie',
]);

const PLATFORM_COOKIE_NAMES = new Set(['_vercel_jwt', '_vercel_session']);

/**
 * @param {string} name
 * @returns {boolean}
 */
function isStripped(name) {
    const key = name.toLowerCase();
    return STRIPPED.has(key) || key.startsWith('x-middleware-');
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
function trustedClientIp(value) {
    if (typeof value !== 'string') return null;
    const ip = value.trim();
    if (!ip || ip.length > 64) return null;
    if (/[\s,]/.test(ip) || ip.includes('%')) return null;
    const version = isIP(ip);
    if (version !== 4 && version !== 6) return null;
    return ip;
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined> | undefined} env
 * @returns {string | null}
 */
function readEdgeSecret(env) {
    const value = env?.TRUSTED_EDGE_PROXY_SECRET;
    if (typeof value !== 'string') return null;
    if (value.length < EDGE_SECRET_MIN_LENGTH || value.length > EDGE_SECRET_MAX_LENGTH) return null;
    if (/^[\t ]+$/.test(value)) return null;
    // A CTL would split the header or make Headers.set throw.
    if (/[\u0000-\u001F\u007F]/.test(value)) return null;
    return value;
}

/**
 * @param {string} ip
 * @returns {string}
 */
function formatForwarded(ip) {
    if (ip.includes(':')) return `for="[${ip}]"`;
    return `for=${ip}`;
}

/**
 * @param {Headers} headers
 */
function stripPlatformCookies(headers) {
    const raw = headers.get('cookie');
    if (!raw) return;
    const kept = raw
        .split(';')
        .map((part) => part.trim())
        .filter((part) => {
            const name = part.split('=')[0]?.trim().toLowerCase();
            return name && !PLATFORM_COOKIE_NAMES.has(name);
        });
    if (kept.length === 0) headers.delete('cookie');
    else headers.set('cookie', kept.join('; '));
}

/**
 * One address on every forwarding header the API or a later proxy might read.
 * @param {Headers} headers
 * @param {string | null} ip
 */
function writePlatformIp(headers, ip) {
    if (!ip) return;
    headers.set(CLIENT_IP_HEADER, ip);
    headers.set('x-vercel-forwarded-for', ip);
    headers.set('x-forwarded-for', ip);
    headers.set('x-real-ip', ip);
    headers.set('forwarded', formatForwarded(ip));
    headers.set('cf-connecting-ip', ip);
}

/**
 * @param {{ headers?: { get?: (name: string) => string | null } }} request
 * @param {string} name
 * @returns {string | null}
 */
function readHeader(request, name) {
    try {
        const value = request?.headers?.get?.(name);
        return typeof value === 'string' ? value : null;
    } catch {
        return null;
    }
}

/**
 * Platform client IP from Vercel's `x-real-ip` (with `request.ip` fallback).
 * Forwarding lists are not consulted.
 * @param {{ headers?: { get?: (name: string) => string | null }, ip?: unknown }} request
 * @param {unknown} [headerIp]
 * @returns {{ ip: string | null, source: 'x-real-ip' | 'request.ip' | 'none' }}
 */
function platformClientIp(request, headerIp) {
    const fromHeader = trustedClientIp(headerIp === undefined ? readHeader(request, 'x-real-ip') : headerIp);
    if (fromHeader) return { ip: fromHeader, source: 'x-real-ip' };

    let runtimeIp = null;
    try {
        runtimeIp = request?.ip;
    } catch {
        runtimeIp = null;
    }
    const fromRuntime = trustedClientIp(runtimeIp);
    if (fromRuntime) return { ip: fromRuntime, source: 'request.ip' };
    return { ip: null, source: 'none' };
}

/**
 * @param {Headers} incoming
 * @param {{ trustedIp: unknown, secret: string | null, forwardedHost: string | null, forwardedProto: string | null }} options
 * @returns {{ headers: Headers, ip: string | null }}
 */
function buildUpstreamHeaders(incoming, options) {
    const headers = new Headers(incoming);
    for (const key of [...headers.keys()]) {
        if (isStripped(key)) headers.delete(key);
    }
    stripPlatformCookies(headers);

    const ip = trustedClientIp(options.trustedIp);
    writePlatformIp(headers, ip);
    if (options.forwardedHost) headers.set('x-forwarded-host', options.forwardedHost);
    if (options.forwardedProto) headers.set('x-forwarded-proto', options.forwardedProto);
    if (options.secret) headers.set(EDGE_SECRET_HEADER, options.secret);
    return { headers, ip };
}

/**
 * @param {URL} url
 * @param {Record<string, string | undefined> | undefined} env
 * @returns {{ kind: 'production' | 'staging', destination: string, attachSecret: boolean } | null}
 */
function resolveProxy(url, env) {
    const path = url.pathname;
    const isV2 = path === '/v2' || path.startsWith('/v2/');
    const isV3 = path === '/v3' || path.startsWith('/v3/');
    if (!isV2 && !isV3) return null;
    if (path.includes('\\') || path.includes('\0')) return null;

    const host = url.hostname.toLowerCase();
    const staging = STAGING_HOSTS.has(host) || env?.VERCEL_ENV !== 'production';
    const origin = staging ? STAGING_ORIGIN : PRODUCTION_ORIGIN;
    let destination;
    try {
        destination = new URL(path + url.search, origin);
    } catch {
        return null;
    }
    if (destination.origin !== origin) return null;
    if (!destination.pathname.startsWith('/v2') && !destination.pathname.startsWith('/v3')) return null;
    if (destination.username || destination.password) return null;
    return {
        kind: staging ? 'staging' : 'production',
        destination: destination.href,
        attachSecret: true,
    };
}

/**
 * @param {{ url: string, headers: Headers, ip?: unknown }} request
 * @param {{ env?: Record<string, string | undefined>, headerIp?: unknown }} [options]
 * @returns {{ destination: string, headers: Headers, ip: string | null, kind: string } | null}
 */
function proxyDecision(request, options = {}) {
    const url = new URL(request.url);
    const resolved = resolveProxy(url, options.env);
    if (!resolved) return null;

    const secret = readEdgeSecret(options.env);
    const chosen = platformClientIp(request, options.headerIp);

    const built = buildUpstreamHeaders(request.headers, {
        trustedIp: chosen.ip,
        secret: resolved.attachSecret ? secret : null,
        forwardedHost: url.host,
        forwardedProto: url.protocol.replace(/:$/, ''),
    });
    return { destination: resolved.destination, headers: built.headers, ip: built.ip, kind: resolved.kind };
}

module.exports = {
    PRODUCTION_ORIGIN,
    STAGING_ORIGIN,
    STAGING_HOSTS,
    CLIENT_IP_HEADER,
    EDGE_SECRET_HEADER,
    trustedClientIp,
    readEdgeSecret,
    platformClientIp,
    buildUpstreamHeaders,
    resolveProxy,
    proxyDecision,
};

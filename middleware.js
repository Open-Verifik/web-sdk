/**
 * /v2 and /v3 proxy. Rewrites to the Verifik API (sandbox-api.verifik.co on
 * staging/preview hosts, api.verifik.co on production) with the platform
 * client IP and edge secret. Does not read the body
 * (`skipMiddlewareRequestBody: true`), so uploads and response streams stay on
 * the platform proxy.
 */

import { proxyDecision } from './trusted-client-ip.cjs';

export const config = {
    matcher: ['/v2', '/v2/:path*', '/v3', '/v3/:path*'],
    runtime: 'nodejs',
};

function rewriteUpstream(destination, requestHeaders) {
    const headers = new Headers();
    headers.set('x-middleware-rewrite', destination);
    const keys = [];
    for (const [key, value] of requestHeaders) {
        headers.set(`x-middleware-request-${key}`, value);
        keys.push(key);
    }
    if (keys.length > 0) headers.set('x-middleware-override-headers', keys.join(','));
    return new Response(null, { headers });
}

export default async function middleware(request) {
    try {
        const decision = proxyDecision(request, {
            env: process.env,
        });
        if (!decision) {
            console.error('trusted-edge-proxy: no upstream for API path');
            return new Response('Bad gateway', { status: 502 });
        }
        if (!decision.ip) {
            console.error('trusted-edge-proxy: platform client IP missing; visitor forwarding headers were removed');
        }
        return rewriteUpstream(decision.destination, decision.headers);
    } catch (error) {
        console.error('trusted-edge-proxy: failed to build the upstream request', error && error.name);
        return new Response('Bad gateway', { status: 502 });
    }
}

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { proxyDecision } = require('./trusted-client-ip.cjs');

const SECRET = 'test-trusted-edge-proxy-secret-24-plus-chars';

describe('web-sdk trusted-client-ip middleware', () => {
    it('routes production /v2 and /v3 to api.verifik.co with platform IP and edge secret', () => {
        for (const path of ['/v2/projects/kyc/ip-location?foo=bar', '/v3/app-registrations']) {
            const req = {
                url: `https://auth.verifik.co${path}`,
                headers: new Headers({
                    'x-real-ip': '203.0.113.10',
                    'x-forwarded-for': '1.1.1.1, 8.8.8.8',
                    'x-verifik-client-ip': '1.1.1.1',
                    'x-verifik-edge-secret': 'spoofed-secret',
                    'x-middleware-rewrite': 'https://evil.example',
                    'authorization': 'Bearer tok',
                }),
            };
            const d = proxyDecision(req, { env: { VERCEL_ENV: 'production', TRUSTED_EDGE_PROXY_SECRET: SECRET } });
            assert.ok(d);
            assert.equal(d.kind, 'production');
            assert.equal(d.destination, `https://api.verifik.co${path}`);
            assert.equal(d.ip, '203.0.113.10');
            assert.equal(d.headers.get('x-verifik-client-ip'), '203.0.113.10');
            assert.equal(d.headers.get('x-verifik-edge-secret'), SECRET);
            assert.equal(d.headers.get('x-forwarded-for'), '203.0.113.10');
            assert.equal(d.headers.get('x-middleware-rewrite'), null);
            assert.equal(d.headers.get('authorization'), 'Bearer tok');
        }
    });

    it('routes staging hosts and preview deploys to sandbox-api.verifik.co with edge secret', () => {
        for (const [host, vercelEnv] of [
            ['sandbox-access.verifik.co', 'preview'],
            ['sandbox-auth.verifik.co', 'preview'],
            ['sandbox-access.verifik.co', 'production'],
            ['web-abc123.vercel.app', 'preview'],
        ]) {
            const req = {
                url: `https://${host}/v2/projects/kyc/ip-location`,
                headers: new Headers({ 'x-real-ip': '198.51.100.7' }),
            };
            const d = proxyDecision(req, { env: { VERCEL_ENV: vercelEnv, TRUSTED_EDGE_PROXY_SECRET: SECRET } });
            assert.ok(d);
            assert.equal(d.kind, 'staging');
            assert.equal(d.destination, 'https://sandbox-api.verifik.co/v2/projects/kyc/ip-location');
            assert.equal(d.headers.get('x-verifik-client-ip'), '198.51.100.7');
            assert.equal(d.headers.get('x-verifik-edge-secret'), SECRET);
        }
    });

    it('strips spoofed IP headers when platform IP is missing and omits short/missing secret', () => {
        const req = {
            url: 'https://auth.verifik.co/v2/projects/kyc/ip-location',
            headers: new Headers({
                'x-forwarded-for': '1.1.1.1',
                'x-verifik-client-ip': '1.1.1.1',
                'x-verifik-edge-secret': 'visitor-secret',
            }),
        };
        const d = proxyDecision(req, { env: { VERCEL_ENV: 'production', TRUSTED_EDGE_PROXY_SECRET: 'too-short' } });
        assert.ok(d);
        assert.equal(d.ip, null);
        assert.equal(d.headers.get('x-verifik-client-ip'), null);
        assert.equal(d.headers.get('x-forwarded-for'), null);
        assert.equal(d.headers.get('x-verifik-edge-secret'), null);
    });

    it('returns null for non-API paths', () => {
        const req = {
            url: 'https://auth.verifik.co/sign-in',
            headers: new Headers({ 'x-real-ip': '203.0.113.10' }),
        };
        assert.equal(proxyDecision(req, { env: { VERCEL_ENV: 'production', TRUSTED_EDGE_PROXY_SECRET: SECRET } }), null);
    });
});

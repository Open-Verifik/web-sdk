# Verifik Web SDK (`access.verifik.co`)

The official hosted web application powering **Verifik SmartAccess** (passwordless authentication, OIDC, Passkeys/WebAuthn, Magic Links, TOTP MFA, Action-Bound Step-Up Auth), **SmartEnroll** (KYC onboarding, document scanning, Document Liveness, iBeta Level 2 face biometrics), **Verify Business (KYB)**, and **SmartLink v3**.

- **Production host**: `https://access.verifik.co`
- **Documentation**: [`https://docs.verifik.co`](https://docs.verifik.co)
- **Developer Console & API Tokens**: [`https://ai.verifik.co/settings/api-key`](https://ai.verifik.co/settings/api-key)
- **Status Monitor**: [`https://ai.verifik.co/smart-monitor/status-check`](https://ai.verifik.co/smart-monitor/status-check)

---

## Hosted Flow Routes

All customer-facing verification and authentication flows are served directly from `https://access.verifik.co` (redirect or `<iframe>` with `allow="camera; microphone; publickey-credentials-get"`):

| Product / Flow | Route Pattern | Purpose |
| :--- | :--- | :--- |
| **SmartAccess Sign-In** | `/sign-in/:projectId` | Passwordless OTP (Email/SMS/WhatsApp), Passkeys, Magic Links, TOTP MFA, Face Login, and OIDC |
| **SmartEnroll Sign-Up (KYC)** | `/sign-up/:projectId` | Hosted onboarding with form collection, document scan/upload, Document Liveness, and Face Liveness |
| **Session Handoff** | `/s/:code` | Short-code continuation & resumable SmartEnroll / SmartAccess sessions |
| **Action-Bound Step-Up Auth** | `/step-up/:challengeId` | Fail-closed AAL2 Passkey/TOTP challenge returning ES256 JWKS proof tokens |
| **Magic Link Verification** | `/magic-link` | Cross-browser magic-link sign-in confirmation and MFA challenge |
| **Standalone Biometric / ID Verify** | `/verify` | Modular document, selfie, and HumanID verification shell |
| **Business Verification (KYB)** | `/verify-business` · `/k/:code` | Multi-step corporate profile, corporate documents, and legal representative KYC |
| **SmartLink v3** | `/l/:code` · `/link/:code` | Hosted SmartLink verification resolver and completion receipt |

---

## Embedding in an Iframe

```html
<iframe
  src="https://access.verifik.co/sign-up/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik Verification Flow"
></iframe>
```

> **Security**: Hosted project URLs use public project identifiers only. Never expose server-side `VERIFIK_TOKEN` or `VERIFIK_API_TOKEN` JWTs in browser bundles.

---

## Key Capabilities

### SmartAccess
- **Passwordless Authentication**: Email OTP, SMS/WhatsApp OTP, single-use Magic Links, FIDO2/WebAuthn Passkeys, RFC 6238 TOTP MFA, and biometric face login.
- **Standards-Based OIDC**: Authorization Code + PKCE (`S256`) with ES256 JWKS signing and action-bound Step-Up proofs.
- **Custom Branding**: Configurable logos, colors, and localized messaging across 10 languages.

### SmartEnroll (KYC) & Verify Business (KYB)
- **Guided Capture**: Camera-based ID scanning (including Colombian PDF417 barcode decoding via `zxing-wasm`) and document upload with automatic quality checks.
- **Anti-Spoofing & Biometrics**: Document Liveness presentation attack detection and iBeta Level 2 passive face liveness + 1:1 comparison.
- **KYB Dossiers**: Multi-step company profile, tax/registry document slots, compliance notes for pending documents, and legal representative biometric KYC.

---

## Local Development

### Prerequisites
- Node.js 18+ (Node 22 recommended; matches CI)
- npm 9+

### Commands

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4200)
npm start

# Production build
npm run build

# Testing environment build
npm run build:testing

# Type-check app and unit test specs
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.spec.json --noEmit

# CI smoke check (imports, templates, styles, and all i18n JSON files)
node scripts/verify-tracked-imports.js

# Translation parity check across all 10 languages
npm run check-translations -- --i-am-an-agent
```

### Development-Only Test Routes

In non-production builds (`environment.production === false`), isolated component test routes are mounted under `/dev-test/*` and automatically excluded from production builds:

- `http://localhost:4200/dev-test/demo-components` — Demo mode harness for Smart Upload, Smart Scanner, and Smart Liveness (see [`src/app/modules/dev-test/DEMO_COMPONENTS_TEST.md`](src/app/modules/dev-test/DEMO_COMPONENTS_TEST.md))
- `http://localhost:4200/dev-test/smart-liveness` — Isolated Smart Liveness test harness (see [`src/app/modules/dev-test/README.md`](src/app/modules/dev-test/README.md))
- `http://localhost:4200/dev-test/theme-test` — Branding & theme preview

---

## Internationalization (10 Languages)

Translations live in `src/assets/i18n/` (`en`, `es`, `br`, `fr`, `it`, `cn`, `kr`, `in`, `ph`, `ru`). See [`TRANSLATION_README.md`](TRANSLATION_README.md) and [`scripts/README.md`](scripts/README.md) for the translation workflow.

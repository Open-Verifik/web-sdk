# Translation Management Guide

This project ships with 10 localized UI bundles in `src/assets/i18n/` managed by `@ngneat/transloco` and three automation scripts in `scripts/`.

## Supported Languages

| File | Language | Role |
| :--- | :--- | :--- |
| `src/assets/i18n/en.json` | English | Master source of truth (1,588 keys) |
| `src/assets/i18n/es.json` | Spanish | Localized UI |
| `src/assets/i18n/br.json` | Portuguese (Brazil) | Localized UI |
| `src/assets/i18n/fr.json` | French | Localized UI |
| `src/assets/i18n/it.json` | Italian | Localized UI |
| `src/assets/i18n/cn.json` | Chinese (Simplified) | Localized UI |
| `src/assets/i18n/kr.json` | Korean | Localized UI |
| `src/assets/i18n/in.json` | Hindi (India) | Localized UI |
| `src/assets/i18n/ph.json` | Filipino (Philippines) | Localized UI |
| `src/assets/i18n/ru.json` | Russian | Localized UI |

---

## Scripts Overview (`scripts/`)

1. **`scripts/check-translations.js`** (`npm run check-translations -- --i-am-an-agent`)
   - Compares every locale file against `src/assets/i18n/en.json`.
   - Removes excess keys not present in `en.json`.
   - Writes any missing keys into `scripts/missing-translations.json` with instructions for translating them.
2. **`scripts/apply-translations.js`** (`npm run apply-translations`)
   - Applies completed translations from `scripts/missing-translations.json` into all locale files while preserving nested structure and valid JSON.
   - Warns if any `[TO TRANSLATE]` or `TODO` placeholder remains.
3. **`scripts/merge-translations.js`** (`npm run translations:merge`)
   - Merges modular section files from `src/assets/i18n/sections/` when working on section-scoped translation bundles.
4. **`scripts/verify-tracked-imports.js`** (`node scripts/verify-tracked-imports.js`)
   - Runs in CI (`.github/workflows/ci-smoke-check.yml`) to verify all TypeScript imports, templates, styles, and every i18n JSON file parse cleanly.

---

## Standard Workflow

1. Add or update keys in `src/assets/i18n/en.json` first.
2. Run the parity checker:
   ```bash
   npm run check-translations -- --i-am-an-agent
   ```
3. Translate all entries written to `scripts/missing-translations.json` (preserve `{{variable}}` interpolation placeholders verbatim).
4. Apply the translations across all language files:
   ```bash
   npm run apply-translations
   ```
5. Re-verify zero missing/excess keys and valid JSON:
   ```bash
   npm run check-translations -- --i-am-an-agent
   node scripts/verify-tracked-imports.js
   ```

See [`scripts/README.md`](scripts/README.md) for additional examples and safety guarantees.

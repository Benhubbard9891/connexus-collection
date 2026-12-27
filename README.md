# Connexus Collection 1.2

**Live site:** https://benhubbard9891.github.io/connexus-collection/

12 working, local-first web apps built from the operational patterns in Connexus Verdant, Torque and Estate. A shared security engine, purpose-specific forms, and consistent navigation replace copied single-file forks.

| App | Workflows |
|---|---|
| Verdant | Sites; landscape and irrigation jobs |
| Torque | Vehicle intake; repair work orders |
| Estate | Property records; maintenance requests |
| Climate | HVAC systems; service visits |
| Stock | Inventory; restock requests; reorder thresholds |
| Forge | Asset condition; service log |
| Dispatch | Crew availability; assignments |
| Ledger | Estimates with quantity × rate totals; manual expenses |
| Beacon | Incident records; follow-up actions |
| Sentinel | Risk scoring; controls and evidence references |
| Atelier | Deliverables; acceptance criteria; decisions |
| Archive | Provenance notes; commitments |

## Theme update

The visual system follows the supplied ELSO-Ω Enterprise Platform reference: near-black background, blue-black panels, gold accents, cyan highlights, crimson destructive actions, monospace labels, dotted hero texture and a gold-to-cyan headline. All styles are bundled locally. Existing vault keys, schema, storage namespaces and URLs are unchanged.

## Use online or offline — no runtime dependencies

**Website:** open once over HTTPS and wait for “Offline ready.” Then disconnect, reload, open any workspace and use the full collection. Only app files enter the offline cache; vaults remain encrypted in browser storage. A browser can evict caches/storage, so keep a portable copy and encrypted backups.

**Portable:** open `portable/Connexus-Offline.html` in a supported browser. Everything is embedded; no server, Node, Python, package installation, CDN, fonts or network connection is required. The file includes the security guide. Chromium desktop was tested; some mobile file viewers do not support local-file JavaScript/storage. Use the cached HTTPS edition on those devices. Do not use private browsing for persistent records.

**Data transfer:** hosted, localhost and file editions use separate storage. Export an encrypted backup, create a vault in the destination and restore with the backup passphrase. Keep the portable file path/name stable. There is no cloud record sync.

**Optional development:** `python3 serve.py` serves public/ at http://localhost:8765 using Python's standard library. `node build.mjs` rebuilds the portable edition, offline hash manifest and dist/ using Node's standard library. Neither is needed to use the delivered portable file. After source edits, run the build so hashes match. Editing generated portable executable blocks without rebuilding causes CSP to reject them.

Create a separate vault for each workspace. Add/edit/delete records, search, filter status, complete work, export encrypted backups and restore into a new vault. New passphrases require 20–256 characters; existing vaults remain compatible. Vaults lock after five idle minutes, when hidden and on departure. No payment execution, AI calls, map lookups or external application dependencies.

## Offline updates and integrity

Each release precaches an exact allow-list of seven static assets, verified by SHA-256 before installation and at each cached read. Worker code changes also change the cache identity. Partial/bad installs retain the previous release. Updates wait for existing collection tabs to close; no `skipWaiting` is used. The worker does not cache arbitrary navigation/authentication responses, POST requests or vault data. Only same-origin static asset downloads are needed for updates.

Hashes detect corruption/mixed releases; they do not authenticate against a compromised server that replaces code and hashes together. The portable file has CSP hashes for its inline JavaScript and CSS, with network requests and workers disabled. It still requires trusted file bytes, a trustworthy browser and device. Offline access uses the vault passphrase and cannot recheck online account revocation.

If cache integrity fails, do not clear all site data without first securing encrypted backups. Use the portable edition and restore a backup while recovering the website's cached app installation. Browser-specific storage eviction/recovery is outside the application's control.

## Verification

Node 20+: `npm test` runs the dependency-free security engine tests. `QA_OUTPUT=/path/to/screenshots node tests/browser.mjs` runs end-to-end tests with Playwright installed and the local server running. Set `CHROMIUM_EXECUTABLE` to use an existing compatible Chromium binary instead of Playwright’s default. The browser tests create their own test vaults in an isolated browser context. `node tests/offline-browser.mjs` covers actual offline and portable workflows using the same browser configuration. See TEST-RESULTS.md for the executed checks.

## Security boundaries

See public/security.html for the complete threat model and recovery process. Encryption at rest is not protection against compromised code, browsers, extensions or endpoints. All apps share one origin. No authentication service, role-based access, multi-user sync, signed audit history, anti-rollback, or independent security certification is claimed. Workspaces and encrypted backups are limited to 2,000 records per section and a 5 MiB plaintext vault.

The encrypted v1 format is deliberately new. Supplied example vaults are not silently imported. Reviewed migration, cross-app foreign-key relationships, calendars, attachment storage and maps are not implemented. Related records use explicit human-readable reference fields. This is an individual operations toolkit, not a replacement for accounting, regulated case management, or safety-critical control software.

## Source map

- public/catalog.js: application definitions and field schemas
- public/core.js: validation, cryptography and versioned envelope
- public/offline.js and sw-template.js: offline registration and verified asset cache
- portable/Connexus-Offline.html: ready-to-open self-contained edition
- build.mjs: standard-library-only packaging
- public/app.js: working UI, storage transactions, lock lifecycle and backup flows
- public/style.css: responsive collection theme
- public/_headers: production static security headers
- serve.py: localhost-only development server
- tests/: reproducible validation

Original uploaded files are unchanged. Keys differ by vault; same-origin code is a shared trust boundary. Web Locks serialize saves, and revision checks reject stale writes. No plaintext CSV export is provided.

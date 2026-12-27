# Changelog

## 1.2 — 2026-10-05

- Added verified application-only offline caching, coherent release updates and cache-read integrity checks.
- Added a self-contained portable HTML edition with hashed CSP and zero network requirements.
- Tightened locking to five idle minutes and immediate hidden-page locking.
- Required 20-character new passphrases while retaining existing vault compatibility.
- Rejected writes/exports when stored ciphertext differs from the unlocked snapshot.
- Added browser offline/reconnection/portable tests and worker failure-isolation tests.

## 1.1 — 2026-10-05

- Matched the supplied ELSO visual system across collection, vault screens, records, dialogs and security guide.
- Added keyboard skip navigation, reduced-motion support and a forced-colors headline fallback.
- Corrected restoration from the back/forward cache to show a locked vault instead of a blank screen.
- Corrected default status selections on new records.
- Made validation feedback visible inside modal dialogs.
- Added contrast and bundled-resource checks; extended browser tests for restored-page lifecycle, theme and mobile layouts.
- Preserved the v1 encryption envelope, vault storage namespaces and existing records.

## 1.0 — 2026-10-05

- Initial 12-workspace local operations collection.

# Verification — v1.2, 2026-10-05

## Automated checks — PASS

Executed with Node 24.19.0:

- All 12 application schemas accept populated records in both sections.
- Unknown record keys, future schema versions, invalid enum values, negative quantities, non-finite numbers, invalid dates and out-of-range risk scores are rejected.
- AES-GCM round trips preserve records. Repeated saves use different IVs; keys are non-extractable; encrypted envelopes do not contain record plaintext.
- Wrong passwords, changed ciphertext, changed authenticated revision/workspace identifiers, extra envelope keys and malformed IVs are rejected.
- Theme foreground/background pairs meet 4.5:1 text contrast; form boundaries meet 3:1 against surrounding surfaces.
- Static pages retain restrictive content security policies and reference only bundled assets.
- JavaScript syntax and git whitespace checks pass.

## Browser workflows — PASS

Executed with Playwright and local Chromium 153.0.8010.0. The previous missing-browser limitation was resolved using an isolated QA browser installation. No browser or QA dependency is required by the delivered apps.

- Created vaults and saved records in both sections of every app (24 sections).
- Confirmed stored ciphertext does not contain test record titles.
- Rejected incorrect passphrases; unlocked with the correct passphrase.
- Rendered HTML-like input as literal text, without creating image elements.
- Searched and edited records.
- Exported encrypted backups, rejected conflicting restore IDs, and restored backups into a fresh vault.
- Rotated a passphrase and unlocked with the new passphrase.
- Removed visible records on locking and locked the stale tab after another tab saved.
- Exercised pagehide/pageshow with the persisted flag: the restored page displays a locked vault. This simulates lifecycle delivery; it does not assert that every browser's bfcache eligibility policy is identical.
- Checked the collection at 1440px desktop and 390px mobile widths, mobile workspace and modal rendering, and collection overflow at 200% text size.
- Observed no page runtime errors in the primary test page.

## Visual review — PASS

Inspected desktop collection and mobile workspace/dialog screenshots. The reference's near-black and blue-black surfaces, gold/cyan accents, monospace labels, fine borders and gradient heading are present. Forms, focus indicators and actions are legible. The decorative background overflow discovered at 200% text size was fixed and the browser suite rerun successfully.

## Fixes from validation

1. Restoring a suspended page could leave the UI blank; it now returns locked.
2. New select fields could start without a status; they now use the first valid option.
3. Dialog errors were shown behind the modal backdrop; feedback now also appears inside the dialog.
4. Decorative overflow and narrow-width text wrapping were corrected for enlarged text.

## Online/offline validation — PASS

- Browser loaded and installed the application online, then reloaded with networking disabled.
- Unlocked online-created records offline, created offline records, exported an encrypted backup, used another workspace, opened a new offline tab and returned online without losing records.
- Confirmed the application cache contains exactly seven static assets and no test record plaintext.
- Deliberately corrupted a cached asset; worker returned an integrity error instead of serving it.
- Opened the portable HTML via file URL with networking disabled, created records, reloaded/unlocked, opened the embedded guide and observed zero HTTP requests or page errors.
- Delivered a hidden-page event to an unlocked portable vault; the UI locked and removed records.
- Worker unit tests reject bad installations while retaining the old release, prune only Connexus caches, and ignore foreign origins, authentication routes and POST requests.
- Verified portable script/style hashes against CSP, with no external script/style references.
- Existing 12-workspace browser regression suite passes after these changes.

## Scope

Tests exercise the local application and supplied local CSP headers. Production deployment success is verified separately; production response headers and offline registration behind the hosting authentication gateway were not inspected. The tested portable edition provides a network-independent alternative if the gateway restricts service workers. Cross-browser coverage, independent penetration testing, formal accessibility certification, performance benchmarks and compliance auditing were not performed. The supplied ELSO file was used as a style reference, not as evidence for its security/telemetry claims.

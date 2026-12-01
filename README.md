# Fix 01 — native HEX input (0.3-alpha.2.1-PWA)

Replaces the temporary Decker text dialog with a native HTML form. The actual iPad failure occurred for valid HEX values; earlier automated tests bypassed real text entry. The precise Safari-specific cause is not confirmed. The new form isolates touch, keyboard and clipboard events from the Decker body handlers, accepts six digits with or without #, shows a preview, and has explicit Use colour / Cancel buttons. It uses the unchanged palette allocator and original Lil changetool handler. Existing compatible saved projects receive the updated button script on load.

Deploy by uploading all 13 root-level files to the existing GitHub Pages repository, then close all app instances and reopen online after deployment. Confirm browser title 0.3-alpha.2.1-PWA. Tap HEX, tap the text field if the keyboard does not open automatically, enter 638BC4, tap Use colour, draw, repeat with E8A6C0. Both colours should remain. Test pasting, invalid input, Cancel, original markers, undo, cropping and offline launch. Custom-colour GIF export remains blocked until Task 13D. Use expendable test drawings.

Automated tests: node tests/run.cjs. All suites passed using mocked browser APIs, including the new form submission handlers. Actual iPad keyboard, clipboard, and touch event behavior remain unverified. Earlier documentation below describes the baseline implementation; where it refers to the old Decker dialog, the native form supersedes it.

---

# WigglyPaint 0.3-alpha.2-PWA — Task 13C

Unofficial development build based on `WigglyPaint_Task13B_0.3-alpha.1-PWA.zip`. Integrates all 207 additional document-owned HEX colour identifiers (48–254) with the original markers and both rendering pipelines. The accepted 0.2.1 canvas (710 × 522, three animation buffers) and 512 × 342 logical interface are retained. The only new visible control is a temporary **HEX** button beside the mirror buttons beneath the canvas.

## Use the new colours
1. Open a drawing and tap **HEX**. Enter a six-digit `#RRGGBB` value, e.g. `#638BC4`, and confirm. Leave the input empty to cancel. The existing Decker input dialog/keyboard is used.
2. Draw with the selected custom marker. Select another HEX to allocate a different colour, or enter the same HEX to reuse it. Previous strokes retain their colours. Select an original brush or marker normally to switch back. Marker size, mirroring, undo and eraser still use the original controls.
3. **Do not rely on GIF export for custom artwork in this alpha.** The app's Export button rejects custom-colour drawings with an explanatory warning until Task 13D; original-colour-only artwork can still be exported. Save custom work via File → Save As as an editable `.deck` (test this on iPad first). Keep backups. Do not clear browser data with unsaved work.
4. Capacity is 207 unique custom colours per document lifetime; IDs are not reclaimed even when strokes are erased. No new custom-colour swatch gallery or recent-colour list is included yet.

## Deploy and test
Read UPDATE.md. Use a separate test repository if preserving the current stable installation matters. Upload the root-level application files; `tests/` is developer-only. This is an alpha, not yet accepted on iPad. No new external dependencies. Offline operation requires a successful initial online cache install. No autosave.

## Reproducible tests
Run `node tests/run.cjs` from this folder with Node.js 22+. No npm packages needed. See `tests/RESULTS.txt` and TECHNICAL.md. These tests execute the actual Decker runtime and Lil interpreter in a mocked DOM/canvas environment, not WebKit or a real iPad. The test verifies raw rendered RGB values, not the physical display.

See LICENSE.txt and ATTRIBUTION.txt. Upstream exact copyright notices still need verification before public redistribution.

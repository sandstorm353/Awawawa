# Task 16 — 0.3-beta.3-PWA

Baseline: WigglyPaint_Task15_Followup_0.3-beta.2.1-PWA.zip. The extracted index.html was checked against the archive byte for byte.

## Resolution
The new Resolution menu is inserted before Help on the main drawing card using Decker's native menu_bar/menu_check functions and FONT_MENU bitmap font, including blocky digits. It uses ASCII x (the font's reliable multiplication label). The active item has a checkmark. The full logical UI remains 512×342 and the uncropped target widget remains 355×261. The canvas scale is 1 or 0.5, yielding 355×261 or 710×522 actual pixel buffers, respectively. All three buffers and the preview use the chosen scale. Existing scale-dependent coordinates are retained. The existing high-detail compositor handles the 0.5 case, while the original logical renderer handles the 1 case; both disable interpolation at display scaling.

wpSetResolution switches scales, clears frames, resets target/preview size and position, resets crop margins, preview transformations and undo history. wpRequestResolution requests confirmation via the browser for a non-empty canvas. The same-resolution choice is a no-op. No automatic save/conversion occurs. Current tools and local colour preferences remain. Document palette mappings are retained to avoid invalidating other persistent images; the 207-entry allocation limit remains per document, not reset by resolution switching. The default embedded document remains high resolution.

Lil setframes, obliterate, crop preview and uncrop now derive pixel dimensions from the selected scale rather than dividing/multiplying by a hardcoded two. wpUpgradeResolution migrates corresponding scripts in older compatible 512×342 WigglyPaint documents. The canvas scale persists in saved decks. The original brush, drag and extended GIF conversion routines were compared byte-for-byte with the baseline and are unchanged.

## Undo
wpBackup snapshots all three frame images before each existing backup point (stroke begin, obliterate, crop/transform apply). A document-keyed WeakMap keeps up to ten snapshots, discarding the oldest. wpUndo pops the newest and calls the existing Lil setframes path; it does not push a new snapshot. The existing history field retains the latest snapshot for compatibility. Older saved undo history is not imported into the new session stack. Undo does not revert palette edits or tool selection. With three 8-bit frames the raw snapshot stack requires about 2.65 MiB at original resolution or 10.60 MiB at high resolution, excluding runtime copies and serialized fields. Empty undo changes nothing. No redo. Resolution switching clears the stack.

## HEX toolbar
The actual mirror button image is copied without stretching, its central symbol cleared, and the 24×15 uploaded label rendered at one logical pixel per source pixel. Source alpha >=128 is black; faint antialiasing is discarded. The original asset is retained at tests/assets/hex-label-original.png. The hitbox is 42×25 at (94,289), matching the mirror buttons. A narrower 7×13 indicator fits the available space. The rectangular indicator inside the HEX dialog and native picker are unchanged. Existing menu/modal clipping and favourite artwork remain.

## Offline and testing
Cache ID 16-0-3-beta-3. Browser title 0.3-beta.3-PWA. Node tests use the actual embedded runtime and Lil interpreter with mocked DOM/canvas APIs. Run node tests/run.cjs; optionally WP_TEST_ONLY='Task 16' node tests/run.cjs. Run python tests/verify_gif.py afterward to check the full-size GIF fixtures with Pillow. See tests/RESULTS.txt for actual results. Real Safari/PWA keyboard, layout, confirmation, touch, download and performance are not verified in this environment. No claim is made that Task 16 is accepted on iPad yet.

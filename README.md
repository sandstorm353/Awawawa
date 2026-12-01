# WigglyPaint 0.3-beta.1-PWA — Task 14
Unofficial adaptation based on the Task 13D alpha.3 archive. This device-test candidate adds a full-spectrum native HTML colour picker, three configurable favourite markers on the right, a current marker-colour indicator beside HEX, ten recent colours and named local palettes. The 710 × 522 canvas, three animated frames, original drawing algorithms and full-colour GIF export are retained.

## Use the favourites
1. Tap HEX and enter six digits such as E8A6C0 (the # is optional), or use the visual colour picker.
2. In "Assign selected colour to a favourite marker", tap F1, F2 or F3. The displayed swatch changes immediately. This assigns the shortcut without selecting or allocating a document colour.
3. Close the dialog (Cancel simply closes it; assignments are already saved), then tap the corresponding right-hand marker to draw. The top, middle and bottom coloured markers are F1, F2 and F3 respectively. Their tips show the assigned colours. Reassigning a slot does not change any previous drawing pixels. The three original marker colours remain the defaults until individually configured.
4. Use colour selects the current HEX directly without reassigning a favourite. Tap a recent swatch to select it directly. The small square next to HEX shows the active marker colour.

## Named palettes
In HEX, enter a palette name. "Save favourites + recent" saves a snapshot of the three favourites and up to ten recent colours (replaces a palette of the same name). "Add selected HEX to named palette" adds the currently valid HEX to that collection, or creates one. Tap a saved swatch to populate the HEX field; select it with Use colour or assign it to a favourite. Use palette name fills the name field for additions. Delete removes the reusable collection, not document colours. Up to 50 named palettes, each containing up to 207 distinct colours. Preferences are stored locally per browser/installation, and may be lost if storage is cleared or evicted.

## Drawing and export
Custom drawing colours still use the document-owned 207-ID allocator (48–254). Assigning favourites or saving palettes does not allocate drawing IDs until used. Existing assignments are immutable; the limit is cumulative per document. Unconfigured favourite markers use the legacy indices, retaining the original Options palette behaviour; changing those legacy palette entries intentionally can recolour legacy strokes. Configured favourites instead use independent custom IDs. GIFs preserve exact RGB, transparency, dimensions and animation. Save editable .deck backups; GIF import is not lossless and autosave is not yet implemented.

## Deploy and test
Follow UPDATE.md. Keep the prior archive and back up your drawings. Use disposable artwork first. Upstream exact copyright notices still need verification before public redistribution; see LICENSE.txt and ATTRIBUTION.txt.

## Reproduce tests
`node tests/run.cjs` (Node 22+, no npm dependencies), then `python tests/verify_gif.py` (Pillow). Actual embedded runtime, Lil interpreter and pointer dispatch are exercised with mocked DOM/canvas APIs; GIF fixtures are independently decoded. Safari's native colour chooser, keyboard, touch event behavior and actual browser storage persistence require iPad testing.

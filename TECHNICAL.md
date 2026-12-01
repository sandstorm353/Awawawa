# Task 15 follow-up — beta.2.1

Baseline: WigglyPaint_Task15_0.3-beta.2-PWA.zip. Changes restricted to toolbar presentation/migration, HEX dialog markup/style and version/cache. Original Lil brush and GIF algorithms untouched.

- `wpMigrateToolbar`: remove white lettering within each original black marker label in its stored bitmap and displayed canvas. Set favourite widget positions to y=152,186,220 (4 logical pixels lower). Move the optional background/mask marker to 253 and eraser to 287 to avoid overlap when mask mode is enabled. Migration uses absolute positions, so saved documents do not drift on repeated opens. The actual contraption hit targets move with the artwork.
- `wpToolbarDecorate`: reuse the horizontal mirror button's 42×25 image, erase its symbol, insert five central columns to make a 47×25 HEX button, and render enlarged 4×7 glyphs at 2× scale. Existing rectangular toolbar colour indicator unchanged. Menu/modal coverage preserved.
- `wpToolbarRGB`: update favourite recolouring bands to match shifted positions. The underlying document palette is not mutated.
- `wp-hex-form`: two side-by-side panels, stacked below 650 CSS px; left contains colour input, swatch, favourites and history; right contains named palette name, save/add, selection and deletion. Outer paper borders 5px, controls 3px. The existing rectangular swatch is now the sole visible native picker control (transparent full-size color input overlays the swatch). No rainbow border or separate spectrum button. Native colour input and all existing event handlers retained.
- Offline cache updated to 15-fix02-0-3-beta-2-1.

Tests: full existing Node regression suite plus blank bitmap, moved hit-target, idempotent migration, new HEX dimensions and merged picker handler tests; HTML structure verified. Pillow independently checked 2,223,720 GIF pixels, including all 207 custom colours and transparency. Browser-native picker behavior and responsive layout remain unverified on real devices.

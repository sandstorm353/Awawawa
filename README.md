# WigglyPaint 0.3-beta.2.1-PWA (Task 15 follow-up)
Unofficial adaptation. Based on beta.2. Upload the root-level files to the existing GitHub Pages repository (not the ZIP); tests are optional developer tooling. See UPDATE.md for acceptance checks and TECHNICAL.md for changes. Preserve backups of editable drawings before deploying.

710 × 522 three-frame drawing, 207 independent custom colours, GIF export, ten recent colours, favourites and 27-shape selector remain supported. The colour swatch in the HEX dialog opens the browser's native picker. Palettes are in a second panel, which stacks on narrow displays. Native colour-picker interaction and actual layout on iPad/desktop need verification.

Developer tests: `node tests/run.cjs` and `python tests/verify_gif.py` (Node 22+ and Pillow). These run the embedded runtime with mocked DOM/canvas APIs; they do not simulate real browser keyboard or colour-picker UI.

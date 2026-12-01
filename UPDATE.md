# Update to 0.3-alpha.3-PWA
1. Save or back up any current drawings before updating. Keep the prior ZIP.
2. Extract this ZIP in Files. Open the existing GitHub repository, main branch, Code > Add file > Upload files. Upload all 13 root-level files into the repository root; tests/ is optional developer tooling. Commit changes.
3. Check GitHub Actions for successful Pages deployment. Close all WigglyPaint windows and reopen online. Browser title: 0.3-alpha.3-PWA; title card: v1.6 / 0.3a3; cache: 13d-0-3-alpha-3. If necessary close/reopen again once the worker installs. Do not clear site data with unsaved drawings.
4. Test with disposable artwork first.

## iPad acceptance
- Select 638BC4, E8A6C0, 67B9A2 without #; draw each separately; earlier marks retain colour.
- Reuse a recent swatch; draw black lineart and colour over it; lineart remains.
- Tap Export and save GIF; no old custom-colour warning. Check GIF in Files: 710 × 522 if uncropped, animated, colours match the drawing.
- Toggle Transparency Mask in Options and export again: blank background should be transparent with mask on, background colour with mask off. Custom white remains opaque.
- Crop, export and verify dimensions. Undo/erase/mirror retain behaviour. Export an original-colour-only drawing.
- Save a .deck, reopen it and export again; old compatible custom-colour decks should also export.
- Close/reopen online then test drawing and export in airplane mode. Recent colours should survive restart (browser storage permitting).

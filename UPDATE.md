# Update to 0.3-beta.1-PWA
1. Export and/or save editable backups before updating. Keep the working alpha.3 ZIP.
2. Extract this ZIP in Files. Open the existing GitHub repository, main branch, Code > Add file > Upload files. Upload all 13 root-level files into the repository root; tests/ is optional developer tooling. Commit changes.
3. Wait for successful GitHub Pages deployment in Actions. Close all WigglyPaint windows and reopen online; close/reopen again if the new worker is waiting. Browser title: 0.3-beta.1-PWA; title card: v1.6 / 0.3b1; cache: 14-0-3-beta-1. Do not clear site data if it contains important artwork or palettes.
4. Test with disposable artwork.

## iPad acceptance
- Original layout, brushes, touch and Apple Pencil continue working; canvas is sharp.
- Right-hand coloured markers read F1, F2, F3 and show their default or assigned colours.
- Open HEX: visual colour picker opens; bare six-digit HEX and optional # both work.
- Select E8A6C0, assign F1, close the dialog, tap F1 and draw pink.
- Reassign F1 to 638BC4, close, tap F1 and draw blue; pink stays unchanged.
- Assign F2 to 67B9A2 and F3 to A294D7; draw with all three.
- Marker tips and active colour indicator match their assigned/selected colours.
- Ten recent swatches remain functional. Pick an old swatch and verify earlier strokes stay intact.
- Enter a palette name, save favourites + recent; add another selected HEX, reopen and reuse a saved swatch. Delete a disposable palette without changing artwork.
- Close/reopen, then verify favourites and named palettes remain. Repeat offline.
- Export a 710 × 522 animated GIF with favourite and ordinary colours; check exact colours and transparency. Test crop, undo, eraser, mirror and .deck save/reopen.

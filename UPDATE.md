# Update to 0.3-beta.3-PWA

1. Export or save any unfinished drawing before updating.
2. Extract the ZIP and upload all 13 root-level files to the existing GitHub repository, replacing files with the same names. The tests/ directory is optional developer tooling.
3. Commit to main. Check Actions for a successful Pages deployment. Close all open app windows and reopen online; the browser title should show 0.3-beta.3-PWA. Reopen again if the prior service worker is still active. Do not clear site data without backing up palettes.
4. Open the new Resolution menu between Tool and Help on the main drawing screen. Select 355 x 261 or 710 x 522. Switching modes discards the drawing and undo history after confirmation if ink is present. Choosing the already-active option does nothing. Interface dimensions do not change.
5. Draw 12 separate strokes and press OOPS! 10 times. The last 10 strokes should disappear one by one, leaving the first two. Another press should not change the drawing. Repeat at both resolutions.
6. Check that the HEX button is the same size as the mirror buttons and uses the supplied custom text. Test the colour indicator, HEX menu, favourites, history and palette storage.
7. In each resolution, test pen, marker, eraser, mirror, crop, uncrop, undo, clear and GIF export; check exported dimensions before and after cropping. Try reopening a saved .deck in the same resolution. Try both orientations and offline launch.

Undo is session-local (not restored when reopening a saved file); no redo. Saved palette preferences and current document's allocated colour mappings remain intact during resolution switching. GIFs retain 3 frames at 100 ms/frame. All real Safari/iPad tests remain pending.

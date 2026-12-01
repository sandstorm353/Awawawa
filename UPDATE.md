# WigglyPaint 0.2-PWA — Task 05 (test candidate)

Based on the user-tested Task 03B archive. Original archive unchanged. This version increases the actual indexed drawing area to 710 × 522, with 3 initial blank buffers and updated undo snapshots. The deck layout is 867 × 603. Main and crop artwork have been expanded and controls repositioned; title/options/picker layouts are centered. Fractional viewport scaling is enabled, including downscaling. Brush algorithms, marker sizes, palette and GIF encoder are unchanged; therefore strokes may look finer at fit-to-screen size. Crop centering and margin arithmetic were adjusted. Original 100 ms GIF frame delay is preserved.

## Update the existing GitHub Pages site
1. Export/save any current artwork before updating; there is no autosave. Keep the 0.1 ZIP as rollback.
2. Extract this ZIP in Files. Open the existing repository in Safari, Add file → Upload files. Upload all extracted files at repository root, not the ZIP or enclosing folder. Commit to main. No new repository needed. Check Actions / Settings → Pages for successful deployment.
3. While online, open the existing GitHub Pages URL in Safari. Open the installed Home Screen web app too. Close all windows/tabs of this site (including the Home Screen app via app switcher), then reopen online. The new service worker installs cache 05-2 and retires its previous cache when activated. It deliberately does not force activation during an active drawing. If still old, repeat after deployment has completed; if necessary remove/reinstall the Home Screen shortcut, after backing up any drawings. No need to clear all Safari data.
4. Export an uncropped drawing and inspect the GIF dimensions in Files or Photos information: 710 × 522. This is the reliable version check. Cropped exports should instead match the cropped size.
5. After a successful online launch, close/reopen the installed app in airplane mode.

## Acceptance checklist
- [ ] Main drawing area and tools visible in landscape and portrait; options and RGB picker usable.
- [ ] Draw in all four corners and near right/bottom edges using finger and Pencil; strokes align with pointer.
- [ ] All five brushes, markers, eraser, size selectors, mirror, undo and clear work.
- [ ] Palette changes behave exactly as in 0.1; three-frame animation remains responsive.
- [ ] Export uncropped drawing: 710 × 522, three frames, looping, 100 ms delay per frame; test transparent GIF too.
- [ ] Alter: shift, horizontal/vertical flip, margins on all sides, tight fit, cancel, apply, undo, uncrop, and clear restore expected dimensions; reject zero/negative crop dimensions.
- [ ] Offline launch and export work after update.
- [ ] No major slowdown or visible artwork seams; report screenshots and export sample if there is an issue.

## Verification
Static geometry and encoded buffer headers checked; background codec round trips checked; JS syntax checked; original GIF encoder exercised with synthetic 710 × 522 frames and GIF decoded with Pillow. Full browser execution blocked by environment administrator policy; Lil runtime, crop interaction, artwork layout and iPad performance not yet verified. This is a test candidate, not an accepted release. Existing upstream attribution/licensing caveat from baseline remains. 

# Task 05 Fix 01 — Version 0.2.1-PWA

## Diagnosis
The supplied IMG_1460.gif decodes to 710 × 522, three frames, 100 ms per frame, infinite loop. Each decoded frame has only three exact RGB colours. The 0.2 screenshots show distorted borders and stretched background artwork; the 0.2 runtime also enabled interpolation for fractional zoom. These findings support repairing the interface and screen rendering rather than reverting the resolution.

## Changes
- Based on the supplied 0.2 archive. Restore original 0.1 card artwork and widget geometry, including main, alter, title, options and RGB picker. Logical deck: 512 × 342. Original drawing area on the logical UI: 355 × 261.
- Keep the 0.2 three 710 × 522 indexed frame images and undo snapshots. Main drawing canvas scale is 0.5 (two internal pixels per logical UI pixel), so the drawing does not need to be downsampled for display. Crop preview also uses scale 0.5. Input positions use continuous CSS coordinates mapped into the high-resolution drawing surface; ordinary UI hit testing retains integer coordinates. The previous pointer position uses the same precision. Crops preserve actual frame sizes, including odd widths and heights; uncrop/clear restore the full size. The visible bounds of an odd-sized crop are rounded up to logical UI pixels; an extra display padding pixel may be visible, not exported.
- Full-resolution drawing/preview pixels are composited separately into the device-pixel-ratio-aware display backing store. Both main rendering and side-tool rendering disable image smoothing; CSS requests pixelated rendering. The overlay is suppressed for menus/modals/transitions so controls are not obscured. Fractional fit scaling is retained; nearest-neighbor may make pixel widths uneven at noninteger scales, without intentional blending. During menus/transitions the ordinary logical preview is used temporarily.
- Preserve original brush definitions, marker shapes, indexed palette, GIF encoder and animation timing. Fine strokes retain the original internal pixel sizes, so their apparent thickness can be smaller than 0.1.
- Browser title adds 0.2.1-PWA; title card identifies upstream 1.6 and port 0.2.1. Cache VERSION is 05-2-1. Old caches retire on normal activation; no forced mid-drawing reload.

## Deploy on iPad
1. Export/save current drawings. Keep 0.1 and 0.2 ZIPs for rollback. There is no autosave.
2. Extract this ZIP in Files. Open the existing repository in Safari → Add file → Upload files. Select all 12 files (not the ZIP or enclosing folder) at repository root; commit directly to main. Verify Actions / Settings → Pages deployment succeeds.
3. Open the published site and installed Home Screen web app while online. Allow the page to load. Close all tabs/windows of that site, including the Home Screen app in the app switcher. Reopen online; repeat once if necessary to allow the waiting worker to activate. Safari tab title should read WigglyPaint · 0.2.1-PWA. Do not clear site data unless you have backed up your drawings. If needed, remove/reinstall the Home Screen shortcut after backup.
4. Export an uncropped drawing; GIF dimensions must be 710 × 522. Export a crop and verify its dimensions. Enable airplane mode, then close and reopen the Home Screen app and test export.

## iPad acceptance checklist
- [ ] Original interface proportions, brush illustrations, continuous canvas border and bottom controls restored; no extended background seams or stray white space.
- [ ] Crisp drawing and interface pixels in Safari and the Home Screen app, both landscape and portrait.
- [ ] Finger and Apple Pencil draw accurately at four corners and near all edges; no offset or missing fine strokes.
- [ ] All original brushes, three markers, mask, palette/HEX inputs, size selector, mirror, eraser, undo and obliterate work.
- [ ] Wiggle animation remains responsive; no significant drawing lag.
- [ ] Uncropped GIF: 710 × 522, three frames, looping, 100 ms per frame. Test transparent GIF too.
- [ ] Alter screen: margins, odd-sized crop, shift, flip, tight fit, cancel, apply, undo, uncrop, and clear restore expected dimensions; invalid crop is rejected.
- [ ] Offline launch and export work after cache upgrade.

## Verified in development environment
- Exact original card background artwork restored and original layout coordinates checked against 0.1; 0.2 high-resolution buffer headers retained. JS syntax and changed Lil scripts parse.
- Executed actual Decker/Lil runtime in Node with mocked browser DOM, canvas drawing methods and audio disabled. Verified initial three buffers at 710 × 522, logical 355 × 261 drawing bounds, DPR=2 backing store, high-resolution overlay data, sub-logical-pixel pointer strokes reaching expected pixel bounds, yellow marker, undo, crop apply to 701 × 513, uncrop to 710 × 522 and portrait fit. Ran original GIF encoder on actual drawn frames and decoded the result with Pillow: 710 × 522, three frames, 100 ms each, looping. The synthetic runtime test does not verify actual WebKit compositing, touch gestures, audio, browser download dialogs, offline service-worker behavior or iPad performance.
- Local Chromium navigation was blocked by the environment administrator. Real browser and iPad tests remain pending. Upstream license notice caveat retained.

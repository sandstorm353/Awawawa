# Fix 01 — native HEX input (0.3-alpha.2.1-PWA)

Replaces the temporary Decker text dialog with a native HTML form. The actual iPad failure occurred for valid HEX values; earlier automated tests bypassed real text entry. The precise Safari-specific cause is not confirmed. The new form isolates touch, keyboard and clipboard events from the Decker body handlers, accepts six digits with or without #, shows a preview, and has explicit Use colour / Cancel buttons. It uses the unchanged palette allocator and original Lil changetool handler. Existing compatible saved projects receive the updated button script on load.

Deploy by uploading all 13 root-level files to the existing GitHub Pages repository, then close all app instances and reopen online after deployment. Confirm browser title 0.3-alpha.2.1-PWA. Tap HEX, tap the text field if the keyboard does not open automatically, enter 638BC4, tap Use colour, draw, repeat with E8A6C0. Both colours should remain. Test pasting, invalid input, Cancel, original markers, undo, cropping and offline launch. Custom-colour GIF export remains blocked until Task 13D. Use expendable test drawings.

Automated tests: node tests/run.cjs. All suites passed using mocked browser APIs, including the new form submission handlers. Actual iPad keyboard, clipboard, and touch event behavior remain unverified. Earlier documentation below describes the baseline implementation; where it refers to the old Decker dialog, the native form supersedes it.

---

# Update to 0.3-alpha.2-PWA and iPad acceptance checklist

## Deployment
1. Export existing work and/or save editable `.deck` backups before replacing files. Keep the 0.2.1 ZIP. Prefer a separate GitHub Pages test repository if you need to keep the stable app installed.
2. Extract this archive in Files. Open your GitHub repository on the `main` branch, Code → Add file → Upload files. Select all root-level files (12); `tests/` is optional developer tooling, not required for deployment. Upload to the repository root, not an enclosing directory, and commit. Existing names are replaced.
3. Check GitHub Pages deployment in Actions. If using a new repository, Settings → Pages → Deploy from a branch → main → / (root).
4. Open the published HTTPS site online, close all old WigglyPaint windows and reopen the Home Screen app online. The browser title is `0.3-alpha.2-PWA`, title card `v1.6 / 0.3a2`, service-worker cache `13c-0-3-alpha-2`. If old content persists, close/reopen again once the new deployment and worker installation finish. Do not clear site data before backing up drawings.
5. New site only: Safari Share → Add to Home Screen → Open as Web App → Add. Launch online before testing airplane mode.

## Acceptance tests
- Original interface proportions, artwork, borders and sharp rendering unchanged; new HEX button between mirror controls and options area.
- Tap HEX and enter `#638BC4`; draw a blue mark using finger or Pencil.
- Enter `#E8A6C0`, `#67B9A2`, `#000000`, `#FFFFFF` and draw separate marks. Earlier marks keep their exact colours. Re-enter `#638BC4` and draw again; same colour. White custom marker is a distinct marker, not an eraser (test on a nonwhite marker region).
- Enter invalid `#GG1234` or leave the input blank. Error/empty cancellation does not switch tools or change artwork.
- Draw black original pen lineart, apply a custom marker over it, and verify lineart remains. Original pencil, pen, blobby, stipple, spray, three original markers and marker sizes still work.
- Undo, erase, toggle both mirrors separately, crop/uncrop, flip/shift. Custom colours remain visible in crop previews and transitions. All three live animation frames remain smooth.
- File → Save As → `.deck`; open saved file and verify original colours, custom colours, dimensions and ability to continue selecting HEX. Keep a backup. Test older 0.2.1 `.deck` imports if available.
- Custom-colour drawing: Export should show a Task 13D warning rather than a wrong-colour GIF. Save editable project instead. Original-colour-only fresh drawing: Export should still produce a 710 × 522 GIF (uncropped).
- Portrait and landscape, Pencil and finger accuracy, offline launch and custom drawing in airplane mode.

## Rollback
Redeploy the known stable 0.2.1 root files if anything regresses. Close all app instances and reopen online after deployment. Do not open extended-colour drawings in the old runtime expecting correct colours. No autosave yet. Save work before closing or switching versions.

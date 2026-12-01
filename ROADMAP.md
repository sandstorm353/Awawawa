# Roadmap
01–02 complete. Native Swift 03 deferred; 03B/04 PWA accepted. 05 Fix 01 stable 0.2.1 accepted (12/12 iPad tests), 710 × 522, original proportions and Retina. 06/07 baseline accepted; pressure sensitivity not required. 08 as needed.
13A investigation, 13B 207-colour allocation and serialization implemented and tested. 13C custom markers and rendering implemented; user confirmed fixed HEX input and independent colours in alpha.2.1. Alpha.2.2 ten recent colours and optional # implemented. 13D alpha.3 full-colour GIF export automated tests passed and the user's two GIF samples demonstrated custom-colour, full-resolution exports; remaining save/crop/offline scenarios not explicitly accepted. 14 beta.1 permanent colour picker, F1–F3 configurable favourites, active-colour indicator, recent colours and named palettes implemented and automated regression tests passed; iPad acceptance pending. 15 brushes, 16 canvas/animation, 09–12 file management/autosave, 17–20 gallery/polish/release. Upstream notices pending.


### Fix 01
Favourite labels moved down three logical pixels. Native visual colour input explicitly labelled as tappable; the upper rectangle is the preview. Native picker UI remains browser-dependent.

## Task 15 — beta.2
Five user-reported UI changes implemented; automated checks pass, device acceptance pending. Additional new brush algorithms deferred; existing 27 shapes now directly selectable. Next: device feedback before further changes.

## Task 15 follow-up — beta.2.1
Blank favourite labels, favourites moved down, original mirror button outline reused for larger HEX lettering, native picker merged into unchanged rectangular swatch, thicker borders and separate palette panel. Automated tests passed; actual device acceptance pending. No new brush algorithms added.

## Task 16 — beta.3
Native blocky Resolution menu with 355×261 and 710×522 choices; switching creates blank canvas without changing UI proportions. Ten-action undo, same OOPS! button. HEX control matches mirror dimensions and uses the user's 24×15 custom lettering. Existing 207 colours and GIF export retained. Automated tests passed; device acceptance pending. Animation-speed control and new brush algorithms remain deferred. Remaining file management, autosave, gallery and release tasks pending.

# Fix 01 — native HEX input (0.3-alpha.2.1-PWA)

Replaces the temporary Decker text dialog with a native HTML form. The actual iPad failure occurred for valid HEX values; earlier automated tests bypassed real text entry. The precise Safari-specific cause is not confirmed. The new form isolates touch, keyboard and clipboard events from the Decker body handlers, accepts six digits with or without #, shows a preview, and has explicit Use colour / Cancel buttons. It uses the unchanged palette allocator and original Lil changetool handler. Existing compatible saved projects receive the updated button script on load.

Deploy by uploading all 13 root-level files to the existing GitHub Pages repository, then close all app instances and reopen online after deployment. Confirm browser title 0.3-alpha.2.1-PWA. Tap HEX, tap the text field if the keyboard does not open automatically, enter 638BC4, tap Use colour, draw, repeat with E8A6C0. Both colours should remain. Test pasting, invalid input, Cancel, original markers, undo, cropping and offline launch. Custom-colour GIF export remains blocked until Task 13D. Use expendable test drawings.

Automated tests: node tests/run.cjs. All suites passed using mocked browser APIs, including the new form submission handlers. Actual iPad keyboard, clipboard, and touch event behavior remain unverified. Earlier documentation below describes the baseline implementation; where it refers to the old Decker dialog, the native form supersedes it.

---

# WigglyPaint iPad roadmap
- 01 source acquisition; 02 technical analysis: complete.
- 03 native Swift deferred (Swift Playgrounds runtime issue); 03B/04 offline PWA passed all eight iPad tests.
- 05 Fix 01: 0.2.1-PWA accepted, all 12 iPad tests passed; stable baseline. 710 × 522 canvas, original 512 × 342 logical UI, Retina rendering.
- 06/07 baseline touch and Apple Pencil support accepted; pressure sensitivity not required. 08 performance as needed.
- 13A colour engine investigation complete; revised target 207 additional dynamic #RRGGBB colours (48–254).
- 13B 0.3-alpha.1: document-owned allocation and metadata serialization implemented; executable mocked runtime tests passed.
- 13C 0.3-alpha.2: 207 custom markers, RGB rendering in logical and Retina paths, temporary HEX button, import validation and original-feature regression tests passed in mocked runtime. Awaiting iPad acceptance; stable installation remains 0.2.1 until confirmed.
- 13D next: explicit full-colour GIF palette mapping and export; verify every decoded colour, transparency, delays, looping and editable project compatibility; iPad testing.
- 14: permanent full-spectrum HEX picker, swatches, recent colours, reusable palettes.
- 15 brushes; 16 canvas/animation settings; 09–12 file management/autosave; 17–20 gallery, polish, release. Upstream exact notices pending.

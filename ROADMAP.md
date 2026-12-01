# WigglyPaint iPad roadmap
- 01 source acquired; 02 static analysis completed; 03 shell prepared, awaiting iPad acceptance test.
- 04 load original HTML locally with WKWebView; remove external script in port and test offline.
- 05 double drawable canvas to 710 × 522 and adapt layout.
- 06 touch controls; 07 ordinary Apple Pencil support, no pressure sensitivity; 08 performance.
- 09 native bridge; 10 GIF/PNG export; 11 editable project saving/opening; 12 autosave.
- 13 more independent simultaneous colours (proposed minimum 16, subject to engine audit), retain existing strokes when selecting new colour, preserve lineart layering.
- 14 HEX #RRGGBB input and locally saved palettes; 15 brushes; 16 configurable canvas and animation.
- 17 gallery; 18 interface; 19 testing; 20 release preparation.
- 03B PWA baseline prepared; native Swift path blocked by Playgrounds prewarm error. PWA deployment and offline acceptance tests pending. Original drawing engine unchanged. Native-specific bridge tasks may be replaced by web file APIs while developing PWA.

## Task 05 update
- User confirmed all eight 03B acceptance tests passed; 04 integration satisfied via PWA; native Swift path deferred.
- 05 version 0.2-PWA test candidate prepared: 710 × 522, three frames, original brushes and palette. Awaiting iPad acceptance. No pressure sensitivity. Expanded simultaneous HEX colours remains Tasks 13–14.

# WigglyPaint 0.3-alpha.3-PWA — Task 13D
Unofficial adaptation based on 0.3-alpha.2.2. Full-colour animated GIF export is now enabled. Select a custom marker with HEX (six digits, optional #), draw, choose another colour and draw again. Tap the original Export button and save a GIF. The original transparency mask option remains available. Ten recent colours remain available in the HEX dialog. Canvas: 710 × 522, three frames, nominal 100 ms exported frame duration, infinite looping. Cropped drawings export at their actual dimensions.

Deploy using UPDATE.md. Keep previous working ZIPs and editable backups. No autosave. Editable .deck serialization retains the custom mappings; GIF import is still restricted to the original palette and is not a lossless editable-project workflow. Upstream exact copyright notices still need verification before public redistribution; see LICENSE.txt and ATTRIBUTION.txt.

## Reproduce tests
From this directory run `node tests/run.cjs` (Node 22+, no npm dependencies), then `python tests/verify_gif.py` (Pillow required). Results in tests/RESULTS.txt. The tests execute the actual embedded runtime with mocked DOM/canvas APIs and independently decode generated GIFs. They do not execute Safari or verify downloading via the iPad save dialog.

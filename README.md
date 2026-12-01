# WigglyPaint 0.2.1-PWA — Task 05 Fix 01

Unofficial iPad web app based on the user-tested 0.2-PWA archive and the original 0.1-PWA artwork. No Swift Playgrounds, build tools or server are required. The default canvas is 710 × 522 indexed pixels with three independent animation frames. Original brush definitions, palette, 100 ms GIF frame delay and animation mechanism remain in place. The interface uses the original 512 × 342 logical grid; a separate high-resolution canvas is composited into the original drawing area using nearest-neighbor rendering and a device-pixel-ratio-aware display backing store. This is a test candidate, not an accepted iPad release.

## Existing GitHub Pages installation
Read UPDATE.md for upgrade and testing instructions. Save any unfinished drawings first; autosave is not yet implemented. Upload all 12 extracted files to the root of your existing repository and commit to main. Check the Pages deployment in Actions. Open the site and Home Screen app online, close all instances, then reopen. The browser tab should say WigglyPaint · 0.2.1-PWA; the title card says v1.6 / 0.2.1. Export an uncropped GIF to confirm 710 × 522 pixels.

## New installation, if necessary
Create a repository on GitHub (public for free Pages hosting), upload all files at its root, and enable Settings → Pages → Deploy from a branch → main → / (root). Open the resulting HTTPS site in Safari; Share → Add to Home Screen → Open as Web App → Add. Launch online once, close/reopen online, then test in airplane mode. No new repository is needed for an update. Offline cache storage may be evicted by iPadOS. Save important work manually.

Official deployment reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Attribution and limitations
See ATTRIBUTION.txt and LICENSE.txt. Existing upstream exact copyright notice verification remains pending. Browser navigation is blocked in the development environment; the runtime was exercised with mocked DOM/canvas APIs in Node, not actual Safari. See UPDATE.md for precise checks and remaining tests. No analytics, accounts, remote assets, pressure sensitivity or expanded marker colours have been added.

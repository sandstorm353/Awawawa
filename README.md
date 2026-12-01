# WigglyPaint iPad — unofficial PWA prototype 0.1-pwa (Task 03B)

## Deploy from iPad
1. Extract the ZIP in Files. Open https://github.com/new in Safari, sign in, create a public repository named `wigglypaint-ipad-test` (initialize with a README if necessary). GitHub Pages on a free account is public; do not upload private drawings or secrets.
2. In the repository choose Add file > Upload files. Select all extracted files individually (not the ZIP and not the enclosing folder). Commit to main. Check that index.html, sw.js, pwa.js, manifest.webmanifest and all three PNG icons are at the repository root. Include attribution and license files. No build or npm needed.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main > / (root) > Save. If settings are hard to find on iPad, use Safari's Request Desktop Website option.
4. Open the published HTTPS URL shown by Pages (typically https://YOUR-USERNAME.github.io/wigglypaint-ipad-test/). Publication may take several minutes; check Actions/Pages if it fails.
5. In Safari, use Share > View More if needed > Add to Home Screen > enable Open as Web App > Add. Launch from the new icon while connected. Allow the initial page to load, then close/reopen online once before testing airplane mode. The service worker caches all app files during installation. A first online launch from the Home Screen matters because its storage can be separate from Safari.
6. Test drawing and GIF export, then enable airplane mode and close/reopen the app. If offline launch fails, reconnect, reopen the Home Screen app, and retry. Browser storage can be evicted; offline availability is not guaranteed permanently. Save important drawings manually; this release has no autosave.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site and https://support.apple.com/guide/ipad/ipad8f1f7a29/ipados

## Scope and testing
Embedded Lil and JavaScript engine are unchanged from uploaded WigglyPaint v1.6 / Decker 1.65. Added document head, manifest, app icons and service worker; removed itch.io helper script. Original 355 x 261 drawable area remains for this baseline. New icon and unofficial name are provisional. No pressure sensitivity planned. 710 x 522 resolution and expanded independent HEX colours are future tasks. No analytics, accounts, remote assets or server API added. External links inside original app still require internet. Original export behaviour remains unchanged and may need iPad-specific improvements.

Validation: exact comparison of embedded scripts passed; JavaScript syntax checked; manifest JSON and cache file inventory checked. Local Chromium navigation was blocked by environment policy, so runtime and offline tests remain pending on iPad. GitHub Pages deployment not performed. Attribution and desktop MIT notice included; upstream code MIT and assets CC0 are declared on the original project page, but exact upstream copyright notice should be obtained and included before publicly publishing. See ATTRIBUTION.txt. Do not present this as official or charge for the original application.

## Future updates
Replace root files with next release and commit. Increment VERSION in sw.js for each deployment; close all app windows to allow waiting worker to activate, then reopen online. Do not clear browser data without exporting drawings first.

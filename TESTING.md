# Local validation

Production Vite build: passed (Three.js is a lazy-loaded chunk).
Node tests: 6 passed (landmark anchors, boundary/road collision, sliding, proximity, discovery and storage denial).

Chromium with software WebGL, local production server:
- Landing and Quick Portfolio work; hash route #research loads directly.
- Three project cards and skill filter work.
- All six landmark panels open from the map, 6/6 Explorer badge unlocks, reset and quality settings work.
- Keyboard moves the character; walking to the Game Museum doorway and pressing E opens it.
- Pointer-operated D-pad moves the character on a touch-sized viewport.
- Escape closes dialogs; Quick Portfolio switches out of canvas mode.
- Mobile viewport: 390 × 844, map and project panels accessible.
- Forced WebGL unavailability falls back to the complete Quick Portfolio.
- Initial rendered world measured 11 draw calls and 30,638 triangles in the test browser.
- Vite reported initial JS 8.25 KB gzip, CSS 5.03 KB gzip, lazy game 129.71 KB gzip. Static images add approximately 180 KB uncompressed.
- Inspected actual renders of landing, 3D world, world map, project dialog and mobile layouts.

Limitations: the Vite build emits its standard >500 KB minified chunk warning for the lazy Three.js engine; compressed size is ~130 KB. Physical-device performance, full accessibility audit, external project link availability and public GitHub Pages deployment require verification. No personal CV/email, actual gameplay captures or music were provided; no such content was fabricated. Stretch goals are not part of v1.

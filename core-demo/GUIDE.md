# Developer guide

Use Python 3 to run the demo locally: from repository root, `python3 -m http.server 8080 --bind 127.0.0.1 --directory core-demo`. Open http://127.0.0.1:8080/ in a modern browser. Node 24.19.0 is the pinned CI baseline and was tested locally.

## Code map
- `geometry.mjs`: pure `cellRects`, `coverCrop`, `boundedSize`. Coordinates are pixels; input is validated; return values are plain objects.
- `app.js`: DOM adapter, sequential local file decode/compaction, Canvas compositing and PNG export.
- `index.html` and `style.css`: responsive demo; no framework or remote assets.
- `geometry.test.mjs`: 300 layout matrices and invalid inputs.
- `smoke.test.mjs`: static-module references and local HTTP entry point, with no external calls.

Test commands from the root:

```sh
node core-demo/geometry.test.mjs
node core-demo/smoke.test.mjs
```

For a browser smoke test, start the local server; try the sample, import real non-sensitive PNG/JPEG/WebP files, change ratio/layout/spacing, export twice, remove/clear/reimport, and inspect the PNG dimensions. Confirm with DevTools Network that no external requests are made. The current desktop Chrome and simulated touchscreen widths 390/320 were tested, not physical iOS or Android devices. Cross-browser, EXIF orientation, color profile and accessibility work remains.

## Reuse the geometry

The included `core-demo/geometry.mjs` contains pure, dependency-free helpers for layout, center-cover cropping and bounded image dimensions. They work in modern browsers and Node.js, with no DOM or Canvas dependency.

```js
import { cellRects, coverCrop, boundedSize } from './core-demo/geometry.mjs';

const cells = cellRects(4, 1200, 1500, 'grid', 24);
const crop = coverCrop(2400, 1600, cells[0]);
const resized = boundedSize(4000, 3000, 1_000_000);
// Use crop.sx/sy/sw/sh and crop.dx/dy/dw/dh with Canvas drawImage.
```

Run the built-in geometry test suite using Node.js:

```sh
node core-demo/geometry.test.mjs
node core-demo/smoke.test.mjs
```

It tests 300 layout matrices (empty, single, multiple and 12-photo cases; extreme gaps, aspect ratios and all three layouts), positive in-bounds non-overlapping cells, center-cover crop bounds, retained pixel dimensions and invalid arguments.

## Current limits and validation

- Import is deliberately limited to 12 PNG/JPEG/WebP files, 8 MB each; unsupported files, decoding failures and source images above 24 megapixels are reported without stopping other valid imports.
- Decoded source images are processed one at a time and compacted to at most 1 million pixels per retained image (12 million retained image pixels total). The output canvas is 1,200 pixels wide. A browser may temporarily allocate more memory during initial decode; this is not a strict peak-memory guarantee or a professional-resolution export promise.
- Real Chrome runs at 1,440, 390 and 320 pixels verified file import, sample, layout changes, actual PNG export, corrupt/oversized files, 13-to-12 limit, clearing and re-importing. Chrome and Playwright WebKit also verified keyboard/touch controls and two sequential downloads at all three sizes. No horizontal overflow, JavaScript errors or external requests were observed.
- Further release work: actual Safari/iOS/Android/Firefox device tests (Firefox was not installed in the test environment), image EXIF orientation and color-space tests, broad corrupted/repeated large file stress, keyboard and assistive-technology audits, and further third-party rights review. The full hosted editor, advanced freeform controls and additional export formats are outside this candidate.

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

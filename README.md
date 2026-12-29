<div align="center">

# MeCollage

### Your photos. Your canvas. Your browser.

A free, browser-only collage editor. Arrange your images and export a clean PNG — no signup, no upload, no fuss.

**[Open MeCollage →](https://www.mecollage.top/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=hero)** · [Try the freeform editor](https://www.mecollage.top/freeform-collage/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=freeform_cta) · [Browse the tools](https://www.mecollage.top/tools/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=tools_cta)

</div>

![Actual independent MeCollage Core running locally](docs/media/core-demo-desktop.png)

<sub>Actual independently runnable Core demo, with original locally generated sample artworks. No remote services or third-party assets.</sub>

## Turn a few photos into something worth sharing

| When you want to… | Use |
| --- | --- |
| Tell a story with a trip or a weekend in four photos | [Collage maker](https://www.mecollage.top/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=travel) |
| Put two pictures side by side, or arrange them your way | [Freeform collage](https://www.mecollage.top/freeform-collage/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=freeform_scene) |
| Resize and prepare a collection of images | [Batch compress](https://www.mecollage.top/batch-compress/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=batch_scene) |

<table>
<tr><td><strong>Run the independent Core</strong></td><td><strong>Explore the hosted product</strong></td></tr>
<tr><td><img src="docs/media/core-workflow.gif" alt="Actual Core workflow: import, arrange, download" width="480"></td><td><img src="docs/media/hosted-sample-editor.png" alt="Current hosted product with the same original artwork in the Featured photo layout" width="480"></td></tr>
<tr><td><sub>Actual browser-operation captures: import original sample files, arrange and download a genuine PNG. <a href="docs/media/core-demo-desktop.png">Static preview</a>.</sub></td><td><sub>Current hosted editor: the same original artwork, imported locally and arranged using its actual Featured photo smart layout. Separate from this standalone Core.</sub></td></tr>
</table>

**[⭐ Star MeCollage on GitHub](https://github.com/oogwaaay/mecollage)** if a private, browser-based image editor is useful to you. It helps show that this independent editor is worth maintaining.

[Report a reproducible issue](https://github.com/oogwaaay/mecollage/issues) when you find something that could work better.

## Run the Core demo locally

From the repository root or the extracted package directory, use Python 3 and a modern web browser. There are no package dependencies, build tools, API keys or accounts.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory core-demo
```

Open **http://127.0.0.1:8080/**, choose your own images or try the sample, select a layout and download a PNG. Up to 12 PNG/JPEG/WebP files, square/portrait/landscape canvases, three layouts, spacing and paper color. The demo uses only built-in browser APIs; actual PNG exports were tested in Chrome and Playwright WebKit at desktop and mobile-size viewports, with all external requests blocked.

## Reuse the geometry, not the website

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

### Current limits and validation

- Import is deliberately limited to 12 PNG/JPEG/WebP files, 8 MB each; unsupported files, decoding failures and source images above 24 megapixels are reported without stopping other valid imports.
- Decoded source images are processed one at a time and compacted to at most 1 million pixels per retained image (12 million retained image pixels total). The output canvas is 1,200 pixels wide. A browser may temporarily allocate more memory during initial decode; this is not a strict peak-memory guarantee or a professional-resolution export promise.
- Real Chrome runs at 1,440, 390 and 320 pixels verified file import, sample, layout changes, actual PNG export, corrupt/oversized files, 13-to-12 limit, clearing and re-importing. Chrome and Playwright WebKit also verified keyboard/touch controls and two sequential downloads at all three sizes. No horizontal overflow, JavaScript errors or external requests were observed.
- Further release work: actual Safari/iOS/Android/Firefox device tests (Firefox was not installed in the test environment), image EXIF orientation and color-space tests, broad corrupted/repeated large file stress, keyboard and assistive-technology audits, and license/rights approval. The full hosted editor, advanced freeform controls and additional export formats are outside this candidate.

## Source and hosted product

- **[Hosted MeCollage](https://www.mecollage.top/)** — the current product, with a larger editing suite, current templates and website services.
- **Core demo in this repository** — an original standalone Canvas implementation focused on local image import, arrangement and PNG export. It is not a deployment mirror of the site.
- **Historical public repository** — the older static-site implementation; see its commit history. Some historical features load separately licensed CDN libraries and models. This new Core demo does not use those dependencies.

## Privacy

The editor processes selected images locally in the browser. The hosted website has separate optional editor statistics, anonymous project-count settings and source-attribution disclosures; see the current [Privacy Policy](https://www.mecollage.top/privacy/).

## License and contribution

**Core 0.1.0** is the initial standalone Core implementation. The newly authored software files listed in [Core scope](core-demo/SCOPE.md) are provided under the [MIT license](core-demo/LICENSE). This grant does **not** cover the historical website source, hosted product or engine, brand, screenshots/media, third-party assets or dependencies. Their existing rights remain unchanged.

See the [developer guide](core-demo/GUIDE.md), [contributing guide](core-demo/CONTRIBUTING.md), [security guidance](core-demo/SECURITY.md), [dependency and provenance inventory](core-demo/THIRD-PARTY-NOTICES.md), and [changelog](core-demo/CHANGELOG.md).

## Feedback

[Open an issue](https://github.com/oogwaaay/mecollage/issues) with the browser, operating system, a short reproduction, and only synthetic or non-sensitive sample images. Please do not attach private photos, credentials or user data.

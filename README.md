<div align="center">

# MeCollage

**Turn four photos into a share-ready collage.**

Free browser-based photo editing. No signup or photo upload for collages.

**[Make a collage for free →](https://www.mecollage.top/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=hero)** · [Run the MIT Core](#run-the-mit-core)

<sub>Standalone Core: [300 layout cases + smoke tests passed](https://github.com/oogwaaay/mecollage/actions/runs/52437742794) · [MIT license scope](core-demo/SCOPE.md)</sub>

</div>

<p align="center"><a href="https://www.mecollage.top/?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=mecollage_readme&amp;utm_content=hero_screenshot"><img src="docs/media/hosted-travel-editor.webp" alt="Actual MeCollage hosted editor with a travel photo collage and Featured photo layout selected" width="700"></a></p>

<sub>Actual hosted editor, four licensed travel photos, 4:5 collage. [Photography credits](docs/media/PHOTO-CREDITS.md).</sub>

## Four weekend photos → one share-ready collage

Add coastal views and little moments, choose 4:5, feature the best shot and save your trip as one image.

<p align="center"><img src="docs/media/hosted-travel-workflow.gif" alt="Actual hosted MeCollage workflow: import four travel photos, set 4:5, feature a photo, and export a real PNG" width="460"></p>

<sub>Actual browser captures with zoomed controls and the downloaded 1080 × 1350 PNG — [see the exported image](docs/media/hosted-travel-result.webp).</sub>

**[Try this travel scene →](https://www.mecollage.top/?preset=github-travel&utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=travel_demo)**

## Enjoy MeCollage? Give it a star.

**[⭐ Star MeCollage on GitHub](https://github.com/oogwaaay/mecollage)** if a private, browser-based photo editor is useful to you. Your star helps us decide which parts of the project are worth maintaining and improving.

[Report a reproducible issue](https://github.com/oogwaaay/mecollage/issues) or share an idea.

## Useful beyond collages

### Turn scattered screenshots into one long image

Two overlapping browser screenshots of a fictional weekend itinerary, joined with the actual screenshot tool.

[<img src="docs/media/stitch-itinerary-result.webp" alt="Actual stitched image of a six-stop fictional Amalfi itinerary" width="180">](https://www.mecollage.top/stitch-screenshots-together/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=stitch_result)

**[Stitch screenshots →](https://www.mecollage.top/stitch-screenshots-together/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=stitch_cta)** · Actual exported PNG, 360 × 797. Synthetic browser screenshots, no private information.

### Show a before-and-after comparison

A locally exposure-adjusted copy and the licensed original, placed in the actual comparison tool. MeCollage combines the two inputs; this is not a claim of automatic photo correction.

[<img src="docs/media/before-after-result.webp" alt="Actual side-by-side before and after comparison exported by MeCollage" width="420">](https://www.mecollage.top/before-and-after-photo-maker/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=before_after_result)

**[Make a before-and-after →](https://www.mecollage.top/before-and-after-photo-maker/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=before_after_cta)** · Actual exported PNG, 1080 × 719. [Photo credits](docs/media/PHOTO-CREDITS.md).

More: [Freeform collage](https://www.mecollage.top/freeform-collage/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=freeform_scene) · [Batch compress](https://www.mecollage.top/batch-compress/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=batch_scene) · [All image tools](https://www.mecollage.top/tools/?utm_source=github&utm_medium=referral&utm_campaign=mecollage_readme&utm_content=tools_scene)

---

## Run the MIT Core

This repository includes **MeCollage Core 0.1.0**, a smaller, dependency-free Canvas implementation for developers who want a transparent, local-first starting point. It is not the source or a deployment mirror of the full hosted product.

### Quickstart

**[Download the standalone Core release](https://github.com/oogwaaay/mecollage/releases/tag/core-v0.1.0)** — choose the attached `mecollage-core-v0.1.0.zip` asset.

From the repository root or the extracted package directory, use Python 3 and a modern web browser. There are no package dependencies, build tools, API keys or accounts.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory core-demo
```

Open **http://127.0.0.1:8080/**, choose your own images or try the sample, select a layout and download a PNG. Up to 12 PNG/JPEG/WebP files, square/portrait/landscape canvases, three layouts, spacing and paper color. The demo uses only built-in browser APIs; actual PNG exports were tested in Chrome and Playwright WebKit at desktop and mobile-size viewports, with all external requests blocked.

![Actual standalone Core running locally with original generated illustration samples](docs/media/core-demo-desktop.png)

<sub>Standalone Core (a separate smaller demo), using original locally generated artwork. [Watch its actual local workflow](docs/media/core-workflow.gif).</sub>

For the pure geometry API, detailed limits, test commands and validation evidence, see the [developer guide](core-demo/GUIDE.md).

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

# Bindrune Studio

A browser-based editor for designing bindrunes from the 24 Elder Futhark runes. Layer, rotate, mirror and arrange runes, draw freehand or with straight lines, and export SVG, PNG or an editable project file.

## Use it

Open the published GitHub Pages site. No account is needed. Drawings save in the current browser, not on a server. To move a design to a different browser or site, export the editable project and import it there. The app can open offline after it has finished loading on a supported browser.

Tap a rune in Select mode, then open **Transform** above the canvas to change its width, height or rotation. Optional size snapping rounds to 5% increments; optional angle snapping rounds to 15° increments. The regular grid Snap still controls position separately.

## Publish on GitHub Pages

1. Put these files at the root of a public GitHub repository. Keep `index.html`, `sw.js`, `icon.svg` and `manifest.webmanifest` together.
2. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
3. Once Pages publishes, open the link shown in **Settings → Pages**.

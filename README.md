# Leonardo Hannas — Personal website

First review version. Original design inspired by the academic/personal website format, not a copy of another person's code.

## Local preview
Open `index.html` in a modern browser. No dependencies, build process, API keys or network requests are needed for the site itself. External profile links require internet access.

## Publish on GitHub Pages
1. Create a public repository named `leonardohannas.github.io` under the `leonardohannas` account (or use the existing repository if applicable).
2. Copy `index.html`, `.nojekyll` and this README to the repository root, commit and push to `main`.
3. In Settings → Pages → Build and deployment, select Deploy from a branch → `main` → `/ (root)` and Save.
4. The expected URL is https://leonardohannas.github.io/ after successful deployment. Verify the published page before sharing it.

## Review before publication
- Confirm degree titles, completion status, all employment titles/dates and descriptions. The USP date is intentionally marked expected until formal graduation is confirmed. The LinkedIn profile could not be read in full.
- Add an approved profile photo and public-facing CV PDF; no placeholder links to unavailable files are included.
- Confirm additional projects and personal interests. The map currently covers São Carlos, the Paris region and Bordeaux; it deliberately does not claim other travel or residence history.
- Review whether any additional Briko details can be shared publicly. Internal work is only described generically.
- Confirm thesis repository visibility before promoting the link.
- English is the default for the initial version; Portuguese/French can be added in a future revision.

## Implementation
Static HTML, CSS, JavaScript; responsive layout; accessible light/dark mode and location selectors; locally embedded SVG map based on Natural Earth public-domain low-resolution geographic boundaries. Map uses a simplified equirectangular projection; dashed lines indicate connections, not actual travel itineraries. No third-party tracking, map API, or CDN required.

To update the map, edit the markers and the `places` object in `index.html`. The SVG uses x=(longitude+180)*2.5, y=(85-latitude)*2.5.

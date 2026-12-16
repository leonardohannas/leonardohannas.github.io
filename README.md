# Leonardo Hannas

Open index.html directly. No build, external fonts, tracking or API keys.
Edit the profile, timeline and project cards in index.html, the palette and responsive layout in style.css and the interactions in site.js.

## Map

Natural Earth public-domain boundaries, simplified equirectangular projection.
The original three locations have custom labels in index.html and descriptions in places.js.
For new trips, add objects to the trips array in places.js with title, period and description strings and numeric lat and lon in decimal degrees. The script creates keyboard-accessible selectors and pins automatically. West and south are negative.

## Deployment

Use only the personal leonardohannas account. Verify gh api user --jq .login and ssh -T git@github.com before pushing. Target leonardohannas/leonardohannas.github.io, public, main branch, Pages source at root. Verify https://leonardohannas.github.io/ after deployment.

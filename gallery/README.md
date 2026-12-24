# Portfolio viewer

[English walkthroughs](https://ethanchen7vm.github.io/ethanchen7vm/) · [الجولات بالعربية](https://ethanchen7vm.github.io/ethanchen7vm/ar/)

The directory and individual case pages are statically generated in English and Arabic. Screenshots have captions, a keyboard-operated viewer, a two-state comparison and direct links to full-size PNGs.

## Run the portfolio

From the repository root use Node.js 22 or newer. The build uses the standard library and has no package dependencies.

```sh
npm run build
npm test
npm start
```

Open [the local portfolio](http://127.0.0.1:7120/ethanchen7vm/). The local preview serves the HTML, artwork and interaction code on loopback. Screens load from the individual projects’ GitHub Pages sites, so the screens and live demos require internet access. Set `PORT` to change the local port.

## Read the implementation

- [catalog.json](catalog.json) lists the 12 examples, bilingual observations, captured dimensions, repository links and source excerpts. Text pairs are ordered English then Arabic.
- [view.mjs](view.mjs) renders the semantic HTML. It also generates the embedded case cards for the VerisMetric site.
- [client.mjs](client.mjs) handles filters, arrow keys, deep links, comparisons and the native modal dialog. Direct image links and the caption transcript remain usable without JavaScript.
- [style.css](style.css) contains the layout, direction-aware controls and motion preferences. [art](art/) holds the vector covers and preview artwork.
- [build.mjs](build.mjs) writes 26 HTML pages and a sitemap to `dist/`. The published copy is on the `gh-pages` branch.
- [verify.mjs](verify.mjs) checks the catalog, paths, links, language alternates and asset references in the generated HTML.

## Navigate

Use the three featured project buttons, or select a track in the directory. In a case, focus a thumbnail and use the arrow keys, Home or End. The arrows follow the document direction. Activate Compare to inspect two captured states together. Enlarge opens the selected image. The 100% button toggles actual pixels, and Escape returns to the invoking control.

All examples use synthetic data. A case’s check count records entries in its browser log. The service tests and the independent zoom test are documented separately in their own repositories.

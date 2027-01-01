# Bemor187 MemeGen

A single static page that builds meme URLs in your browser.

It is a one-page demo (`index.html`). There is no server code here, no build step and no backend. Image generation comes from the public [memegen](https://api.memegen.link) API at api.memegen.link, built on the excellent [jacebrowning/memegen](https://github.com/jacebrowning/memegen) project. The page only builds the URL and shows the image the API returns.

## Live page

A one-shot demo page lives in `index.html`. Enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) to host it at:

**https://bemor187.github.io/bemor187-memegen/**

The page includes a live meme generator that calls the public memegen API, plus a few hidden easter eggs.

## Features

- One static HTML page: open `index.html` and go, no build step and no backend
- Pick a template and caption it, with a live preview from the public memegen API
- The generated image URL is shown on the page so you can copy it
- Five starter templates: Drake, Two Buttons, Distracted Boyfriend, This is Fine and Buzz Lightyear
- A few hidden easter eggs

## Run locally

Open `index.html` in your browser. Or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/.

## Support

If this project is useful:

- [GitHub Sponsors](https://github.com/sponsors/bemor187)
- [Buy Me a Coffee](https://www.buymeacoffee.com/bemor187)

Contributions (especially new templates) are welcome.

## License

MIT — same as the original memegen.

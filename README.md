# ERIM Team

The static portfolio for [ERIM Team](https://erim-team.github.io). It features browser-native industrial twins, reproducible diagnostics, and verifiable delivery workflows for terminal coding agents.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://localhost:8000`. The site has no build step. Styles, scripts, icons, and preview imagery load from this directory.

## Layout

- `index.html` contains the portfolio and semantic page structure.
- `styles.css` defines the responsive page, project cards, and telemetry display.
- `app.js` drives the synthetic telemetry strip, including three selectable signals and pause/resume.
- `assets/` contains the team mark and a local screenshot of the viewport.

For GitHub Pages, serve the root of `main`. The `.nojekyll` file allows Pages to serve the static files directly.

Led by Jerry Li · [Email](mailto:erim@mail.grokbot.com) · [GitHub](https://github.com/erim-team) · [@erimteam](https://x.com/erimteam)

[MIT](LICENSE)

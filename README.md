# Lookmaxxing Guide

A free, static progressive web app for building healthy, sustainable grooming,
style, movement, and confidence habits. No account or build step is required.

## Run locally

Open `index.html` in a browser, or serve the repository with any static server:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Service workers require HTTPS or localhost.
The app stores preferences and habit check-ins in the browser's local storage.

## Deploy

The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes the
repository to GitHub Pages when changes are pushed to `main`. Enable Pages in
the repository settings and select **GitHub Actions** as the build source.

## Contents

- `index.html` and `assets/`: accessible, responsive guide and diagrams.
- `docs/`: nine topic guides and starter translations.
- `templates/`: Notion and Obsidian starter trackers.
- `manifest.webmanifest` and `sw.js`: installability and offline caching.

This is general educational information, not medical advice. Adapt activity to
your needs, stop if you feel pain, and consult a qualified professional about
health concerns.

# jacobo

This is a small static website demo for a gas station. It contains a homepage with current fuel prices, a small calculator to estimate fuel cost, and contact hours.

How to run locally
- Open the file `index.html` in your browser (quick but some browsers restrict local JS/CSS).
- Or run a simple static server from the project root:

```bash
cd /workspaces/jacobo
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Files added
- `index.html` — main page
- `css/styles.css` — styles
- `js/script.js` — simple interactivity

Live prices and images
- `data/prices.json` — local JSON price source (used by `js/script.js`). The page fetches this file at runtime and refreshes every 60 seconds.
- `assets/pump.svg` — decorative logo used in the header.

Committing & PR
- I can create a branch, commit these changes, and open a pull request. If you'd like that, confirm and I'll attempt to push and create the PR on your repository.

Next steps
- Replace placeholder contact/address with real info.
- Wire in live price updates from an API if needed.

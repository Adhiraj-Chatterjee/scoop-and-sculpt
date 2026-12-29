# Scoop & Sculpt

A responsive gelato builder and dessert menu using React 18, Vite, Tailwind CSS and Lucide React. The illustrated preview is made from local SVG layers. Fraunces and Plus Jakarta Sans load from Google Fonts with local fallback fonts.

## Run locally

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

## Verify the release

```sh
npm test
npm run build
npm run preview
```

Open the address printed by Vite. The production files are in `dist/`. Serve them over HTTP. Relative asset links support project subdirectories.

## Publish with GitHub Pages

1. Push the full source tree, including the lockfile and `.github/workflows/deploy.yml`, to the repository's main branch.
2. In Settings → Pages → Build and deployment, choose GitHub Actions as the source.
3. Open Actions → Deploy Scoop & Sculpt. Run the workflow manually if Pages was enabled after the first push. Each subsequent push to main tests, builds and deploys automatically.
4. Open the deployment URL under the github-pages environment. The project URL is [Scoop & Sculpt](https://adhiraj-chatterjee.github.io/scoop-and-sculpt/).

## Customize

Edit `src/catalog.js` to change INR prices, sample calories, colors and menu recipes. Each flavor can be selected once. Choosing a fourth replaces the oldest. Tap a selected flavor to remove it. Reset clears the stack. The ring represents estimated calories relative to a display scale of 820 kcal. These examples require verification before commercial use.

Theme and tray data stay in this browser under `sculpt.dark` and `sculpt.tray`. If the catalog indexes change, version the storage key. Checkout demonstrates confirmation and clears the tray locally. It sends no order and collects no payment. For live transactions connect a server-side order service with independent price checks and a payment provider. Keep secrets out of the client and repository.

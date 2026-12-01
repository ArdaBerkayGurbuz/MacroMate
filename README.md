# MacroMate

[![CI](https://github.com/ArdaBerkayGurbuz/MacroMate/actions/workflows/ci.yml/badge.svg)](https://github.com/ArdaBerkayGurbuz/MacroMate/actions/workflows/ci.yml)
[![Deploy web](https://github.com/ArdaBerkayGurbuz/MacroMate/actions/workflows/deploy-web.yml/badge.svg)](https://github.com/ArdaBerkayGurbuz/MacroMate/actions/workflows/deploy-web.yml)

MacroMate is a macro and nutrition tracker built with Expo (Expo Router, TypeScript).
You log what you eat, see today's calories and macros (protein, carbs, fat) against
your targets, and look back at your history.

It is a learning project: the goal is a small but complete app with linting, tests,
CI and automated web/Android releases.

## Getting started

Requirements: Node.js 20 or newer, npm.

```bash
git clone https://github.com/ArdaBerkayGurbuz/MacroMate.git
cd MacroMate
npm ci
cp .env.example .env   # optional, only if you need environment variables
npm start
```

Then press `w` for the web version, or scan the QR code with Expo Go on your phone.

## Scripts

| Command              | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm start`          | Start the Expo dev server                     |
| `npm run web`        | Start the dev server and open the web version |
| `npm run android`    | Start the dev server for Android              |
| `npm run ios`        | Start the dev server for iOS                  |
| `npm run lint`       | Run ESLint (with Prettier rules)              |
| `npm run format`     | Format all files with Prettier                |
| `npm run typecheck`  | Type-check the project with `tsc --noEmit`    |
| `npm test`           | Run the Jest tests                            |
| `npm run export:web` | Build the static web version into `dist/`     |

Every push and pull request runs lint, typecheck and tests on GitHub Actions
(`.github/workflows/ci.yml`).

## Web version

The web version is live at **https://ardaberkaygurbuz.github.io/MacroMate/**.
On iPhone, open it in Safari and use "Add to Home Screen".

Every push to `main` exports a static build (`npm run export:web`) and publishes it
to GitHub Pages (`.github/workflows/deploy-web.yml`). Because the site lives under
the `/MacroMate` sub-path, `app.json` sets `experiments.baseUrl` to `/MacroMate`;
without it the browser would request the JS and CSS from the domain root and show
a blank page.

## Project structure

```
app/          Screens and navigation (Expo Router, file-based routes)
  (tabs)/     The four main tabs: Today, Add, History, Settings
components/   Reusable UI components
constants/    Shared constants (colors, etc.)
assets/       Images and fonts
```

## License

[MIT](LICENSE)

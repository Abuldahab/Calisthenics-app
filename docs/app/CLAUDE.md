# Handoff for Claude Code: build the Tara Android app

Read these first:
1. `docs/app/SPEC.md`: what to build.
2. `docs/reports/rankup-teardown.md`: the reference app's behaviour.
3. `reference/*.jpg`: the reference screenshots. They stay local and are not committed.

The web app in this repo (`index.html`, `js/`, `css/`) is the working source of truth for program data, the exercise library, coaching logic and the 3D rig. Port its logic; do not reinvent it.

## Rules
- Clean room. Copy the layout, sizes, flows and motion from the reference. Never copy its name, logo, medal or exercise art, or its text. Use Tara colours (SPEC §2) and our own icons and art.
- No Market, Social, posting, sharing or guilds.
- Work phase by phase (SPEC §7). After each phase, build a release APK, install it on the phone over USB (`flutter install`), and check every screen against the reference screenshots side by side.
- Keep `flutter analyze` clean. Write widget tests for the set table, rest timer, EXP engine and quests.

## Setup
- `flutter create --org app.tara --project-name tara_app app` in the repo root, so the Flutter project lives in `app/`.
- Packages: flutter_riverpod, go_router, drift + sqlite3_flutter_libs, webview_flutter, flutter_local_notifications, health, permission_handler, image_picker, shimmer, intl.
- Fonts: Rajdhani and Inter, bundled in `app/assets/fonts`.
- 3D: copy `js/p3d/*`, `js/vendor/three.module.min.js` and a small `player.html` into `app/assets/p3d/`, and load them in a WebView with `loadFlutterAsset`.
- Data: generate `app/assets/data/*.json` from `js/data.js`, `js/library.js` and `js/game.js` with a node script in `tools/`.
- Exercise art: render key poses with `tools/vid/rig.html` (Playwright) into `app/assets/frames/<id>_<n>.png`, using the chalk background and line-art style from SPEC §3.3.

## CI
`.github/workflows/apk.yml`: on push to `app-dev`, set up Flutter stable and run `flutter build apk --release` in `app/`. Upload the result to a GitHub Release named `tara-<date>-<sha>`.

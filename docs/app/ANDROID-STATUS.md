# Tara Android 1.0.3 test build

The Android source is on the Android branch of Calisthenics-app. Its existing web counterpart is on `tara-dev`. The native app uses Drift over local SQLite and its own assets. The Rank Up write-up in `docs/reports/rankup-teardown.md` is a behavioral reference, not a dependency.

## Daily training changes in 1.0.3

- Home → Build my plan and Plan → Edit training days save a weekly subset of Tara’s split and available equipment. Weeks 6 and 12 halve exercise sets, and weeks 7–11 use five sets of 3–5 on main lifts. The first saved workout anchors the cycle. Preview a date using Month view. Ladder steps and pinned swaps carry forward.
- Reopening an active workout goes directly to its player. Starting via another entry point keeps the active sets. Rest alarm updates run in order, and extending a just-expired timer supports another expiry. Foreground feedback respects the sound and vibration settings.
- The Home bell opens local training and quest reminders. A user can schedule or clear one approximate Android reminder for the next selected training day. Permission and delivery on a locked Samsung need device QA.
- Settings → Health Connect · Read steps requests read-only access after a tap and displays today's aggregate on screen. It distinguishes unavailable, update-needed, denied and read-error states. Step totals do not enter storage, backup or rewards. The test suite uses synthetic health responses.
- Application ID remains `app.tara.tara_app`. Test version is 1.0.3+4. Compare the verified CI signer against 1.0.2 before attempting an update. The test runner uses its own debug signing key.

## Existing Android features

- Native Account with class medals, levels, saved workouts and set-level history, plus repeating a prior workout as a new session.
- Training week calendar, day details and starting a program workout. The calendar opens the selected prescription in the player.
- Skill ladder progress with confirmation; progress and the log event are saved together.
- Weekly reward claim and quest EXP are tracked locally. A week cannot be claimed twice. The finish screen shows the earned EXP after the daily cap.
- Backups exported by Tara web merge workout records and ladder events in one SQLite transaction. Duplicate input rows and re-imports don't duplicate records. This is not a full migration of the web game's ranks, achievements, shields, or closet.
- Account → Android backup saves or merges a portable JSON copy of finished sessions, notes, settings and progress. Android automatic backup and app-data transfer are disabled by the manifest and extraction rules; choose a local folder for a private manual backup. Live workouts and timers are not portable.
- JDK 21 runs Gradle, while Java and Kotlin sources still target 17. The old APK runner crashed inside Android Lint when it tried to call a JDK 21 method on JDK 17. Lint is not bypassed. The review branch uploads a test artifact only; it does not publish a GitHub Release.

## Still outstanding

Health Connect walk/run and XP integration, full goal/body/style/food wizard, meal plans and swaps, historical reminder groups, achievements and cosmetic rewards, real-device QA and full transfer of historical web game rewards. Reference screenshots and the user's videos are not committed, so screen-for-screen parity is not verified. Keep Tara artwork original and don't add any Rank Up binaries or assets.

## Reproduce

Use Flutter 3.50.2, JDK 21 and Android API 36. In a fresh checkout:

```sh
bash tools/restore-binaries.sh
node tools/build-app-data.mjs
node tools/build-p3d.mjs
cd app
flutter pub get --enforce-lockfile
flutter analyze
flutter test
flutter build apk --release
```

Use `bash tools/pack-native-source.sh` from the root after editing Android source. It excludes generated bundles and personal Android Studio settings. The test APK uses a debug signing key. Don't uninstall an older build to install it unless your workouts are backed up; a different key prevents Android from updating in place. Do not use that key for a production or Play Store release.

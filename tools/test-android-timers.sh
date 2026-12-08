#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../app"
flutter build apk --debug --no-pub
(cd android && ./gradlew :app:assembleDebugAndroidTest)
adb install -r build/app/outputs/flutter-apk/app-debug.apk
probe="$(find build/app/outputs -iname '*androidtest.apk' -print -quit)"
test -n "$probe"
adb install -t -r "$probe"
package=app.tara.tara_app
adb shell appops set "$package" SCHEDULE_EXACT_ALARM allow
for mode in denied background locked; do
  if [[ "$mode" == background ]]; then adb shell pm grant "$package" android.permission.POST_NOTIFICATIONS; fi
  if [[ "$mode" == locked ]]; then adb shell input keyevent KEYCODE_SLEEP; sleep 1; fi
  adb shell am instrument -w -e mode "$mode" "$package.test/$package.TimerProbe" | tee "$RUNNER_TEMP/timer-$mode.log"
  grep -q TARA_TIMER_PROBE_OK "$RUNNER_TEMP/timer-$mode.log"
done

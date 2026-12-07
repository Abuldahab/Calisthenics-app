#!/usr/bin/env bash
# Pack the authored Flutter source and stable binary assets, not a build or any local settings.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
[[ -f app/pubspec.yaml && -f app/android/gradle/wrapper/gradle-wrapper.jar ]]
tar --sort=name --mtime='UTC 1970-01-01' --owner=0 --group=0 --numeric-owner \
  --exclude=app/.dart_tool --exclude=app/.idea --exclude=app/build \
  --exclude=app/coverage --exclude='*.iml' --exclude='*.jks' --exclude='*.keystore' \
  --exclude=app/.flutter-plugins-dependencies --exclude=app/.flutter-plugins \
  --exclude=app/android/.gradle --exclude=app/android/.kotlin --exclude=app/android/local.properties \
  --exclude=app/android/key.properties --exclude=app/android/app/src/main/java/io/flutter/plugins/GeneratedPluginRegistrant.java \
  --exclude=app/android/app/build --exclude=app/assets/data --exclude=app/assets/p3d/p3d \
  --exclude=app/assets/p3d/vendor --exclude='*.sqlite*' --exclude='*.apk' --exclude='*.aab' -cf - \
  app/.gitignore app/.metadata app/README.md app/analysis_options.yaml app/pubspec.yaml app/pubspec.lock \
  app/android app/assets/fonts app/assets/p3d/player.html app/lib app/test \
  | gzip -n | base64 -w 76 | split -a2 -d -b 88000 - "$tmp/app.tar.gz.b64.part"
find tools/src -maxdepth 1 -type f -name 'app.tar.gz.b64.part[0-9][0-9]' -delete
mv "$tmp"/app.tar.gz.b64.part* tools/src/

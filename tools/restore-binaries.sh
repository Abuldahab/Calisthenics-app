#!/bin/bash
# The Flutter project travels as a base64 tar archive (tools/src/) because the
# connector push is text-only. Unpack it, then the workflow regenerates
# app/assets/data and app/assets/p3d from the web sources.
set -euo pipefail
cd "$(dirname "$0")/.."
cat tools/src/app.tar.gz.b64.part* | base64 -d | tar xz
echo "app/ unpacked"

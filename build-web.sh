#!/bin/sh
set -eu
cd "$(dirname "$0")"

output=${1:-dist}
python3 build-html.py "$output/index.html" --browser
python3 web/build-offline.py "$output"

#!/bin/sh
set -eu
cd "$(dirname "$0")"
app=DeadLetter.app
flag=-O
if [ "${1:-}" = test ];then app=.work/Trial.app;flag="-D TEST";fi
d="$app/Contents"
mkdir -p "$d/MacOS" "$d/Resources"
cp src/Info.plist "$d/"
if [ -f src/DeadLetter.icns ];then cp src/DeadLetter.icns "$d/Resources/";fi
if [ "$app" = .work/Trial.app ]; then
 python3 build-html.py "$d/Resources/deadletter.html" --test-source "${TEST_SOURCE-test.js}"
else
 python3 build-html.py "$d/Resources/deadletter.html"
fi
if [ ! -f "$d/MacOS/DeadLetter" ] || [ src/main.swift -nt "$d/MacOS/DeadLetter" ];then
swiftc $flag -module-cache-path "${TMPDIR:-/tmp}/LacunaModules" src/main.swift -o "$d/MacOS/DeadLetter"
fi
codesign --force --sign - "$app"
codesign --verify --strict "$app"
if [ "$app" = .work/Trial.app ];then "$d/MacOS/DeadLetter";fi

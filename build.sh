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
python3 - "$d/Resources/deadletter.html" "$app" <<'PY'
import sys,pathlib,base64,os
P=pathlib.Path
css=''
js='\n'.join(P('src/'+f+'.js').read_text() for f in ['art','cast','vault','game'])
if 'Trial' in sys.argv[2]:js+='\n'+P(os.getenv('TEST_SOURCE','test.js')).read_text()
P(sys.argv[1]).write_text('<!doctype html><meta charset="utf-8"><style>'+css+'body{margin:0;background:#081323;overflow:hidden;-webkit-user-select:none}canvas{display:block;position:absolute;inset:0;margin:auto;width:min(100vw,160vh);height:min(100vh,62.5vw)}</style><canvas></canvas><script>window.onerror=(m,u,l)=>window.report=m+" "+l</script><script>'+js+'</script>')
PY
if [ ! -f "$d/MacOS/DeadLetter" ] || [ src/main.swift -nt "$d/MacOS/DeadLetter" ];then
swiftc $flag -module-cache-path "${TMPDIR:-/tmp}/LacunaModules" src/main.swift -o "$d/MacOS/DeadLetter"
fi
codesign --force --sign - "$app"
codesign --verify --strict "$app"
if [ "$app" = .work/Trial.app ];then "$d/MacOS/DeadLetter";fi

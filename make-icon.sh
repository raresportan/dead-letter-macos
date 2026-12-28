#!/bin/sh
set -eu
cd "$(dirname "$0")"
TEST_SOURCE=icon.js sh build.sh test > .work/encoded
python3 - <<'PY'
import re,base64,io,struct
from PIL import Image
data=re.search('base64,([A-Za-z0-9+/=]+)',open('.work/encoded').read())[1]
im=Image.open(io.BytesIO(base64.b64decode(data)))
x=(im.width-im.height)//2
im=im.crop((x,0,x+im.height,im.height))
b=b''
for size,tag in [(16,'icp4'),(32,'icp5'),(64,'icp6'),(128,'ic07'),(256,'ic08'),(512,'ic09'),(1024,'ic10')]:
 o=io.BytesIO();im.resize((size,size),Image.Resampling.LANCZOS).save(o,format='PNG');p=o.getvalue()
 b+=tag.encode()+struct.pack('>I',len(p)+8)+p
open('src/DeadLetter.icns','wb').write(b'icns'+struct.pack('>I',len(b)+8)+b)
PY

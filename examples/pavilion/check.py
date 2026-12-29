import re
import json
import subprocess
from xml.etree import ElementTree as ET
import app
from pathlib import Path

for key in ['/','/story.mjs','/paper.mjs','/scene.mjs','/page.css','/unknown']:
    log = []
    response = app.app({'PATH_INFO':key},lambda code, headers: log.append((code, headers)))
    assert log[0][0] == ('404 Not Found' if key=='/unknown' else '200 OK')
    assert len(response[0])

html=app.render()
for fragment in re.findall('href="#(.*?)"',html):
    assert f'id="{fragment}"' in html
assert 'prefers-reduced-motion:no-preference' in Path('page.css').read_text()
frames=json.loads(subprocess.check_output(['node','check.mjs']).decode())
for svg,frame in zip(re.findall(r'<svg.*?</svg>',html,re.S),frames,strict=True):
    el=ET.fromstring(svg)
    assert [face.get('points') for face in el.iter('polygon')] == [f['coords'] for f in frame['faces']]
    assert el.find('polyline').get('points') == frame['crease']
print('OK: WSGI, in-page links, 1001 frames, reverse, flat and folded SVG endpoints')

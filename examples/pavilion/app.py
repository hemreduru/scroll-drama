"""Yerel bir kavramsal sergi. python app.py"""
from math import sin, cos, radians
from pathlib import Path
from wsgiref.simple_server import make_server

BASE = Path(__file__).parent


def illustration(final):
    a = radians(43 if final else 0)
    side = radians(90 if final else 0)
    tilt = radians(26 if final else 90)
    yaw = radians(23 if final else 0)
    nodes = [(0, 0)]
    for angle, length in [(side, 145)] + [(a, 82), (-a, 82)] * 3 + [(-side, 145)]:
        x, h = nodes[-1]
        nodes.append((x + length * cos(angle), h + length * sin(angle)))
    def coord(i, d):
        x, h = nodes[i]
        x -= nodes[-1][0] / 2
        h -= max(q[1] for q in nodes) / 2
        u = 450 + x * cos(yaw) + d * sin(yaw)
        v = 260 + (d * cos(yaw) - x * sin(yaw)) * sin(tilt) - h * cos(tilt)
        return f'{u:.2f},{v:.2f}'
    points = [[coord(i, d) for d in (-154, 154)] for i in range(9)]
    faces = ''.join(f'<polygon points="{points[i][0]} {points[i+1][0]} {points[i+1][1]} {points[i][1]}" fill="{colour}"/>'
                    for i in reversed(range(8))
                    for colour in [('#88a0b7' if i in (0, 7) else '#bad2d9' if i % 2 else '#fffef9') if final else '#fffef9'])
    label = 'Kurulu pavyonun ortasında turuncu mahya' if final else 'Kâğıdın ortasında turuncu kat çizgisi'
    return f'''<svg viewBox="0 0 900 520" role="img" aria-label="{label}">
    <g stroke="#203f55" stroke-width="2">{faces}</g>
    <polyline stroke="#ce400c" stroke-width="8" points="{' '.join(points[4])}"/>
    </svg>'''


def render():
    return f'''<!doctype html>
<html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kırma · Kâğıt pavyon</title><link href="/page.css" rel="stylesheet">
<main id="bas">
<section class="track"><div class="stage">
<header><p>Mimari maket çalışması</p><a href="#son">Son hâline geç</a></header>
<h1>Kırma</h1>
<figure>{illustration(False)}<figcaption>Turuncu çizgiyi izle. <span>Tek bir kat izi, çatının orta sırtına dönüşüyor.</span></figcaption></figure>
</div></section>
<article id="son" tabindex="-1"><h2>Bir kâğıt, üç sırt.</h2>{illustration(True)}
<p>İki kenar yere doğru kıvrılarak yan duvarları oluşturuyor. Aradaki kâğıt bir yelpaze gibi toplanıyor. Işık her katın bir yüzünü aydınlatırken diğerini gölgede bırakıyor.</p>
<a href="#bas">Çizime dön</a></article></main>
<script type="module" src="/story.mjs"></script></html>'''


def app(env, start_response):
    path = env['PATH_INFO']
    if path == '/':
        mime, data = 'text/html', render().encode()
    elif path in ('/scene.mjs', '/story.mjs', '/paper.mjs', '/page.css'):
        mime = 'text/css' if path.endswith('.css') else 'text/javascript'
        data = (BASE / path[1:]).read_bytes()
    else:
        start_response('404 Not Found', [('Content-Type', 'text/plain')])
        return [b'404']
    start_response('200 OK', [('Content-Type', mime + '; charset=utf-8')])
    return [data]


if __name__ == '__main__':
    with make_server('127.0.0.1', 8000, app) as httpd:
        httpd.serve_forever()

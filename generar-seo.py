#!/usr/bin/env python3
"""Regenera sitemap.xml y robots.txt a partir de las páginas reales (raíz EN + carpetas de idioma).

Uso:  python3 generar-seo.py [https://USUARIO.github.io/REPOSITORIO/]

- NO modifica ninguna página: lee el <link rel="canonical"> y los <link rel="alternate" hreflang>
  de cada archivo, así que el sitemap siempre coincide con lo que Google verá.
- Omite 404, google*.html, páginas con noindex y las redirecciones (meta refresh).
- Es idempotente: puedes ejecutarlo cuantas veces quieras.
"""
import glob
import os
import re
import sys
from datetime import date

base = (sys.argv[1] if len(sys.argv) > 1 else 'https://volpcsinfo.github.io/utilsvolpsound/').rstrip('/') + '/'
os.chdir(os.path.dirname(os.path.abspath(__file__)))

files = sorted(glob.glob('*.html')) + sorted(glob.glob('*/*.html'))
entries = []
for f in files:
    name = os.path.basename(f)
    if name == '404.html' or name.startswith('google'):
        continue
    s = open(f, encoding='utf8').read()
    if 'http-equiv="refresh"' in s or re.search(r'<meta[^>]+name="robots"[^>]+noindex', s):
        continue
    can = re.search(r'<link rel="canonical" href="([^"]+)"', s)
    if not can:
        print('AVISO: sin canonical ->', f)
        continue
    alts = re.findall(r'<link rel="alternate" hreflang="([\w-]+)" href="([^"]+)"', s)
    entries.append((can.group(1), alts, f))

today = date.today().isoformat()
out = ['<?xml version="1.0" encoding="UTF-8"?>',
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for loc, alts, f in entries:
    out.append('  <url>')
    out.append(f'    <loc>{loc}</loc>')
    for lang, href in alts:
        out.append(f'    <xhtml:link rel="alternate" hreflang="{lang}" href="{href}"/>')
    out.append(f'    <lastmod>{today}</lastmod>')
    out.append(f'    <priority>{"1.0" if loc == base else "0.8"}</priority>')
    out.append('  </url>')
out.append('</urlset>')
open('sitemap.xml', 'w', encoding='utf8').write('\n'.join(out) + '\n')
open('robots.txt', 'w', encoding='utf8').write(f'User-agent: *\nAllow: /\n\nSitemap: {base}sitemap.xml\n')
print(f'OK: {len(entries)} URLs en sitemap.xml y robots.txt para {base}')

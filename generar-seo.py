#!/usr/bin/env python3
"""Genera canonical estático, sitemap.xml y robots.txt para el sitio.
Uso:  python3 generar-seo.py https://USUARIO.github.io/REPOSITORIO/
Se puede ejecutar varias veces (es idempotente)."""
import re, sys, glob, os
from datetime import date

if len(sys.argv) != 2 or not sys.argv[1].startswith('http'):
    sys.exit('Uso: python3 generar-seo.py https://USUARIO.github.io/REPOSITORIO/')
base = sys.argv[1].rstrip('/') + '/'
os.chdir(os.path.dirname(os.path.abspath(__file__)))
pages = sorted(f for f in glob.glob('*.html') if f != '404.html')
for f in pages:
    s = open(f, encoding='utf8').read()
    url = base if f == 'index.html' else base + f
    s = re.sub(r'\s*<link rel="canonical"[^>]*>', '', s)
    s = re.sub(r'\s*<meta property="og:url"[^>]*>', '', s)
    tags = f'  <link rel="canonical" href="{url}" />\n  <meta property="og:url" content="{url}" />\n'
    s = s.replace('</head>', tags + '</head>', 1)
    open(f, 'w', encoding='utf8').write(s)
today = date.today().isoformat()
urls = ''.join(
    f'  <url>\n    <loc>{base if f == "index.html" else base + f}</loc>\n    <lastmod>{today}</lastmod>\n'
    f'    <priority>{"1.0" if f == "index.html" else "0.8"}</priority>\n  </url>\n' for f in pages)
open('sitemap.xml', 'w', encoding='utf8').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '</urlset>\n')
open('robots.txt', 'w', encoding='utf8').write(f'User-agent: *\nAllow: /\n\nSitemap: {base}sitemap.xml\n')
print(f'OK: {len(pages)} páginas con canonical, sitemap.xml y robots.txt para {base}')

#!/usr/bin/env python3
"""Makes the Lithuanian and Russian portfolio (lt/index.html, ru/index.html) from the English index.html,
adds the language switch, search-engine tags (hreflang, JSON-LD about me) and writes sitemap.xml and robots.txt.

  python3 scripts/build-lang.py

Run it after changing index.html. New English text that is not in scripts/i18n.py stays in English.
"""
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root / 'scripts'))
from i18n import LT, RU, MONTHS, WORDS  # noqa: E402

SITE = 'https://vakajank-cy.github.io/vakajank-cy-github-io/'
LANGS = {'en': '', 'lt': 'lt/', 'ru': 'ru/'}
NAMES = {'en': 'EN', 'lt': 'LT', 'ru': 'RU'}
DESC = {
    'en': 'Vakaris Jonas Jankauskas (Vakajank-cy), a young developer from Lithuania: apps, developer tools, desktop shells, games, a radio station and stories. All open source on GitHub.',
    'lt': 'Vakaris Jonas Jankauskas (Vakajank-cy) – jaunas programuotojas iš Lietuvos: programos, įrankiai programuotojams, žaidimai, radijo stotis ir istorijos. Viskas atviro kodo GitHub\'e.',
    'ru': 'Vakaris Jonas Jankauskas (Vakajank-cy) — молодой разработчик из Литвы: приложения, инструменты для программистов, игры, радиостанция и истории. Всё с открытым кодом на GitHub.',
}
OG = {
    'en': '20+ open-source projects: a music studio, an IDE, a remote desktop tool, a Dynamic Island for Windows and more.',
    'lt': 'Daugiau nei 20 atviro kodo projektų: muzikos studija, programavimo aplinka, nuotolinio darbalaukio įrankis, Dynamic Island Windows\'ui ir kiti.',
    'ru': 'Более 20 проектов с открытым кодом: музыкальная студия, среда разработки, удалённый рабочий стол, Dynamic Island для Windows и другое.',
}

src = (root / 'index.html').read_text(encoding='utf-8')


def chip(text, lang):
    m = re.match(r'^(v[\w.]+ · )?([A-Z][a-z]{2}) (\d{1,2}), (\d{4})(.*)$', text)
    if not m:
        return None
    ver, mon, day, year, rest = m.groups()
    mi = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].index(mon)
    date = f'{year}-{mi + 1:02d}-{int(day):02d}' if lang == 'lt' else f'{int(day)} {MONTHS["ru"][mi]} {year}'
    for a, b in WORDS[lang]:
        rest = rest.replace(a, b)
    return (ver or '') + date + rest


def translate_text(text, lang):
    d = LT if lang == 'lt' else RU
    s = text.strip()
    if not s:
        return text
    t = d.get(s) or chip(s, lang)
    if t is None:
        return text
    lead = text[:len(text) - len(text.lstrip())]
    trail = text[len(text.rstrip()):]
    return lead + t + trail


def build(lang):
    html = src
    d = LT if lang == 'lt' else RU
    # keep scripts, styles and drawings as they are
    keep = []

    def stash(m):
        keep.append(m.group(0))
        return f'\x00{len(keep) - 1}\x00'
    html = re.sub(r'<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>', stash, html, flags=re.S)
    # text between tags
    html = re.sub(r'>([^<>\x00]+)<', lambda m: '>' + translate_text(m.group(1), lang) + '<', html)
    # some attributes
    html = re.sub(r'\b(alt|aria-label|title)="([^"]*)"', lambda m: f'{m.group(1)}="{d.get(m.group(2), m.group(2))}"', html)
    html = re.sub(r'\x00(\d+)\x00', lambda m: keep[int(m.group(1))], html)
    # names inside drawings
    html = re.sub(r'<title>([^<]+)</title>', lambda m: f'<title>{d.get(m.group(1), m.group(1))}</title>', html)
    # the radio button's words are set by a script
    if lang == 'lt':
        html = html.replace("'■ Stop'", "'■ Sustabdyti'").replace("'Offline right now'", "'Dabar neveikia'").replace("'▶ Listen here'", "'▶ Klausyti čia'")
    else:
        html = html.replace("'■ Stop'", "'■ Стоп'").replace("'Offline right now'", "'Сейчас не в эфире'").replace("'▶ Listen here'", "'▶ Слушать здесь'")
    # paths one folder up
    html = re.sub(r'(src|href)="(assets/|store/|swan/|play/)', r'\1="../\2', html)
    html = html.replace('url("swan/', 'url("../swan/')
    html = html.replace('<html lang="en">', f'<html lang="{lang}">', 1)
    return html


def head_tags(html, lang):
    url = SITE + LANGS[lang]
    alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{SITE + p}">\n' for l, p in LANGS.items())
    alt += f'<link rel="alternate" hreflang="x-default" href="{SITE}">\n'
    person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': 'Vakaris Jonas Jankauskas',
        'alternateName': ['Vakaris Jankauskas', 'Vakajank-cy'],
        'url': SITE,
        'image': SITE + 'assets/nova-studio.jpg',
        'description': DESC[lang],
        'nationality': {'@type': 'Country', 'name': 'Lithuania'},
        'homeLocation': {'@type': 'Country', 'name': 'Lithuania'},
        'knowsLanguage': ['lt', 'en'],
        'knowsAbout': ['Software development', 'JavaScript', 'Go', 'C++', 'Python', 'Electron', 'Godot', 'Android', 'iOS'],
        'sameAs': ['https://github.com/Vakajank-cy'],
    }
    site = {'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Vakaris Jonas Jankauskas', 'url': SITE, 'inLanguage': ['en', 'lt', 'ru']}
    tags = (alt
            + f'<meta property="og:url" content="{url}">\n'
            + '<meta property="og:type" content="profile">\n'
            + '<meta property="profile:first_name" content="Vakaris">\n<meta property="profile:last_name" content="Jankauskas">\n'
            + f'<meta property="og:locale" content="{ {"en": "en_GB", "lt": "lt_LT", "ru": "ru_RU"}[lang] }">\n'
            + '<meta name="twitter:card" content="summary_large_image">\n'
            + '<meta name="author" content="Vakaris Jonas Jankauskas">\n'
            + '<meta name="robots" content="index, follow">\n'
            + '<script type="application/ld+json">' + json.dumps(person, ensure_ascii=False) + '</script>\n'
            + '<script type="application/ld+json">' + json.dumps(site, ensure_ascii=False) + '</script>\n')
    html = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{DESC[lang]}">', html, count=1)
    html = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{OG[lang]}">', html, count=1)
    title = {'en': 'Vakaris Jonas Jankauskas: Portfolio', 'lt': 'Vakaris Jonas Jankauskas – portfolio', 'ru': 'Vakaris Jonas Jankauskas — портфолио'}[lang]
    html = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{title}">', html, count=1)
    html = re.sub(r'<title>[^<]*</title>', f'<title>{title} | Vakajank-cy</title>', html, count=1)
    html = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', html, count=1)
    # remove what an earlier run added, then add it again
    html = re.sub(r'<!-- seo -->.*?<!-- /seo -->\n', '', html, flags=re.S)
    html = html.replace('<link rel="canonical"', '<!-- seo -->\n' + tags + '<!-- /seo -->\n<link rel="canonical"', 1)
    # language switch in the top bar
    up = '' if lang == 'en' else '../'
    links = ''.join(
        f'<a href="{up}{LANGS[l]}" hreflang="{l}" lang="{l}"' + (' aria-current="true" style="font-weight:700"' if l == lang else '') + f'>{NAMES[l]}</a>'
        for l in LANGS)
    html = re.sub(r'\n\s*<span class="langs"[^>]*>.*?</span>', '', html)
    html = html.replace('\n</div></nav>', f'\n  <span class="langs" style="display:inline-flex;gap:10px">{links}</span>\n</div></nav>', 1)
    return html


en = head_tags(src, 'en')
(root / 'index.html').write_text(en, encoding='utf-8')
src = en
for lang in ('lt', 'ru'):
    out = root / lang
    out.mkdir(exist_ok=True)
    page = head_tags(build(lang), lang)
    (out / 'index.html').write_text(page, encoding='utf-8')
    left = [s for s in re.findall(r'>([^<>]{25,})<', re.sub(r'<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>', '', page, flags=re.S))
            if re.search(r'\b(the|and|with|my)\b', s)]
    print(lang, 'done;', len(left), 'English sentences left', *left[:5], sep='\n  ')

# sitemap and robots
urls = [SITE + p for p in LANGS.values()] + [SITE + 'store/', SITE + 'swan/'] + [SITE + f"store/{a['slug']}/" for a in json.loads((root / 'store/apps.json').read_text())['apps']]
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for u in urls:
    sm.append(f'  <url><loc>{u}</loc><changefreq>weekly</changefreq>')
    if 'store' not in u and 'swan' not in u:
        for l, p in LANGS.items():
            sm.append(f'    <xhtml:link rel="alternate" hreflang="{l}" href="{SITE + p}"/>')
    sm.append('  </url>')
sm.append('</urlset>')
(root / 'sitemap.xml').write_text('\n'.join(sm) + '\n', encoding='utf-8')
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n', encoding='utf-8')
print('sitemap.xml and robots.txt written')

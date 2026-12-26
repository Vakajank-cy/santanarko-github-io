#!/usr/bin/env python3
"""Draws every app logo as one family: a diagonal gradient (bright, deep, bright) and one bold white mark.
Cadenza's own logo set the style and is not redrawn here.

  python3 scripts/build-icons.py        writes store/icons/svg/*.svg and store/icons/*.png (needs Google Chrome + playwright)
"""
import json
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'store' / 'icons'
(out / 'svg').mkdir(parents=True, exist_ok=True)


def s(d, w=10, cap='round', join='round', extra=''):
    return f'<path d="{d}" fill="none" stroke="#fff" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="{join}" {extra}/>'


def f(d, extra=''):
    return f'<path d="{d}" fill="#fff" {extra}/>'


def cut(shape, hole):
    """white shape with a hole that shows the gradient; draw the hole in black"""
    return f'<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">{shape}{hole}</mask><rect width="100" height="100" fill="#fff" mask="url(#m)"/>'


def k(d, w=6, cap='round'):
    return f'<path d="{d}" fill="none" stroke="#000" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round"/>'


def c(x, y, r, fill='#fff'):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'


def ring(x, y, r, w):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#fff" stroke-width="{w}"/>'


def star(x, y, r, q=.2):
    i = r * q
    return f'M{x} {y - r}Q{x + i * .6} {y - i * .6} {x + r} {y}Q{x + i * .6} {y + i * .6} {x} {y + r}Q{x - i * .6} {y + i * .6} {x - r} {y}Q{x - i * .6} {y - i * .6} {x} {y - r}z'


BOTTLE = 'M46 17h8v15c0 5 7 8 7 16v29c0 4-3 6-6 6H45c-3 0-6-2-6-6V48c0-8 7-11 7-16z'
G = json.loads((root / 'scripts' / 'swan-s.json').read_text())

# id: (bright, deep, bright, mark)
ICONS = {
    'nova-studio': ('#8ea6ff', '#0f1138', '#2f6bff', s('M29 75V28L69 75V52', 10.5) + f(star(69, 29, 16))),
    'prism': ('#4cc3ff', '#1b1454', '#cf5cff', s('M31 77V23H53a19 19 0 0 1 0 38H31', 10.5) + f('M51 32.500l9.500 9.500-9.500 9.500-9.500-9.500z')),
    'frameline': ('#ff9142', '#3b0d23', '#ff3f74', s('M31 77V25H72M31 50H50', 10.5) + f('M58 48.500c0-2.400 2.500-3.800 4.500-2.500l15 9.600c1.900 1.200 1.900 3.900 0 5.100l-15 9.600c-2 1.300-4.500-.1-4.500-2.500z')),
    'bridge': ('#62abff', '#141a5e', '#8f5cff', s('M17 66H83', 8.500) + s('M34 25V78M66 25V78', 8.500) + s('M17 55Q28 48 34 29Q50 66 66 29Q72 48 83 55', 5) + s('M50 50V62', 5)),
    'veil': ('#36dcc6', '#0b2352', '#3f7dff', cut(f('M50 18l28 9.500v22c0 17-12 28-28 34-16-6-28-17-28-34v-22z', 'stroke="#fff" stroke-width="4" stroke-linejoin="round"'), k('M37.500 38L50 64.500 62.500 38', 9))),
    'islet': ('#ffbd3f', '#2c1206', '#ff6b12', '<rect x="21" y="23" width="58" height="54" rx="14" fill="none" stroke="#fff" stroke-width="8.500"/><rect x="35" y="33" width="30" height="12.500" rx="6.250" fill="#fff"/>' + s('M41 57V63M50 54V66M59 57V63', 5.500)),
    'amber': ('#ffcf52', '#5c1c06', '#ff8420', s('M25 76L50 25 75 76', 10.500) + f('M50 47c6 7.600 9 12 9 16.500a9 9 0 0 1-18 0C41 59 44 54.600 50 47z')),
    'keeper': ('#2fe0ae', '#062d42', '#2384ee', s('M68 30A27 27 0 1 0 77 51', 9.500, 'butt') + f('M60 38.500L79 40 78.500 20z', 'stroke="#fff" stroke-width="2.500" stroke-linejoin="round"') + s('M50 38V59M41.500 52L50 60.500l8.500-8.500', 7)),
    'control-center': ('#8b97ff', '#17153f', '#24c8ff', s('M31 72.500A28 28 0 1 1 69 72.500', 10, 'round') + s('M50 53L62 39', 8) + c(50, 53, 7.500)),
    'pigiau': ('#5dea94', '#06402f', '#b9e62f', cut(f('M47 20H74a6 6 0 0 1 6 6V53L53.500 79.500a6 6 0 0 1-8.500 0L20.500 55a6 6 0 0 1 0-8.500z', 'stroke="#fff" stroke-width="2" stroke-linejoin="round"'), c(67.5, 32.5, 5, '#000') + k('M46 39V60M37 51.500L46 60.500 55 51.500', 7))),
    'recall': ('#ac85ff', '#26125c', '#ff72b4', '<mask id="b" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect x="21" y="22" width="47" height="42" rx="9" fill="#fff"/><rect x="29" y="33" width="60" height="60" rx="13" fill="#000"/></mask><rect width="100" height="100" fill="#fff" opacity=".62" mask="url(#b)"/>' + cut('<rect x="33" y="37" width="47" height="42" rx="9.500" fill="#fff"/>', k('M46 58.500L54 66.500 68 50', 7.500))),
    'room-404': ('#ff5a78', '#1b0611', '#8f1540', s('M30 79V25a5 5 0 0 1 5-5H65a5 5 0 0 1 5 5V79', 7.500) + cut(f('M39 28.500L59 35V84L39 78z', 'stroke="#fff" stroke-width="2" stroke-linejoin="round"'), c(53, 58, 3, '#000')) + s('M20 79.500H30M70 79.500H80', 7.500)),
    'europos-keliai': ('#3fcbff', '#0b2449', '#40e088', s('M27 46a23 23 0 0 1 46 0', 9, 'butt') + cut(f('M43 52H57L76 81H24z', 'stroke="#fff" stroke-width="3" stroke-linejoin="round"'), k('M50 55V60M50 66V72M50 78V84', 4.500, 'butt'))),
    'drasiai': ('#ff74bd', '#3d0f52', '#ff9040', f'<g transform="rotate(38 50 50) translate(50 50) scale(.86) translate(-50 -50)">{cut(f(BOTTLE, "stroke=#fff stroke-width=2 stroke-linejoin=round".replace("=#fff", "=" + chr(34) + "#fff" + chr(34)).replace("=2 ", "=" + chr(34) + "2" + chr(34) + " ").replace("=round", "=" + chr(34) + "round" + chr(34))), "<rect x=" + chr(34) + "39" + chr(34) + " y=" + chr(34) + "54" + chr(34) + " width=" + chr(34) + "22" + chr(34) + " height=" + chr(34) + "15" + chr(34) + " fill=" + chr(34) + "#000" + chr(34) + "/>")}</g>' + s('M20.500 40A31 31 0 0 1 40 20.600M79.500 60A31 31 0 0 1 60 79.400', 6.500)),
    '10fm': ('#ff7857', '#4b0c20', '#ffb53d', s('M20.500 34V66', 9.500) + ring(43.500, 50, 13, 9) + s('M65 34A24 24 0 0 1 65 66M76 24A38 38 0 0 1 76 76', 7)),
    '10-app': ('#bd74ff', '#1d1454', '#3f90ff', s('M27 28V72', 10.500) + ring(59, 50, 20, 9.500) + f('M54.500 43.200c0-1.500 1.600-2.400 2.900-1.600l10 6.500c1.200.8 1.200 2.500 0 3.300l-10 6.500c-1.300.8-2.900-.1-2.900-1.600z')),
    'lithuaniatv': ('#ffcc3d', '#0a3d2b', '#dd3a45', '<rect x="21" y="25" width="58" height="42" rx="10" fill="none" stroke="#fff" stroke-width="8.500"/>' + s('M39 79H61', 8) + f('M44.500 39.500c0-1.900 2-3 3.600-2l10.600 6.700c1.500.9 1.500 3.100 0 4L48.100 55c-1.600 1-3.600-.1-3.600-2z')),
    'wave': ('#3fd8ff', '#0f1c58', '#8460ff', s('M20 40C26 72 38 72 42 52S52 32 58 52 74 72 80 34', 10.500)),
    'depeche-mode-radio': ('#a9afba', '#0c0c11', '#a32434', cut(c(50, 50, 31), '<g fill="none" stroke="#000" stroke-width="2.600"><path d="M50 26A24 24 0 0 1 74 50M50 74A24 24 0 0 1 26 50M50 32.500A17.500 17.500 0 0 1 67.500 50M50 67.500A17.500 17.500 0 0 1 32.500 50"/></g>' + c(50, 50, 9.500, '#000')) + c(50, 50, 4)),
    'kibimas': ('#55d9ff', '#072c56', '#1fd1ab', cut(f('M19 47C28 32 48 28 62 42L79 30C76 41 76 53 79 64L62 52C48 66 28 62 19 47z', 'stroke="#fff" stroke-width="3" stroke-linejoin="round"'), c(34, 44, 3.800, '#000') + k('M46 38Q51 47 46 56', 4)) + s('M28 75q7.300-7 14.700 0t14.700 0 14.700 0', 6.500)),
    'mynk': ('#8bee5b', '#0b3c27', '#16bfb0', ring(28.500, 61, 13.500, 7) + ring(71.500, 61, 13.500, 7) + s('M28.500 61L40 41H62L71.500 61M40 41L50 61 62 41M50 61H28.500', 6) + s('M35 33H44M40 41L38.500 34M62 41L59.500 31H67', 6)),
    'pulsas': ('#ff7693', '#4b0a2a', '#ffa155', '<rect x="29" y="18" width="42" height="64" rx="11" fill="none" stroke="#fff" stroke-width="8.500"/>' + s('M39.500 51H44L48.500 41 54 60 57 51H60.500', 5.500)),
    'servisas': ('#6be8d6', '#113240', '#ffad42', cut(c(63, 37, 19) + '<path d="M57 43L29 71" stroke="#fff" stroke-width="16" stroke-linecap="round"/>', '<path d="M63 37L90 10" stroke="#000" stroke-width="14.500" stroke-linecap="butt"/>' + c(29, 71, 3.600, '#000'))),
    'pakas': ('#d894ff', '#3a0f60', '#ff68a8', cut('<rect x="21" y="22" width="58" height="19" rx="6" fill="#fff"/><path d="M26 46H74V72a7 7 0 0 1-7 7H33a7 7 0 0 1-7-7z" fill="#fff"/>', k('M50 20V54', 5.500, 'butt').replace('/>', ' stroke-dasharray="4.200 3.600"/>') + '<rect x="44" y="54" width="12" height="15" rx="4" fill="#000"/>') + '<rect x="48" y="60" width="4" height="5.500" rx="1.500" fill="#fff"/>'),
    'nova-setup': ('#ff7db0', '#421043', '#7f70ff', f(star(50, 27, 13)) + s('M50 44V61M39 52L50 63 61 52', 9) + s('M23 62V70a8 8 0 0 0 8 8H69a8 8 0 0 0 8-8V62', 9)),
    'intelligent-stories': ('#ff6a5c', '#3c0917', '#ffa444', s('M50 78C42 71 32 69 21 70V27C32 26 42 28 50 35 58 28 68 26 79 27V70C68 69 58 71 50 78z', 7.500) + f('M43 44c0-2 2.200-3.200 3.900-2.200l12 7.400c1.600 1 1.600 3.300 0 4.300l-12 7.400c-1.700 1-3.900-.2-3.900-2.200z')),
    'swan-lagoon': ('#9fe0ee', '#15304c', '#f5a9bf', f'<g transform="translate({50 - 60 * .5 * G["w"] / 700:.2f} 80) scale({60 / 700:.5f} {-60 / 700:.5f})"><path d="{G["d"]}" fill="#fff"/></g>'),
    'party-quiz': ('#ff7d92', '#560a2e', '#ffb52e', s('M37 38a13.500 13.500 0 1 1 19 12.500c-4.500 2.500-6 4.500-6 9', 9.500) + c(50, 74, 6) + s('M22 26L17 20M78 26L83 20M18 50H11M82 50H89', 6)),
    'code-quest': ('#ff9a5c', '#4a1433', '#46d9b4', s('M33 33L17 50 33 67M67 33L83 50 67 67', 9) + s('M46 72V30', 6.500) + f('M46 29q9-5 17 1v17q-8-6-17-1z')),
    'tiny-tycoon': ('#7fe6df', '#0d3a48', '#ffd24a', f('M22 26H78L84 46a8.500 8.500 0 0 1-17 0 8.500 8.500 0 0 1-17 0 8.500 8.500 0 0 1-17 0 8.500 8.500 0 0 1-17 0z') + s('M26 60V77H74V60M43 77V65H57V77', 7)),
    'beat-maker': ('#7f9bff', '#141a66', '#ff5a3f', ''.join(f'<rect x="{21 + i * 21}" y="{21 + j * 21}" width="16" height="16" rx="5" fill="#fff" opacity="{1 if (i, j) in ((0, 0), (2, 0), (1, 1), (0, 2), (2, 2)) else .38}"/>' for i in range(3) for j in range(3))),
    'hello-russian': ('#ffcf4a', '#7a0f2c', '#19a79d', s('M50 17c13 0 19 9 19 19 0 6-2 9-2 12 0 5 9 11 9 21 0 11-11 15-26 15s-26-4-26-15c0-10 9-16 9-21 0-3-2-6-2-12 0-10 6-19 19-19z', 7) + c(50, 36, 8.500) + s('M40 73L50 54 60 73M44 67H56', 5.500)),
    'startup-lab': ('#ffa05c', '#271a4a', '#ff5b2e', s('M39 16H61M44 18V40L22 76Q19 84 28 84H72Q81 84 78 76L56 40V18', 7) + f('M37 60H63L73 77H27z')),
    'new-year-show': ('#ffd86b', '#141a55', '#ff6f7d', f('M50 12Q63 24 63 44V62H37V44Q37 24 50 12z') + s('M37 50L26 66H37M63 50L74 66H63', 6) + s('M50 71V86M42 71V78M58 71V78', 6) + s('M18 22V32M13 27H23M82 26V36M77 31H87', 5)),
    'couch-kart': ('#ff6d5f', '#4a0b1c', '#ffc61a', ring(50, 50, 29, 9) + c(50, 50, 9) + s('M50 50L24 43M50 50L76 43M50 50V76', 8)),
    'draw-and-guess': ('#62e6c5', '#0d3b46', '#ffd34d', f('M66 16L84 34 42 76 18 82 24 58z') + '<path d="M57 25L75 43M24 58L42 76" stroke="#0d3b46" stroke-width="5"/>' + s('M56 82H82', 7)),
    'family-chat': ('#ff9a7d', '#0c3d43', '#48d5b0', f('M22 22H78a9 9 0 0 1 9 9V60a9 9 0 0 1-9 9H49L31 84V69H22a9 9 0 0 1-9-9V31a9 9 0 0 1 9-9z') + '<path d="M50 60C32 48 36 34 44 34q5 0 6 5 1-5 6-5c8 0 12 14-6 26z" fill="#0c3d43"/>'),
    'store': ('#ffd36e', '#0f3157', '#37bdeb', f('M46 17V60H22C24 41 33 25 46 17zM54 27C65 34 72 46 74 60H54z', 'stroke="#fff" stroke-width="3" stroke-linejoin="round"') + f('M18 68H82C79 78 71 83 61 83H39C29 83 21 78 18 68z', 'stroke="#fff" stroke-width="2" stroke-linejoin="round"')),
}


def svg(i):
    a, b, d, mark = ICONS[i]
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
            f'<stop stop-color="{a}"/><stop offset=".56" stop-color="{b}"/><stop offset="1" stop-color="{d}"/></linearGradient></defs>'
            f'<rect width="100" height="100" rx="22.500" fill="url(#g)"/>{mark}</svg>\n')


if __name__ == '__main__':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', args=['--no-sandbox'])
        page = b.new_page(viewport={'width': 320, 'height': 320})
        for i in ICONS:
            t = svg(i)
            (out / 'svg' / f'{i}.svg').write_text(t, encoding='utf-8')
            page.set_content(f'<style>body{{margin:0}}svg{{display:block;width:320px;height:320px}}</style>{t}')
            page.screenshot(path=str(out / f'{i}.png'), omit_background=True)
        b.close()
    print(len(ICONS), 'logos written')

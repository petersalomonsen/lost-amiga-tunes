#!/usr/bin/env python3
"""Album cover: ProTracker pattern data in phosphor green, neon title on top.

    python tools/cover.py [out.png]      (needs Pillow)

The pattern is read from tracks/<track>/song.js, so the cover shows the real
module data. Fonts (SIL Open Font License, in tools/fonts/): VT323, Monoton.
"""
import os, re, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, 'tools', 'fonts')
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'artwork', 'cover.png')

SIZE = 3000
TRACK, PATTERN, FIRST_ROW, ROWS = 'gw-hiscore', 5, 0, 32
TITLE = ['THE LOST', 'AMIGA TUNES']
SUBTITLE = 'TUNES FROM A GAME THAT WAS NEVER RELEASED'
ARTIST = 'PETER SALOMONSEN'

GREEN = (70, 255, 90)
GREEN_DIM = (30, 120, 40)
PINK = (255, 40, 200)
CYAN = (40, 230, 255)

def pattern_rows():
    src = open(os.path.join(ROOT, 'tracks', TRACK, 'song.js'), encoding='utf-8').read()
    text = re.search(r'patterns\[%d\] = `\n(.*?)`' % PATTERN, src, re.S).group(1)
    rows = [l.split(' | ') for l in text.strip().split('\n')]
    return rows[FIRST_ROW:FIRST_ROW + ROWS]

def glow(layer, radii, strength=1.0):
    """Sum of blurred copies of a light layer on black: the halo around neon and phosphor."""
    out = Image.new('RGB', layer.size)
    for r, k in radii:
        b = layer.filter(ImageFilter.GaussianBlur(r))
        if k != 1.0:
            b = Image.eval(b, lambda v, k=k: min(255, int(v * k * strength)))
        out = ImageChops.add(out, b)
    return out

def text_layer(size, lines, font, fill, xy_fn):
    layer = Image.new('RGB', size)
    d = ImageDraw.Draw(layer)
    for i, line in enumerate(lines):
        d.text(xy_fn(i, line, d), line, font=font, fill=fill)
    return layer

# ---- pattern data
rows = pattern_rows()
mono = ImageFont.truetype(os.path.join(FONTS, 'VT323-Regular.ttf'), 132)
line_h = SIZE / ROWS
probe = ImageDraw.Draw(Image.new('RGB', (10, 10)))
sample_line = '00  ' + '  '.join(c.strip() for c in rows[0])
width = probe.textlength(sample_line, font=mono)
x0 = (SIZE - width) / 2

pat = Image.new('RGB', (SIZE, SIZE))
d = ImageDraw.Draw(pat)
for i, cells in enumerate(rows):
    y = i * line_h + (line_h - 132) / 2 - 8
    num = f'{FIRST_ROW + i:02d}'
    d.text((x0, y), num, font=mono, fill=GREEN_DIM)
    x = x0 + probe.textlength(num + '  ', font=mono)
    for c in cells:
        cell = c.strip()
        note, smp, fx = cell.split()
        # empty fields are dimmer, like a tracker's blank cells
        for part, w in ((note, '---'), (smp, '00'), (fx, '000')):
            d.text((x, y), part, font=mono, fill=GREEN_DIM if part == w else GREEN)
            x += probe.textlength(part + ' ', font=mono)
        d.text((x - probe.textlength(' ', font=mono) * 0.25, y), '|', font=mono, fill=(20, 70, 25))   # channel separator
        x += probe.textlength(' ', font=mono)

base = ImageChops.add(pat, glow(pat, [(6, 0.6), (18, 0.35)]))

# ---- darken a band behind the title, softly
band = Image.new('L', (SIZE, SIZE), 0)
bd = ImageDraw.Draw(band)
bd.rectangle([0, 780, SIZE, 2000], fill=235)
band = band.filter(ImageFilter.GaussianBlur(160))
base = Image.composite(Image.new('RGB', (SIZE, SIZE)), base, band)

# ---- neon title
title_font = ImageFont.truetype(os.path.join(FONTS, 'Monoton-Regular.ttf'), 330)
def centered(top, step, font):
    return lambda i, line, dr: ((SIZE - dr.textlength(line, font=font)) / 2, top + i * step)
title = Image.new('RGB', (SIZE, SIZE))
td = ImageDraw.Draw(title)
GAP = 110   # Monoton's own space is very narrow
for i, (line, color) in enumerate(zip(TITLE, (PINK, CYAN))):
    words = line.split()
    total = sum(td.textlength(w, font=title_font) for w in words) + GAP * (len(words) - 1)
    x = (SIZE - total) / 2
    for w in words:
        td.text((x, 880 + i * 420), w, font=title_font, fill=color)
        x += td.textlength(w, font=title_font) + GAP
core = Image.eval(title, lambda v: min(255, v + 60))   # the hot centre of the tube is nearly white
neon = ImageChops.add(glow(title, [(10, 1.0), (30, 0.9), (80, 0.7)]), core)

# ---- subtitle and artist
sub_font = ImageFont.truetype(os.path.join(FONTS, 'VT323-Regular.ttf'), 118)
sub = text_layer((SIZE, SIZE), [SUBTITLE], sub_font, (235, 255, 235), centered(1790, 0, sub_font))
art_font = ImageFont.truetype(os.path.join(FONTS, 'VT323-Regular.ttf'), 150)
art = text_layer((SIZE, SIZE), [ARTIST], art_font, CYAN, centered(2700, 0, art_font))
# a dark plate behind the artist name so it reads over the pattern
plate = Image.new('L', (SIZE, SIZE), 0)
ImageDraw.Draw(plate).rectangle([0, 2660, SIZE, 2900], fill=200)
plate = plate.filter(ImageFilter.GaussianBlur(60))
base = Image.composite(Image.new('RGB', (SIZE, SIZE)), base, plate)

img = ImageChops.add(base, neon)
img = ImageChops.add(img, ImageChops.add(sub, glow(sub, [(8, 0.5)])))
img = ImageChops.add(img, ImageChops.add(art, glow(art, [(10, 0.8), (30, 0.5)])))

# ---- CRT: faint scanlines and a vignette
scan = Image.new('L', (SIZE, SIZE), 255)
sd = ImageDraw.Draw(scan)
for y in range(0, SIZE, 6):
    sd.rectangle([0, y, SIZE, y + 1], fill=200)
img = Image.composite(img, Image.new('RGB', (SIZE, SIZE)), scan)
vig = Image.radial_gradient('L').resize((SIZE, SIZE))
vig = Image.eval(vig, lambda v: max(0, 255 - int(v * 0.75)))
img = Image.composite(img, Image.new('RGB', (SIZE, SIZE)), vig)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
img.save(OUT)
img.resize((600, 600), Image.LANCZOS).save(OUT.replace('.png', '-preview.png'))
print(f'wrote {OUT} ({SIZE}x{SIZE}) and a 600x600 preview')

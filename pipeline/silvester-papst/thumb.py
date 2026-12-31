import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('WARUM HEISST ES', 120, 104, '#ffffff')
line('SILVESTER?', 250, 170, '#ffe14d')
line('Die Geschichte dahinter', 1640, 66, '#ffffff')
line('ist GEFÄLSCHT!', 1730, 92, '#ff5a4a')
im.save(sys.argv[2], quality=92)

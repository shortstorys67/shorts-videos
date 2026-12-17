import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('EIN KRIEG', 170, 140, '#ffffff')
line('RETTETE EINSTEIN', 330, 110, '#ffe14d')
line('Die Sonnenfinsternis von 1919', 500, 56, '#ffffff')
line('Die wahre Geschichte', 1760, 52, '#ffffff')
im.save(sys.argv[2], quality=92)

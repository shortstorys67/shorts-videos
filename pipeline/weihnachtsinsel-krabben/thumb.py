import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('100 MILLIONEN', 170, 118, '#ffe14d')
line('KRABBEN', 310, 150, '#ff6a4a')
line('LEGEN EINE', 490, 104, '#ffffff')
line('INSEL LAHM!', 620, 120, '#ffffff')
line('Weihnachtsinsel · Die wahre Geschichte', 1730, 50, '#ffffff')
im.save(sys.argv[2], quality=92)

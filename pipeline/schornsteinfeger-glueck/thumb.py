import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('WARUM BRINGT DER', 110, 104, '#ffffff')
line('SCHORNSTEINFEGER', 240, 120, '#ffe14d')
line('GLÜCK?', 380, 150, '#ffe14d')
line('Die wahre Geschichte – und ein Klee, der keiner ist', 1700, 46, '#ffffff')
im.save(sys.argv[2], quality=92)

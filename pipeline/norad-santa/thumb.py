import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('KIND RUFT DEN', 170, 104, '#ffffff')
line('WEIHNACHTSMANN AN', 300, 100, '#ffffff')
line('…UND LANDET', 440, 104, '#ffe14d')
line('BEIM MILITÄR!', 570, 116, '#ffe14d')
line('Colorado 1955 · Wie der Santa-Tracker entstand', 1730, 52, '#ffffff')
im.save(sys.argv[2], quality=92)

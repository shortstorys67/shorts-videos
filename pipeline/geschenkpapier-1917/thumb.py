import sys
from PIL import Image, ImageDraw, ImageFont
im = Image.open(sys.argv[1]).convert('RGB'); d = ImageDraw.Draw(im)
F = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def line(txt, y, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    while w > 1000: size -= 4; f = ImageFont.truetype(F, size); w = d.textlength(txt, font=f)
    d.text(((1080 - w) / 2, y), txt, font=f, fill=fill, stroke_width=max(8, size // 10), stroke_fill='#120c18')
line('GESCHENKPAPIER', 170, 112, '#ffffff')
line('GIBT ES NUR,', 310, 104, '#ffffff')
line('WEIL DAS PAPIER', 450, 100, '#ffe14d')
line('AUSGING!', 580, 128, '#ffe14d')
line('Kansas City 1917 · Die wahre Geschichte', 1730, 52, '#ffffff')
im.save(sys.argv[2], quality=92)

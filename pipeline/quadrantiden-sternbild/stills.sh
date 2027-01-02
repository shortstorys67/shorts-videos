python3 -c "import json;print('window.TL='+json.dumps(json.load(open('timeline.json')),ensure_ascii=False)+';')" > tl.js
D=$(python3 -c "import json;print(json.load(open('timeline.json'))['dur'])")
F=$(python3 -c "print(','.join(str(int(t*30)) for t in [x*2+${OFF:-1} for x in range(int(($D-1)/2))]))")
node render.mjs stills $F stills && python3 - <<'P'
from PIL import Image; import glob
fs=sorted(glob.glob('stills/*.jpg')); w,h=270,480; cols=9; rows=(len(fs)+cols-1)//cols
im=Image.new('RGB',(cols*w,rows*h))
for i,f in enumerate(fs): im.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h))
im.save('contact.jpg',quality=85); print(len(fs))
P

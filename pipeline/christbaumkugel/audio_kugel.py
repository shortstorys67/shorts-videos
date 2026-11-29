import numpy as np, json, wave
SR = 48000
rng = np.random.default_rng(7)
tl = json.load(open('timeline.json'))
DUR = tl['dur']; N = int(SR * DUR)
def wt(word, after=0):
    for w in tl['words']:
        if w['s'] >= after - .01 and w['w'].strip('.,:?!… ') == word: return w['s']
    raise KeyError(word)
def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a=.005, r=.1):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    nr = min(n, int(r * SR)); e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e
def lp(x, a):  # one-pole lowpass, a in (0,1)
    y = np.empty_like(x); s = 0.
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, fc):  # fast FFT lowpass
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= (f / fc) ** 4 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def bpf(x, lo, hi): return hpf(lpf(x, hi), lo)
def put(buf, sig, t, g=1.0):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig))
    if i < len(buf): buf[i:j] += sig[:j - i] * g

# ---------------- instruments ----------------
from functools import lru_cache
@lru_cache(maxsize=None)
def _pl(freq, d, bright, seed):
    r = np.random.default_rng(seed); n = int(SR * d); p = max(2, int(SR / freq)); buf = r.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.992 + .006 * bright)
    return out * env(n, .002, .08)
def pluck(freq, d=.5, bright=.5):
    return _pl(round(freq, 2), round(d, 3), bright, int(rng.integers(0, 3)))
def _old_pluck(freq, d=.5, bright=.5):
    n = int(SR * d); p = max(2, int(SR / freq)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.992 + .006 * bright)
    return out * env(n, .002, .08)
def mando(freq, d):  # tremolo mandolin
    sig = np.zeros(int(SR * d)); step = .075
    for k in range(int(d / step)):
        s = pluck(freq, min(.35, d - k * step + .05), .9) * (.75 if k % 2 else 1)
        put(sig, s, k * step)
    return sig
def bass(freq, d=.35):
    t = t_(d); s = np.sin(2 * np.pi * freq * t) + .35 * np.sin(4 * np.pi * freq * t)
    return s * np.exp(-t * 7) * env(len(t), .004, .05)
def tamb(d=.12):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 5000, 12000) * np.exp(-t * 40)
def snare(d=.18):
    t = t_(d); return (bpf(rng.normal(0, 1, len(t)), 1500, 8000) * .8 + np.sin(2 * np.pi * 190 * t) * .6) * np.exp(-t * 22)
def kick(d=.3):
    t = t_(d); f = 110 * np.exp(-t * 18) + 45; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def tuba(freq, d=.3):
    t = t_(d); s = sum(np.sin(2 * np.pi * freq * k * t) / k ** 1.3 for k in range(1, 7)); return lpf(s, 900) * env(len(t), .03, .12) * .7


from functools import lru_cache
@lru_cache(maxsize=None)
def _pl(freq, d, bright, seed):
    r = np.random.default_rng(seed); n = int(SR * d); p = max(2, int(SR / freq)); buf = r.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.992 + .006 * bright)
    return out * env(n, .002, .08)
def pluck(freq, d=.5, bright=.5):
    return _pl(round(freq, 2), round(d, 3), bright, int(rng.integers(0, 3)))
def _old_pluck(freq, d=.5, bright=.5):
    n = int(SR * d); p = max(2, int(SR / freq)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.992 + .006 * bright)
    return out * env(n, .002, .08)
def tamb(d=.12):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 5000, 12000) * np.exp(-t * 40)
def snare(d=.18):
    t = t_(d); return (bpf(rng.normal(0, 1, len(t)), 1500, 8000) * .8 + np.sin(2 * np.pi * 190 * t) * .6) * np.exp(-t * 22)
def kick(d=.3):
    t = t_(d); f = 110 * np.exp(-t * 18) + 45; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def tuba(freq, d=.3):
    t = t_(d); s = sum(np.sin(2 * np.pi * freq * k * t) / k ** 1.3 for k in range(1, 7)); return lpf(s, 900) * env(len(t), .03, .12) * .7

fx = np.zeros(N)
def whoosh(d=.45, lo=300, hi=3000):
    t = t_(d); n = rng.normal(0, 1, len(t)); s = bpf(n, lo, hi); return s * np.sin(np.pi * t / d) ** 2
def thud(d=.5):
    t = t_(d); return (np.sin(2 * np.pi * (70 * np.exp(-t * 6) + 40) * t) + lpf(rng.normal(0, 1, len(t)), 500) * .6) * np.exp(-t * 8)
def creak(d=1.0, f0=110):
    t = t_(d); f = f0 * (1 + .25 * np.sin(2 * np.pi * 1.3 * t)) + 20 * rng.normal(0, 1, len(t)).cumsum() / SR
    ph = 2 * np.pi * np.cumsum(f) / SR; pulse = (np.sin(ph) > .85).astype(float)
    return bpf(pulse - pulse.mean(), 150, 3000) * env(len(t), .05, .3) * 1.5
def pop():
    t = t_(.12); return np.sin(2 * np.pi * (300 + 900 * t / .12) * t) * np.exp(-t * 30)
def boing(d=.6, f0=180):
    t = t_(d); f = f0 * (1 + .45 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
def squelch():
    t = t_(.35); f = 120 + 300 * np.exp(-t * 15); return lpf(np.sin(2 * np.pi * np.cumsum(f) / SR) + rng.normal(0, .4, len(t)), 1200) * np.exp(-t * 10)
def glug():
    t = t_(.22); f = 140 + 220 * (t / .22); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .22) ** 2
def clank():
    t = t_(.5); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in [(820, 9), (1310, 12), (2170, 16)]) / 2
def ding():
    t = t_(1.2); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in [(1320, 3), (2640, 5), (3960, 8)]) / 2
def rumble(d, f=45):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 140) * 3 * env(len(t), .3, .4) + np.sin(2 * np.pi * f * t) * .2 * env(len(t), .3, .4)
def drill(d):
    t = t_(d); s = np.sign(np.sin(2 * np.pi * (95 + 6 * np.sin(2 * np.pi * 3 * t)) * t)) * .5 + bpf(rng.normal(0, 1, len(t)), 800, 4000) * .3
    return lpf(s, 2500) * env(len(t), .15, .3)
def scrape():
    t = t_(.3); return bpf(rng.normal(0, 1, len(t)), 1200, 5000) * np.sin(np.pi * t / .3) ** 2
def step():
    t = t_(.09); return lpf(rng.normal(0, 1, len(t)), 900) * np.exp(-t * 45)
def shutter():
    t = t_(.08); return bpf(rng.normal(0, 1, len(t)), 2000, 9000) * np.exp(-t * 60)
def squeak():
    t = t_(.4); f = 900 + 500 * np.sin(np.pi * t / .4); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .4) * .5
def wind(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * .3 * t)) * env(len(t), .5, .8)

def riser(d=1.1):
    t = t_(d); f = 200 * 2 ** (t / d * 2.5); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bpf(rng.normal(0, 1, len(t)), 1500, 7000) * .6
    return s * (t / d) ** 2.2
def boom(d=1.6):
    t = t_(d); f = 55 * np.exp(-t * 1.5) + 28; return (np.sin(2 * np.pi * np.cumsum(f) / SR) + lpf(rng.normal(0, 1, len(t)), 200) * .8) * np.exp(-t * 2.6)
def heart():
    t = t_(.5); b = lambda o: np.sin(2 * np.pi * 50 * (t - o)) * np.exp(-np.maximum(t - o, 0) * 18) * (t >= o)
    return lpf(b(0) + .7 * b(.18), 300)
def drone(d, f=55):
    t = t_(d); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.5 * t + 1) + .3 * np.sin(2 * np.pi * f * 2.01 * t)) * env(len(t), .6, .8) * (.8 + .2 * np.sin(2 * np.pi * .7 * t))

beats = {b['scene']: b for b in tl['beats'][::-1]}
B = lambda n: beats[n]
def wts(word, a, b):
    return [w['s'] for w in tl['words'] if a <= w['s'] < b and w['w'].strip('.,:?!… ') == word]
# ---------------- music: "Morgen kommt der Weihnachtsmann" (Melodie 18. Jh., gemeinfrei) as glass music box ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
n = lambda s: C4 + {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]] + 12 * (int(s[1]) - 4)
P1 = [('C4',1),('C4',1),('G4',1),('G4',1),('A4',1),('A4',1),('G4',2)]
P2 = [('F4',1),('F4',1),('E4',1),('E4',1),('D4',1),('D4',1),('C4',2)]
P3 = [('G4',1),('G4',1),('F4',1),('F4',1),('E4',1),('E4',1),('D4',2)]
MEL = P1 + P2 + P3 + P3 + P1 + P2
CH = ['C','F','C','G','C','F','C','G','C','G','C','G','C','F','C','G','C','F','G','C','C','F','G','C']  # per 2 beats
CHN = {'C':[0,4,7],'F':[5,9,12],'G':[7,11,14]}
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1600) * env(len(t), .35, .6)
def bell(f, d=2.0):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 2.5), (2.76, 4), (5.4, 7)]) * env(len(t), .002, .3) / 2
Q = .42
tox0, tox1 = wt('giftig') - .3, wt('Später') + .2
def gain(t):
    if tox0 <= t < tox1: return .2
    if t < B('setting')['s']: return .55
    return 1.0
t = 0.3; END = DUR - 2.6; loop = 0
while t < END:
    pos = 0
    for k, (note, d) in enumerate(MEL):
        tt = t + pos * Q
        if tt > END: break
        f = nf(n(note) + 24)
        put(mus, musicbox(f, d * Q + .5), tt, .45 * gain(tt))
        if loop % 2 == 1: put(mus, glassbell(f * 2, .9), tt, .1 * gain(tt))
        pos += d
    for ci, ch in enumerate(CH):
        tt = t + ci * 2 * Q
        if tt > END: break
        for c in CHN[ch]: put(mus, pad(nf(C4 + c - 12), 2 * Q + .4), tt, .12 * gain(tt))
        put(mus, pad(nf(C4 + CHN[ch][0] - 24), 2 * Q + .4), tt, .18 * gain(tt))
        if loop >= 1: put(mus, tamb(), tt + Q, .05 * gain(tt))
    t += pos * Q; loop += 1
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 24), 2.5), DUR - 2.4, .35)
put(mus, glassbell(nf(C4 + 36), 2.4), DUR - 2.4, .35)
# ---------------- sfx ----------------
fx = np.zeros(N)
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def jingle(t0, n=14, span=1.2):
    for i in range(n): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, span), .25)
def blowhiss(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 400 + 0*t[0], 2500) * np.sin(np.pi * t / d) ** 1.5
def scratch(d=.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 7000) * (.5 + .5 * np.sin(2 * np.pi * 9 * t)) * env(len(t), .02, .1)
def crash():
    t = t_(1.0); return (lpf(rng.normal(0, 1, len(t)), 1800) * np.exp(-t * 5) + np.sin(2*np.pi*(80*np.exp(-t*4)+40)*t) * np.exp(-t*6)) * .9
def sadhorn():
    out = np.zeros(int(SR * 1.6))
    for i, f in enumerate([233, 220, 208, 196]):
        put(out, tuba(f, .45 if i < 3 else .9), i * .32, 1)
    return out
put(fx, wind(DUR), 0, .07)
put(fx, clink(1800), wt('Apfel') + .1, .3)
put(fx, riser(1.0), wt('Glas') - 1.0, .3); put(fx, glassbell(nf(C4 + 31), 1.5), wt('Glas'), .55)
for i in range(6): put(fx, clink(2000 + i * 250), wt('Glas') + .05 + i * .06, .2)
put(fx, boom(1.3), wt('Armut'), .55); put(fx, snare(), wt('Armut'), .4)
put(fx, whoosh(.6), B('setting')['s'] - .3, .4)
for i in range(9): put(fx, step() * .8, wt('Dorf') - .4 + i * .36, .3)
put(fx, pop(), wt('1597'), .4); put(fx, ding() * .6, wt('1597') + .05, .25)
for i in range(16): put(fx, pop(), B('problem')['s'] + i * .12, .12)
put(fx, whoosh(.4), wt('Doch') - .1, .3); put(fx, boing(.45, 180), wt('teuer'), .45); put(fx, snare(), wt('teuer'), .35)
put(fx, sadhorn(), wt('bitterarm') - .1, .45)
for k, w0 in enumerate([wt('leisten'), wt('leisten') + .25, wt('leisten') + .5]): put(fx, boing(.35, 260 + k * 50), w0, .25)
put(fx, ding(), wt('Idee'), .55)
put(fx, tick(), wt('puste') - .3, .3)
put(fx, blowhiss(1.3), wt('bläst') - .1, .35); put(fx, glassbell(nf(C4 + 28), 1.0), wt('bläst') + 1.0, .3)
put(fx, clink(2400), wt('Nüsse', B('blow')['s']) - .1, .35); put(fx, clink(2900), wt('Nüsse', B('blow')['s']) + .4, .35)
for i in range(16): put(fx, clink(2000 + (i % 5) * 300), wt('Federleicht') + i * .08, .18)
put(fx, ding() * .6, wt('glänzend'), .3); put(fx, ding() * .5, wt('glänzend') + .2, .25)
put(fx, pop(), wt('umsonst') - .1, .35)
put(fx, scrape(), wt('Sand') - .2, .4); put(fx, scrape(), wt('Sand') + .2, .3)
put(fx, boing(.5, 300), wt('Weißt'), .3)
put(fx, pop(), wt('Obst', B('why')['s']) - .2, .35); put(fx, clank(), wt('Luxus'), .45); put(fx, ding(), wt('Luxus') + .05, .3)
for i in range(4): put(fx, whoosh(.3, 500, 3000), wt('Aber') - .3 + i * .12, .2)
for i in range(4): put(fx, blowhiss(.8), wt('Aber') + .3 + i * .2, .12)
jingle(wt('Geschäft') - .1, 18, 1.5); put(fx, boom(.8), wt('Geschäft'), .35)
put(fx, whoosh(.5), B('order')['s'] - .2, .3); put(fx, thud(.4), wt('1848'), .5)
put(fx, scratch(.6), wt('1848') - .1, .3); put(fx, scratch(.9), wt('1848') + .6, .25); put(fx, scratch(1.2), wt('Dutzend') - .3, .3)
for i in range(72): put(fx, clink(2200 + (i % 7) * 180) * .5, wt('sechs') + i * .018, .12)
put(fx, glassbell(nf(C4 + 24), 1.2), wt('glänzen'), .2)
put(fx, glug(), wt('Blei') - .3, .5); put(fx, glug(), wt('Blei') - .05, .45); put(fx, glug(), wt('Blei') + .2, .4)
put(fx, heart(), wt('giftig') - .2, .6); put(fx, heart(), wt('giftig') + .35, .6); put(fx, rumble(1.0), wt('giftig') - .2, .35); put(fx, boom(1.0), wt('giftig'), .4)
put(fx, riser(.8), wt('Silbernitrat') - .8, .25)
for i, c in enumerate([0, 4, 7, 12, 16]): put(fx, glassbell(nf(C4 + 24 + c), 1.4), wt('Silbernitrat') + i * .07, .22)
for i in range(8): put(fx, step() * .8, B('woolworth')['s'] + i * .2, .3)
put(fx, pop(), wt('1880'), .35); put(fx, ding(), wt('Kugeln', B('woolworth')['s']) - .2, .4)
put(fx, whoosh(.7), wt('Er', B('woolworth')['s']) - .2, .35)
for i in range(4): put(fx, thud(.3), wt('Er', B('woolworth')['s']) + i * .25 + .3, .3)
put(fx, drone(1.4, 98), wt('Amerika') - .1, .25)
jingle(wt('Vermögen') - .35, 30, 2.0); put(fx, boom(.8), wt('Vermögen'), .3)
put(fx, whoosh(.6), wt('Heute') - .2, .3)
for i in range(8): put(fx, glassbell(nf(C4 + 24 + [0, 4, 7, 12][i % 4]), 1.2), wt('Heute') + i * .3, .12)
put(fx, boing(.5, 250), wt('Ironische'), .3)
put(fx, creak(.7, 140), wt('mehr', B('payoff')['s']) - .1, .45); put(fx, thud(.5), wt('mehr', B('payoff')['s']) + .3, .55)
put(fx, pop(), wt('kostet') - .1, .3); put(fx, pop(), wt('Kilo'), .3)
put(fx, whoosh(.5), wt('Notlösung') - .35, .3)
put(fx, riser(.9), wt('Luxus', B('payoff')['s']) - .9, .3); put(fx, clank(), wt('Luxus', B('payoff')['s']), .5); put(fx, boom(1.2), wt('Luxus', B('payoff')['s']), .45)
put(fx, glassbell(nf(C4 + 31), 2.0), wt('Luxus', B('payoff')['s']) + .05, .45)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .75 * duck + fx * .4 * (1 - .3 * np.clip(envv / (envv.max() * .12), 0, 1))
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

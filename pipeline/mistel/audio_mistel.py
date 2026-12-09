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
bs = lambda n: beats[n]['s']
W = wt
# ---------------- music: eigene Winter-Walzer-Miniatur in D-Dur/h-Moll (Celesta, Zupf, Pizzicato, Glöckchen) – selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
def sleigh(d=.12):
    t = t_(d); return sum(np.sin(2*np.pi*f*t) for f in (3100, 4270, 5600)) * np.exp(-t*30) / 3
mus = np.zeros(N)
MEL = [[(14,2),(18,1)], [(16,2),(14,1)], [(11,2),(14,1)], [(9,3)], [(7,2),(11,1)], [(9,2),(14,1)], [(16,1),(14,1),(13,1)], [(14,3)],
       [(18,2),(21,1)], [(19,2),(18,1)], [(16,2),(13,1)], [(11,3)], [(11,2),(14,1)], [(16,2),(13,1)], [(14,1),(13,1),(9,1)], [(14,3)]]
ROOT = [2, 7, 11, 9, 7, 2, 9, 2, 2, 7, 4, 11, 7, 9, 9, 2]; MIN = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
U = .35
wP = W('Mistelpfeil'); wD = W('Drosseln', bs('glue')); wS = W('Schmarotzer')
dark = [(wS - .1, wS + 1.0), (wP - .4, wP + 1.6), (wD - .3, wD + 1.0)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .15
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(16):
        bt = t0 + bi * 3 * U
        if bt > END: break
        tt = bt; g = gain(bt)
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .3 * g); put(mus, pluck(nf(semi), d * U + .3, .6), tt, .13 * g)
            tt += d * U
        r = ROOT[bi]; third = 3 if MIN[bi] else 4
        put(mus, pizz(nf(r - 24)), bt, .55 * g)
        for k in (1, 2): put(mus, pluck(nf(r + third - 12), .2, .4), bt + k * U, .13 * g); put(mus, pluck(nf(r + 7 - 12), .2, .4), bt + k * U, .1 * g)
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .05 * g)
        for k in range(3): put(mus, sleigh(), bt + k * U, .05 * g)
    t0 += 48 * U
for c in (14, 18, 21, 26): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.3, .35)
put(mus, glassbell(nf(38), 2.4), DUR - 2.3, .3)
for a, b in dark: put(mus, drone(b - a, 41), a, .5)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def rustle():
    t = t_(.4); return bpf(rng.normal(0, 1, len(t)), 2000, 8000) * np.sin(np.pi * t / .4) ** 2 * (.5 + .5 * np.sin(2*np.pi*23*t))
def chirp(f0=3200):
    t = t_(.14); f = f0 + 1500 * np.sin(np.pi * t / .14); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * t / .14) ** 2
def tweet(t0, g=.25):
    for i in range(3): put(fx, chirp(2800 + rng.uniform(0, 900)), t0 + i * .17, g)
def flutter(d=.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * (.5 + .5 * np.sign(np.sin(2*np.pi*22*t))) * np.sin(np.pi * t / d)
def splat():
    t = t_(.25); return lpf(rng.normal(0, 1, len(t)), 1500) * np.exp(-t * 18) + np.sin(2*np.pi*(200*np.exp(-t*20)+60)*t) * np.exp(-t*15) * .6
def smooch():
    t = t_(.18); f = 900 + 1400 * t / .18; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * t / .18) ** 2 * .7 + bpf(rng.normal(0, 1, len(t)), 2000, 6000) * np.exp(-t * 40) * .3
def stretch(d=.8):
    t = t_(d); f = 160 + 90 * t / d + 15 * np.sin(2*np.pi*7*t); return lpf(np.sin(2*np.pi*np.cumsum(f)/SR) + rng.normal(0, .3, len(t)), 1000) * np.sin(np.pi * t / d)
def bubble():
    t = t_(.15); f = 300 + 700 * t / .15; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * t / .15)
def twang():
    t = t_(.5); f = 300 * np.exp(-t * 2); return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .3 * np.exp(-t * 6)
# hook
put(fx, smooch(), .8, .45); put(fx, smooch(), 1.6, .35); shimmer(W('Mistelzweig'), .18)
put(fx, whoosh(.5), W('Dabei') - .1, .25); put(fx, riser(.7), wS - .7, .25); put(fx, stamp(), wS, .45); put(fx, boing(.6, 150), wS + .2, .3)
put(fx, whoosh(.5), W('Gepflanzt') - .1, .25); put(fx, flutter(1.0), W('Gepflanzt'), .35); tweet(W('Gepflanzt') + .2, .2)
put(fx, splat(), W('Gepflanzt') + .7, .6); put(fx, stamp(), W('Vogelkot'), .45)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('Mistel', bs('why')), .4)
put(fx, whoosh(.5), W('Im', bs('why')) - .1, .25); put(fx, ding(), W('Mist'), .3); put(fx, splat(), W('Kot', bs('why')) - .1, .4); put(fx, stamp(), W('Kot', bs('why')), .35)
put(fx, whoosh(.5), W('Und', bs('why')) - .1, .25); tweet(W('Und', bs('why')) + .2, .2); put(fx, stamp(), W('Zufall'), .4)
# birds
put(fx, whoosh(.6), bs('birds') - .1, .3); tweet(W('Drosseln', bs('birds')), .25)
for i in range(6): put(fx, pop(), W('Beeren', bs('birds')) + i * .22, .2)
put(fx, whoosh(.5), W('Die', bs('birds')) - .1, .25); put(fx, stretch(.9), W('klebrigem') - .1, .45); put(fx, stamp(), W('klebrigem'), .35)
put(fx, whoosh(.5), W('Kurz') - .1, .25); put(fx, flutter(1.4), W('Kurz'), .35); put(fx, splat(), W('Kot', bs('birds')) + .45, .7); put(fx, stamp(), W('Kot', bs('birds')) + .5, .3)
put(fx, whoosh(.5), W('Oder') - .1, .25)
for i in range(5): put(fx, scrape(), W('Schnabel') - .2 + i * .3, .25)
put(fx, stamp(), W('Rinde', bs('birds')), .35)
# parasite
put(fx, whoosh(.6), bs('parasite') - .1, .3); put(fx, squelch(), W('klebt'), .35); put(fx, drill(1.4), W('bohrt'), .2); put(fx, ding(), W('zapft'), .3)
put(fx, whoosh(.5), W('Wasser') - .1, .25)
for i in range(10): put(fx, glug(), W('Wasser') + i * .22, .2)
put(fx, stamp(), W('Wirt'), .4)
put(fx, whoosh(.5), W('Bei') - .1, .25); put(fx, creak(1.2), W('Befall') - .1, .35); put(fx, stamp(), W('Befall'), .4); put(fx, boing(.6, 120), W('Apfelbäume'), .25)
# myth
put(fx, whoosh(.7, 200, 2500), bs('myth') - .1, .3); put(fx, glassbell(nf(26), 2.0), W('heilig') - .1, .35); shimmer(W('heilig'), .22)
put(fx, whoosh(.5, 150, 1500), W('Druiden') - .1, .25); put(fx, scrape(), W('Sicheln'), .4); put(fx, clink(1800), W('Sicheln') + .05, .3); put(fx, thud(.4), W('Sicheln') + .7, .3)
put(fx, whoosh(.5), W('In', bs('myth')) - .1, .25); put(fx, twang(), wP - .3, .45); put(fx, whoosh(.5, 800, 5000), wP - .25, .4)
put(fx, boom(1.4), wP + .3, .6); put(fx, stamp(), wP + .05, .35); put(fx, thud(), wP + .8, .45)
put(fx, whoosh(.6), W('In', wP) - .1, .25); put(fx, glassbell(nf(30), 1.8), W('Frigg'), .25); shimmer(W('Liebe', bs('myth')) - .2, .25); put(fx, stamp(), W('Liebe', bs('myth')) - .2, .3)
# kiss
put(fx, whoosh(.6), bs('kiss') - .1, .3); put(fx, scrape(), W('Kuss', bs('kiss')) + .2, .25); put(fx, scrape(), W('Kuss', bs('kiss')) + .6, .2); put(fx, stamp(), W('1784'), .45)
put(fx, whoosh(.5), W('Ein', W('1784')) - .1, .25); put(fx, rustle(), W('notiert'), .3); put(fx, ding(), W('1820'), .25); put(fx, stamp(), W('Regel'), .4)
put(fx, whoosh(.5), W('Für', bs('kiss')) - .1, .25)
for k in (W('Für', bs('kiss')) + .3, W('Beere', bs('kiss')), W('Beere', bs('kiss')) + .45): put(fx, smooch(), k - .15, .4); put(fx, pop(), k, .35)
put(fx, whoosh(.5), W('Sind') - .1, .25); put(fx, stamp(), W('Schluss'), .5); put(fx, boing(.7, 140), W('Schluss') + .2, .35)
# glue
put(fx, whoosh(.6), bs('glue') - .1, .3); tweet(W('Drossel', bs('glue')), .22)
put(fx, whoosh(.5), W('Aus', bs('glue')) - .1, .25)
for i in range(8): put(fx, bubble(), W('Aus', bs('glue')) + .3 + i * .28, .25)
put(fx, stamp(), W('Vogelleim'), .45)
put(fx, whoosh(.5), W('Damit') - .1, .25); put(fx, flutter(.9), W('Damit'), .35); put(fx, squelch(), W('Damit') + .9, .45)
put(fx, flutter(1.0), wD, .4); tweet(wD + .1, .3); put(fx, stamp(), wD, .45)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, rustle(), bs('payoff') + .2, .35); put(fx, stamp(), W('Sprichwort'), .35)
put(fx, whoosh(.6), W('Die', W('Sprichwort')) - .1, .25); put(fx, pop(), W('Die', W('Sprichwort')) + .1, .3); put(fx, pop(), W('Die', W('Sprichwort')) + .55, .3); put(fx, pop(), W('Die', W('Sprichwort')) + 1.0, .3)
put(fx, splat(), W('kackt'), .45); put(fx, stamp(), W('Unglück'), .4); put(fx, boing(.6, 160), W('Unglück') + .2, .3)
put(fx, whoosh(.6), W('Das', W('Unglück')) - .1, .25); put(fx, smooch(), W('Das', W('Unglück')) + .3, .4); put(fx, stamp(), W('Schmarotzer', W('Unglück')), .45)
wo = W('oben'); put(fx, whoosh(.5), W('Beim') - .1, .25); put(fx, riser(.7), wo - .5, .25); put(fx, whoosh(.4, 800, 4000), wo + .25, .3); put(fx, splat(), wo + .65, .9); put(fx, stamp(), wo, .35); put(fx, boing(.8, 130), wo + .8, .35)
tweet(wo + 1.2, .25)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .72 * duck + fx * .4 * (1 - .3 * np.clip(envv / (envv.max() * .12), 0, 1))
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

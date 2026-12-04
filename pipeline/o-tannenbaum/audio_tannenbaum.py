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
# ---------------- music: "O Tannenbaum" (Volksweise, gemeinfrei) als Spieluhr-Walzer, selbst arrangiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
def strings(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*(1+dt)*t + i) for i, dt in enumerate([-.004, 0, .005])) / 3; return lpf(s + .3*np.sin(4*np.pi*f*t), 1800) * env(len(t), .25, .4)
# melody in G major, 3/4, (semitone from C4, beats)
MEL = [(2, 1),
       (7, 1.5), (7, .5), (7, 1), (9, 1.5), (11, .5), (11, 1), (11, 1), (9, 1), (11, 1), (12, 2), (6, 1), (9, 1), (7, 2),
       (14, 1), (14, 1), (11, 1), (16, 1.5), (14, .5), (14, 1), (12, 2), (12, 1), (12, 1), (9, 1), (14, 1), (14, 1), (12, 1), (12, 1), (11, 2),
       (2, 1), (7, 1.5), (7, .5), (7, 1), (9, 1.5), (11, .5), (11, 1), (11, 1), (9, 1), (11, 1), (12, 2), (6, 1), (9, 1), (7, 3), (None, 2)]
CH = {7: [7, 11, 14], 2: [2, 6, 9], 0: [0, 4, 7]}
tTraur = W('trauriges'); tGeht = W('geht', W('scheint')); tKein = W('kein'); tTrenn = W('Trennungslied'); tScheint = W('scheint')
def minor(s): return {11: 10, 16: 15, 4: 3, 23: 22}.get(s, s)
def quiet(t):
    if tKein - .05 <= t < tKein + .9: return .15
    if tTrenn - .05 <= t < tTrenn + 1.0: return .1
    return 1.0
mus = np.zeros(N); BEAT = .43; END = DUR - 2.6; t0 = .1
def chord_for(semi): return 7 if semi in (7, 11, 14, 2) and semi != 2 else (2 if semi in (9, 6, 12) else 7)
while t0 < END:
    tt = t0
    for semi, d in MEL:
        if tt >= END: break
        sad = tTraur <= tt < tGeht + .6
        if semi is not None:
            s = minor(semi) if sad else semi; g = quiet(tt)
            put(mus, celesta(nf(s + 12), d * BEAT + .6), tt, .55 * g)
            if sad: put(mus, strings(nf(s), d * BEAT + .2), tt, .12 * g)
        tt += d * BEAT
    # waltz accompaniment, bar = 3 beats aligned after pickup
    nb = int((tt - t0 - BEAT) / (3 * BEAT))
    for b in range(nb):
        bt = t0 + BEAT + b * 3 * BEAT
        if bt >= END: break
        sad = tTraur <= bt < tGeht + .6; g = quiet(bt)
        root = [7, 7, 7, 0, 2, 7, 7, 7, 0, 0, 2, 7, 7, 7, 0, 2, 7][b % 17]
        tri = [root, root + (3 if sad and root == 7 else 4), root + 7]
        put(mus, pizz(nf(root - 24)), bt, .6 * g)
        for k in (1, 2):
            for n_ in tri[1:]: put(mus, pluck(nf(n_ - 12), .25, .4), bt + k * BEAT, .12 * g)
        if b % 4 == 0: put(mus, glassbell(nf(root + 24), 1.0), bt, .05 * g)
    t0 = tt
for c in (7, 11, 14, 19): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.4, .4)
put(mus, glassbell(nf(31), 2.4), DUR - 2.4, .3)
# ---------------- SFX ----------------
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def crack():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 600, 5000) * np.exp(-t * 40) * 2 + np.sin(2*np.pi*160*t) * np.exp(-t*30)
def scratch():
    t = t_(.5); f = 900 * (1 - t / .5) ** 2 + 120; return bpf(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .6 + rng.normal(0, .5, len(t)), 300, 5000) * env(len(t), .01, .15)
def snip():
    t = t_(.09); return bpf(rng.normal(0, 1, len(t)), 3000, 11000) * np.exp(-t * 60) + np.sin(2*np.pi*2400*t) * np.exp(-t*80) * .5
def paper(d=.4):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * (.5 + .5 * np.abs(np.sin(2*np.pi*11*t))) * env(len(t), .02, .1)
def rainnoise(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 1200, 9000) * .5 * env(len(t), .3, .4)
def thunder(d=2.0):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 250) * 3 * (np.exp(-t * 2) * (.6 + .4 * np.sin(2*np.pi*3*t) ** 2))
def bird():
    t = t_(.35); f = 3200 + 900 * np.sin(2*np.pi*9*t); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/.35) ** 2
def quill(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * (np.abs(np.sin(2*np.pi*5*t)) ** 3) * env(len(t), .05, .1)
def footsteps(t0, t1, dt=.28, g=.18):
    k = 0
    while t0 + k * dt < t1: put(fx, step(), t0 + k * dt, g); k += 1
def pops(t0, n=6, dt=.12):
    for i in range(n): put(fx, pop(), t0 + i * dt, .22)
def heartbreak(t0):
    put(fx, crack(), t0, .5); put(fx, boing(.5, 140), t0 + .05, .2)
# hook
shimmer(W('Tannenbaum'), .18); put(fx, glassbell(nf(31), 1.2), W('Tannenbaum'), .18)
put(fx, scratch(), tKein - .05, .55); put(fx, stamp(), tKein, .5); put(fx, boom(1.0), tKein, .3)
put(fx, whoosh(.6), W('Liebeskummer') - .2, .3); heartbreak(W('Liebeskummer') + .2); put(fx, stamp(), W('untreues'), .4); footsteps(W('untreues'), W('untreues') + 1.0)
# origin
put(fx, whoosh(.6), bs('origin') - .1, .3); put(fx, bird(), W('Melodie') + .3, .1); put(fx, ding(), W('uralt'), .18)
put(fx, riser(.6), W('vierhundert') - .6, .25); put(fx, stamp(), W('vierhundert'), .45)
put(fx, whoosh(.5), W('singt') - .1, .25); put(fx, bird(), W('Sommer'), .14); put(fx, stamp(), W('Sommer'), .3)
put(fx, whoosh(.7, 2000, 8000), W('Winter', bs('origin')) - .2, .35); put(fx, wind(2.5), W('Winter', bs('origin')), .2); put(fx, stamp(), W('grün', bs('origin')), .4); shimmer(W('grün', bs('origin')), .15)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('ausgerechnet'), .35)
put(fx, whoosh(.5), W('Sie', bs('why')) - .1, .25); put(fx, paper(1.2), W('Sie', bs('why')) + .2, .15); put(fx, pop(), W('verliert'), .25); put(fx, ding(), W('nicht', bs('why')), .2)
put(fx, whoosh(.5), W('Deshalb') - .1, .25); put(fx, heart(), W('Zeichen'), .35); put(fx, stamp(), W('Treue'), .45); shimmer(W('Treue'), .2)
put(fx, whoosh(.5), W('Darum') - .1, .25); put(fx, paper(.5), W('Darum'), .3); put(fx, stamp(), W('treu', bs('why')), .4)
# zarnack
put(fx, whoosh(.6), bs('zarnack') - .1, .3); put(fx, stamp(), bs('zarnack') + .15, .5); put(fx, quill(1.6), W('Lehrer'), .25); put(fx, ding(), W('Zarnack'), .18)
put(fx, stamp(), W('Liebeslied'), .4); heartbreak(W('Liebeslied') + .3)
put(fx, whoosh(.5), W('Ein', bs('zarnack')) - .1, .25); put(fx, stamp(), W('vergleicht'), .35); put(fx, pop(), W('treue', bs('zarnack')), .25); put(fx, pop(), W('Mädchen', bs('zarnack')), .25)
put(fx, whoosh(.5), W('Doch') - .1, .25); put(fx, stamp(), W('Sonne'), .3); put(fx, thunder(2.2), tScheint + .3, .5); put(fx, rainnoise(4.6), tScheint + .3, .35)
put(fx, whoosh(.5), W('Die', tScheint) - .1, .2); put(fx, stamp(), W('bleibt', tScheint), .35); footsteps(W('Das', tScheint), W('Das', tScheint) + 1.3, .24, .2)
put(fx, stamp(), tGeht, .45); heartbreak(tGeht); put(fx, boom(1.0), tGeht, .3)
# anschuetz
put(fx, whoosh(.6), bs('anschuetz') - .1, .3); put(fx, stamp(), W('Leipzig'), .4); put(fx, ding(), W('Ernst'), .2)
put(fx, whoosh(.5), W('Er', bs('anschuetz')) - .1, .25); put(fx, paper(.5), W('Er', bs('anschuetz')), .3); put(fx, ding(), W('erste'), .2)
put(fx, quill(.5), W('streicht'), .4); put(fx, quill(.5), W('streicht') + .3, .4); put(fx, stamp(), W('untreue'), .35); put(fx, quill(1.0), W('dichtet'), .3); put(fx, pop(), W('zwei'), .3)
put(fx, whoosh(.5), W('Jetzt') - .1, .25); put(fx, pop(), W('Hoffnung'), .25); put(fx, pop(), W('Trost'), .25); put(fx, stamp(), W('Weihnachten'), .35); shimmer(W('Weihnachten'), .22)
put(fx, whoosh(.5), W('1824') - .1, .25); put(fx, stamp(), W('1824'), .5); put(fx, paper(.6), W('druckt'), .3); put(fx, thud(.4), W('Schulliederbuch'), .3)
# blaetter
put(fx, whoosh(.6), bs('blaetter') - .1, .3); put(fx, boing(.5, 300), W('Blätter', bs('blaetter')), .25); put(fx, boing(.5, 220), W('Nadeln', bs('blaetter')), .25)
put(fx, whoosh(.5), W('Damals') - .1, .25); put(fx, stamp(), W('einfach'), .4); put(fx, ding(), W('Blätter', W('Damals')) + .2, .2)
put(fx, whoosh(.5), W('Aus', bs('blaetter')) - .1, .25); put(fx, quill(.5), W('wurde', bs('blaetter')), .4); put(fx, stamp(), W('grün', bs('blaetter')), .45); shimmer(W('grün', bs('blaetter')), .15)
# world
put(fx, whoosh(.9, 150, 2000), bs('world') - .1, .35); put(fx, riser(.6), W('Welt') - .6, .25); put(fx, stamp(), W('Welt'), .4)
put(fx, whoosh(.6), W('In', bs('world')) - .1, .3); put(fx, creak(1.4, 90), W('Amerika'), .12); put(fx, stamp(), W('Landeslied'), .45)
put(fx, whoosh(.5), W('Iowa') - .1, .25); put(fx, ding(), W('heute'), .25); put(fx, pop(), W('Maryland'), .25); put(fx, stamp(), W('2021'), .4)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); shimmer(W('Tannenbaum', bs('payoff')), .15)
put(fx, whoosh(.5), W('Eigentlich') - .1, .2); put(fx, riser(.9), tTrenn - .9, .3); put(fx, scratch(), tTrenn - .05, .5); put(fx, stamp(), tTrenn, .55); put(fx, boom(1.2), tTrenn, .35); heartbreak(tTrenn + .15)
put(fx, whoosh(.5), W('Man', bs('payoff')) - .1, .25)
tM = W('Mädchen', bs('payoff')); tR = W('rausgeschnitten'); k = 0
while tM + k * .16 < tR + .6: put(fx, snip(), tM + k * .16, .4); k += 1
put(fx, paper(.6), tR + .65, .35); put(fx, whoosh(.6, 600, 4000), tR + .7, .3); put(fx, stamp(), tR, .45); shimmer(tR + .8, .2)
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

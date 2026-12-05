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
# ---------------- music: eigene Komposition, "Krampus-Polka" in d-Moll, selbst synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
def bassoon(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t) / k**1.1 * (1 if k % 2 else .5) for k in range(1, 8)); return lpf(s, 1400) * env(len(t), .02, .08) * .5
def cowbell(d=.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*t) * np.exp(-t*dd) for f, dd in [(560, 7), (845, 9), (1390, 14)]) / 2
# d minor motif (semitones from C4), 2/4 sneaky polka, eighth = E
E = .19
MOT = [(2,1),(None,1),(5,1),(None,1),(9,1),(8,1),(9,1),(None,1), (10,1),(9,1),(7,1),(5,1),(4,2),(None,2),
       (2,1),(None,1),(5,1),(None,1),(9,1),(8,1),(9,1),(14,1), (13,1),(10,1),(7,1),(4,1),(2,2),(None,2)]
tWarn_=W('Schreck'); tErschr_=W('erschrecken'); tKr2_=W('Krampus', W('Freche')); tVerb_=W('verboten'); tRaus2_=W('raus', bs('flyer'))
def quiet(t):
    for q in (tKr2_, tVerb_, tRaus2_, tErschr_):
        if q - .05 <= t < q + .8: return .15
    return 1.0
mus = np.zeros(N); END = DUR - 2.6; t0 = .1; bar = 0
happy_from = bs('usa')
while t0 < END:
    tt = t0
    for semi, d in MOT:
        if tt >= END: break
        g = quiet(tt); up = 12 if tt > happy_from else 0
        if semi is not None:
            put(mus, celesta(nf(semi + 12 + up), d * E + .4), tt, .42 * g)
            put(mus, bassoon(nf(semi - 12), d * E * .9), tt, .18 * g)
        tt += d * E
    # oom-pah accompaniment
    nb = int((tt - t0) / (4 * E))
    for b in range(nb):
        bt = t0 + b * 4 * E; g = quiet(bt)
        root = [2, 2, 10, 9, 2, 2, 7, 9][b % 8]
        put(mus, pizz(nf(root - 24)), bt, .7 * g); put(mus, pizz(nf(root - 17)), bt + 2 * E, .45 * g)
        for k in (1, 3):
            for n_ in (root + 3, root + 7): put(mus, pluck(nf(n_ - 12), .2, .4), bt + k * E, .1 * g)
        if b % 2 == 0: put(mus, tamb(), bt + 2 * E, .08 * g)
    t0 = tt
for c in (2, 5, 9, 14): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.4, .4)
put(mus, glassbell(nf(26), 2.4), DUR - 2.4, .3)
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
def chain(d=.6):
    out = np.zeros(int(SR * d))
    for i in range(int(d * 22)): put(out, clink(rng.uniform(1800, 4200)), rng.uniform(0, d - .05), rng.uniform(.3, .8))
    return out
def sleigh(d=1.0):
    out = np.zeros(int(SR * d))
    for i in range(int(d * 14)): put(out, clink(rng.uniform(3000, 5200)), i / 14 + rng.uniform(0, .02), .6)
    return out
def growl(d=.9):
    t = t_(d); f = 70 + 15 * np.sin(2*np.pi*3*t); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * (1 + .5*rng.normal(0, 1, len(t)))
    return lpf(s, 700) * env(len(t), .08, .3) * .7
def crowd(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * (.6 + .4*np.sin(2*np.pi*1.7*t)**2) * env(len(t), .3, .5)
def cheer(d=1.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 4000) * np.exp(-t*1.2) * env(len(t), .05, .4)
def fire(d):
    t = t_(d); s = bpf(rng.normal(0, 1, len(t)), 200, 1500) * .4
    for i in range(int(d * 9)): put(s, crack() * .3, rng.uniform(0, d - .2))
    return s * env(len(t), .2, .3)
w_ = W
# hook
put(fx, whoosh(.5), W('Wien') - .1, .25); put(fx, stamp(), W('Wien'), .3); put(fx, scratch(), W('rauswerfen') - .05, .5); put(fx, stamp(), W('rauswerfen'), .45); put(fx, boing(.6, 200), W('rauswerfen') + .2, .35); put(fx, thud(.5), W('rauswerfen') + 1.0, .3)
put(fx, whoosh(.5), W('Mit') - .1, .25); put(fx, paper(.6), W('Flugblatt'), .35); put(fx, stamp(), W('Teufel'), .45); put(fx, growl(.6), W('Teufel') + .1, .3)
put(fx, whoosh(.6), W('Es') - .1, .3); put(fx, crowd(1.4), W('Es'), .25); put(fx, riser(.5), W('schief') - .5, .25); put(fx, stamp(), W('schief'), .5); put(fx, boom(1.0), W('schief'), .35); put(fx, chain(.8), W('schief'), .3)
# who
put(fx, whoosh(.6), bs('who') - .1, .3); put(fx, wind(5.0), bs('who'), .2); put(fx, sleigh(1.2), bs('who') + .3, .12); put(fx, stamp(), W('Dezember'), .35); put(fx, stamp(), W('Krampusnacht'), .5); put(fx, boom(.9), W('Krampusnacht'), .3)
put(fx, whoosh(.5), W('Der', bs('who')) - .1, .25); put(fx, ding(), W('Nikolaus', bs('who')), .2); put(fx, growl(.7), W('finstere'), .3); put(fx, stamp(), W('Begleiter'), .35)
put(fx, whoosh(.5), W('Hörnern') - .2, .25); put(fx, pop(), W('Hörnern'), .3); put(fx, chain(.7), W('Ketten'), .45); put(fx, cowbell(), W('Glocken'), .35); put(fx, cowbell(), W('Glocken') + .25, .25); put(fx, whoosh(.3, 1500, 6000), W('Rute'), .45)
put(fx, whoosh(.5), W('Brave') - .1, .25); put(fx, ding(), W('Geschenke'), .3); shimmer(W('Geschenke'), .2)
put(fx, whoosh(.5), W('Freche') - .1, .25); put(fx, riser(.6), w_('Krampus', W('Freche')) - .6, .3); put(fx, stamp(), w_('Krampus', W('Freche')), .55); put(fx, growl(1.0), w_('Krampus', W('Freche')), .5); put(fx, chain(.8), w_('Krampus', W('Freche')), .35); put(fx, boom(1.0), w_('Krampus', W('Freche')), .35)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('warum', bs('why')), .3)
put(fx, whoosh(.5), W('Wahrscheinlich') - .1, .25); put(fx, paper(.6), W('Wahrscheinlich'), .3); put(fx, stamp(), W('Krampen'), .45); put(fx, scrape(), W('Kralle'), .5); put(fx, growl(.5), W('Kralle') + .1, .25)
put(fx, whoosh(.5), W('Schon') - .1, .25); put(fx, crowd(1.8), W('Jahrhunderten'), .15); put(fx, stamp(), W('Nikolausspielen'), .35); put(fx, cheer(1.2), W('Teufel', bs('why')) + .2, .2)
# cards
put(fx, whoosh(.6), bs('cards') - .1, .3); put(fx, paper(.5), bs('cards') + .1, .3); put(fx, riser(.5), W('Postkarten-Star') - .5, .2); put(fx, stamp(), W('Postkarten-Star'), .4); shimmer(W('Postkarten-Star'), .2)
put(fx, whoosh(.5), W('Hunderte') - .1, .25); put(fx, stamp(), W('Hunderte'), .4)
for i in range(10): put(fx, paper(.25), W('Hunderte') + i * .2, .2)
# thirties
put(fx, whoosh(.6), bs('thirties') - .1, .3); put(fx, thunder(2.0), W('ernst') - .1, .55); put(fx, stamp(), W('ernst'), .4)
put(fx, whoosh(.5), W('In', bs('thirties')) - .1, .25); put(fx, stamp(), W('Dreißigerjahren'), .35); put(fx, heart(), W('verdächtig') - .4, .4); put(fx, stamp(), W('verdächtig'), .45)
put(fx, whoosh(.5), W('Katholische') - .1, .25); put(fx, crowd(1.4), W('Katholische'), .2); put(fx, stamp(), W('Boykott'), .5)
put(fx, whoosh(.5), W('Lienz') - .2, .25); put(fx, cowbell(.4), W('Krampustänze'), .25); put(fx, cowbell(.4), W('Krampustänze') + .33, .25); put(fx, scratch(), tVerb_ - .05, .5); put(fx, stamp(), tVerb_, .5); put(fx, boom(1.0), tVerb_, .3)
# flyer
put(fx, whoosh(.6), bs('flyer') - .1, .3); put(fx, stamp(), W('1953'), .5); put(fx, ding(), W('legt'), .2)
put(fx, whoosh(.5), W('Chef') - .1, .25)
for i in range(5): put(fx, paper(.3), W('verteilt') + i * .15, .3)
put(fx, whoosh(.5), w_('Krampus', W('Flugblatt', bs('flyer'))) - .1, .3); put(fx, riser(.5), W('böser') - .5, .2); put(fx, stamp(), W('böser'), .5)
put(fx, whoosh(.5), W('Seine') - .1, .25); put(fx, heart(), W('Schreck') - .2, .45); put(fx, growl(.9), W('Schreck'), .4); put(fx, stamp(), W('Leben'), .35)
put(fx, whoosh(.8, 400, 5000), W('Eine', bs('flyer')) - .1, .35); put(fx, paper(.6), W('Zeitung'), .35); put(fx, stamp(), W('Werft'), .35); put(fx, stamp(), tRaus2_, .55); put(fx, boom(1.0), tRaus2_, .3)
# usa
put(fx, whoosh(.6), bs('usa') - .1, .3); put(fx, scratch(), W('nie') - .05, .4); put(fx, stamp(), W('nie'), .5); shimmer(W('nie'), .2)
put(fx, whoosh(.5), W('Im') - .1, .25); put(fx, stamp(), W('2000'), .45); put(fx, creak(1.0, 110), W('entdeckt'), .15); put(fx, ding(), W('Amerikaner'), .2); put(fx, stamp(), W('veröffentlicht'), .4); shimmer(W('veröffentlicht'), .15)
put(fx, whoosh(.5), W('Bald') - .1, .25); put(fx, cheer(1.4), W('Krampus-Partys'), .3); put(fx, stamp(), W('Krampus-Partys'), .35); put(fx, stamp(), W('Krampusläufe'), .35); put(fx, chain(.6), W('Krampusläufe'), .25); put(fx, riser(.5), W('Kinofilm') - .5, .2); put(fx, stamp(), W('Kinofilm'), .45); shimmer(W('Kinofilm'), .2)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, stamp(), W('schützen'), .35)
put(fx, whoosh(.5), W('Heute') - .1, .25); put(fx, fire(8.0), W('Heute'), .15); put(fx, crowd(5.0), W('Heute'), .22); put(fx, chain(1.2), W('Heute') + .4, .25); put(fx, cowbell(), W('Heute') + .8, .2); put(fx, cowbell(), W('Heute') + 1.4, .2)
put(fx, stamp(), W('Menschenmassen'), .4); put(fx, stamp(), W('freiwillig'), .45)
put(fx, riser(.9), tErschr_ - .9, .3); put(fx, growl(1.0), tErschr_, .55); put(fx, stamp(), tErschr_, .5); put(fx, boom(1.2), tErschr_, .35); put(fx, chain(.9), tErschr_, .35); put(fx, cheer(2.2), tErschr_ + 1.0, .35)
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

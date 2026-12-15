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
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .6, .7) * .12
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def beep(d=.12, f=780):
    t = t_(d); return np.sin(2*np.pi*f*t) * env(len(t), .004, .02)

fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def cheer(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 3500) * env(len(t), .1, .5) * (.7 + .3 * np.sin(2*np.pi*7*t))
def chirp():  # Funk-Quittung (Quindar-artig)
    t = t_(.25); return np.sin(2*np.pi*2525*t) * env(len(t), .005, .03)
def staticn(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 800, 5000) * env(len(t), .05, .1) * .4
def snap():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 1500, 8000) * np.exp(-t * 35) * 1.5
def hiss(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * env(len(t), .2, .4)

    tt = t0
    for c in pat:
        d = .06 if c == '.' else .18
        put(fx, beep(d, 820), tt, .25); tt += d + .06
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
def sleigh(d):  # Schellen
    out = np.zeros(int(SR * d))
    for k in range(int(d / .125)): t = t_(.12); put(out, sum(np.sin(2*np.pi*f*t) for f in (2900, 3700, 4600)) * np.exp(-t * 30) * (.8 + .2 * rng.random()) / 3, k * .125)
    return out
def coins(n=6):
    out = np.zeros(int(SR * (n * .08 + .5)))
    for k in range(n): t = t_(.35); f = rng.uniform(2800, 4200); put(out, (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*1.48*t)) * np.exp(-t * 14) * .5, k * .07 + rng.uniform(0, .02))
    return out
def register():  # Kassen-Klingeln
    return coins(4) * .6 + np.pad(ding(), (0, max(0, len(coins(4)) - len(ding()))))[:len(coins(4))]
def gavel():
    t = t_(.25); return (lpf(rng.normal(0, 1, len(t)), 1500) + np.sin(2*np.pi*220*t)) * np.exp(-t * 30)
def scribble(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 7000) * (np.abs(np.sin(2*np.pi*5.5*t)) ** 2) * env(len(t), .05, .1) * .6
def pressthump(d, rate=2.0):
    out = np.zeros(int(SR * d))
    for k in range(int(d * rate)): put(out, thud(.5) * .6 + clank() * .15, k / rate)
    return out

def bell_ring(d=1.4):  # altes Telefon-Klingeln (Doppelglocke ~20 Hz Klöppel)
    out = np.zeros(int(SR * d)); t = t_(.05)
    for k in range(int(d * 20)):
        if (k // 8) % 2: continue
        put(out, sum(np.sin(2*np.pi*f*t) for f in (1250, 1730, 2410)) * np.exp(-t * 40) / 3, k / 20)
    return lpf(out, 6000)
def pickup():
    t = t_(.18); return lpf(rng.normal(0, 1, len(t)), 2000) * np.exp(-t * 30) + clank() [:len(t)] * .3
def alarm(d=1.2):
    t = t_(d); f = 600 + 250 * np.sin(2*np.pi*1.5*t); return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .3 * env(len(t), .05, .2)
def radar_ping():
    t = t_(.6); return np.sin(2*np.pi*1400*t) * np.exp(-t * 7) * .6
def dial():
    out = np.zeros(int(SR * 1.2))
    for k in range(6): put(out, clank()[:int(SR*.05)] * .4, k * .09)
    return out
def ho():  # tiefe "Ho"-Andeutung als Bass-Plopp
    t = t_(.3); return np.sin(2*np.pi*(140*np.exp(-t*2))*t) * env(len(t), .01, .12)

def rustle(d=.6):
    t = t_(d); n = bpf(rng.normal(0, 1, len(t)), 2000, 9000); m = np.abs(np.sin(2*np.pi*9*t + rng.uniform(0, 6))) ** 3
    return n * m * env(len(t), .02, .1) * .8
def tear(d=.4):
    t = t_(d); n = bpf(rng.normal(0, 1, len(t)), 1500, 8000); cr = (rng.random(len(t)) > .985).astype(float)
    return (n * .6 + bpf(cr, 800, 6000) * 3) * np.sin(np.pi * t / d) ** .5 * np.exp(-t * 2)
def crinkle(d=.6):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 60)): s = bpf(rng.normal(0, 1, 400), 3000, 10000) * np.exp(-np.arange(400) / 60); put(out, s * rng.uniform(.3, 1), rng.uniform(0, d - .01))
    return out
def doorbell():
    t = t_(.9); return sum(np.sin(2*np.pi*f*t) * np.exp(-t * 5) for f in (2093, 2637)) * .4
def bubbles(d=1.4):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 9)): tt = t_(.06); f = rng.uniform(400, 900); put(out, np.sin(2*np.pi*f*(1 + 6*tt)*tt) * np.exp(-tt * 50), rng.uniform(0, d - .07))
    return out
def lid():
    return thud(.4) * .7 + clank()[:int(SR*.4)] * .3

# ---------------- Musik (eigene Komposition, synthetisiert) ----------------
# Teil A: mittelalterlich anmutendes Zupf-Ostinato in D-Dorisch über Quint-Bordun (Greccio, Höhle).
# Teil B ("Kaiser" bis "Holten"): Spannung in d-Moll mit Drones + Herzschlag.
# Teil C (ab "Holten"): warmes D-Dur mit Celesta + Glöckchen, Finale.
mus = np.zeros(N)
E = .22
tB0 = W('Kaiser'); tC0 = W('Holten')
DOR = [(2, [2, 9, 14]), (0, [0, 7, 12]), (2, [2, 9, 17]), (-3, [-3, 4, 9])]       # Dm(dorisch) C Dm Am
MAJ = [(2, [2, 6, 9]), (7, [7, 11, 14]), (11, [11, 14, 18]), (9, [9, 13, 16])]    # D G Hm A
MIN = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (0, [0, 4, 7]), (-3, [-3, 1, 4])]        # Dm Bb C A
MEL = [0, 2, 1, 2, 0, 1, 2, 1]
def partA(t0, END):
    i = 0
    while t0 < END:
        root, ch = DOR[i % 4]
        for k in range(8):
            tt = t0 + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[MEL[k]] + 12), .45, .5), tt, .3)
            if k in (0, 3, 6): put(mus, pluck(nf(ch[0]), .6, .3), tt, .18)
        put(mus, drone(8 * E + .5, nf(2 - 24)), t0, .22)
        put(mus, strings([nf(c) for c in ch], 8 * E + .5), t0, .35)
        if i % 2: put(mus, tamb(), t0 + 4 * E, .12)
        t0 += 8 * E; i += 1
    return t0
def partB(t0, END):
    while t0 < END:
        for root, ch in MIN:
            if t0 >= END: break
            for k in range(8):
                tt = t0 + k * E * .75
                if tt >= END: break
                put(mus, pluck(nf(ch[[0, 1, 2, 1][k % 4]] + 12), .25, .4), tt, .24)
            put(mus, drone(6 * E + .4, nf(root - 24)), t0, .4); put(mus, strings([nf(c) for c in ch], 6 * E + .4), t0, .5)
            for k in (0, 4): put(mus, kick(), t0 + k * E * .75, .32)
            t0 += 6 * E
    return t0
def partC(t0, END):
    i = 0
    while t0 < END:
        root, ch = MAJ[i % 4]
        for k in range(8):
            tt = t0 + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[[0, 1, 2, 1, 0, 2, 1, 2][k]] + 12), .35, .6), tt, .3)
        put(mus, celesta(nf(ch[2] + 12 + (12 if i % 2 else 0)), 1.0), t0, .14)
        put(mus, bass(nf(root - 12), 1.6), t0, .5); put(mus, strings([nf(c) for c in ch], 8 * E + .5), t0, .45)
        put(mus, sleigh(min(8 * E, END - t0)), t0, .04)
        for k in range(0, 8, 2): put(mus, kick(), t0 + k * E, .16)
        t0 += 8 * E; i += 1
    return t0
partA(0., tB0 - .1); partB(tB0 - .1, tC0 - .1); partC(tC0 - .1, DUR - 2.4)
for c in (2, 6, 9, 14): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)

# ---------------- SFX ----------------
def moo():
    t = t_(1.0); f = 110 + 25 * np.sin(np.pi * t) ; s = sum(np.sin(2*np.pi*np.cumsum(f*k)/SR) / k for k in range(1, 8)); return lpf(s, 900) * env(len(t), .15, .3) * .6
def heehaw():
    out = np.zeros(int(SR * 1.2))
    for i, (f0, f1) in enumerate([(700, 900), (300, 240), (700, 900), (300, 240)]):
        t = t_(.28); f = np.linspace(f0, f1, len(t)); s = sum(np.sin(2*np.pi*np.cumsum(f*k)/SR) / k for k in range(1, 6)); put(out, lpf(s, 2500) * env(len(t), .02, .08) * .5, i * .28)
    return out
def crackle(d):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 25)): s = bpf(rng.normal(0, 1, 300), 1500, 7000) * np.exp(-np.arange(300) / 40); put(out, s * rng.uniform(.2, 1), rng.uniform(0, d - .01))
    return out
def choir(d, fs):
    t = t_(d); s = sum(np.sin(2*np.pi*f*t*(1 + .004*np.sin(2*np.pi*5*t))) + .3*np.sin(4*np.pi*f*t) for f in fs); return lpf(s, 2500) * env(len(t), .4, .6) * .15
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def cheer(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 3500) * env(len(t), .1, .5) * (.7 + .3 * np.sin(2*np.pi*7*t))
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
def gears(d):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 8)): put(out, clank()[:int(SR*.06)] * .5, k / 8)
    return out
put(fx, wind(DUR), 0, .02)
put(fx, crackle(W('Weißt') - .2), 0, .12)
# hook
put(fx, ding(), W('Weihnachtskrippe'), .2); put(fx, stamp(), W('Maria'), .4); put(fx, stamp(), W('Josef'), .4)
put(fx, riser(.6), W('Figur') - .6, .3); put(fx, boom(1.1), W('Figur'), .45); put(fx, stamp(), W('Figur'), .4)
wh(W('Nur')); put(fx, moo(), W('Ochsen') + .05, .45); put(fx, heehaw(), W('Esel') + .1, .35); put(fx, stamp(), W('Ochsen'), .35)
# bible
wh(bs('bible')); put(fx, boing(.5, 240), W('beiden'), .3); put(fx, stamp(), W('beiden'), .35)
wh(W('In', bs('bible'))); put(fx, rustle(.5), W('In', bs('bible')) + .1, .35); put(fx, boom(1.0), W('gar'), .4); put(fx, stamp(), W('gar'), .45)
wh(W('Da', bs('bible'))); put(fx, ding(), W('Futterkrippe'), .25); put(fx, stamp(), W('Futterkrippe'), .35)
# isaiah
wh(bs('isaiah')); put(fx, rustle(.6), bs('isaiah') + .2, .35); put(fx, choir(1.6, [nf(2), nf(9), nf(14)]), W('Jesaja') - .3, .5); put(fx, stamp(), W('Jesaja') - .2, .35)
wh(W('Der', bs('isaiah'))); put(fx, moo(), W('Besitzer'), .3); put(fx, stamp(), W('Esel', bs('isaiah')), .35)
# greccio
wh(bs('greccio')); [put(fx, step(), bs('greccio') + .3 + i * .33, .18) for i in range(8)]; put(fx, stamp(), W('1223'), .4)
wh(W('Mönch')); put(fx, ding(), W('Franziskus'), .2); put(fx, stamp(), W('arm') - .2, .35)
wh(W('Lesen')); put(fx, boing(.5, 200), W('kaum'), .3); put(fx, stamp(), W('kaum'), .4)
# cave
wh(bs('cave')); put(fx, thud(.5), W('Futterkrippe', bs('cave')), .4); put(fx, stamp(), W('Futterkrippe', bs('cave')), .35); put(fx, crackle(5.5), bs('cave'), .15)
wh(W('Mit', bs('cave'))); put(fx, rustle(.6), W('Heu', bs('cave')) - .2, .45); [put(fx, step(), W('Ochsen', bs('cave')) - .8 + i * .2, .22) for i in range(5)]
put(fx, moo(), W('Ochsen', bs('cave')), .4); put(fx, heehaw(), W('Esel', bs('cave')) + .05, .35); put(fx, stamp(), W('Ochsen', bs('cave')), .35)
# night
wh(bs('night')); [put(fx, step(), bs('night') + .2 + i * .3, .15) for i in range(9)]; put(fx, crackle(3.0), bs('night'), .3); put(fx, stamp(), W('Fackeln'), .35)
wh(W('An', bs('night'))); put(fx, choir(2.6, [nf(2), nf(9), nf(14), nf(18)]), W('An', bs('night')) + .1, .6); put(fx, stamp(), W('Messe'), .4)
wh(W('Einer')); put(fx, heart(), W('Einer') + .4, .35); put(fx, riser(.7), W('Kind') - .7, .3); put(fx, ding(), W('Kind'), .35); put(fx, choir(1.6, [nf(14), nf(18), nf(21)]), W('Kind'), .4)
# spread
wh(bs('spread')); put(fx, choir(2.0, [nf(2), nf(6), nf(9)]), W('Bald') - .1, .35); put(fx, stamp(), W('riesige'), .35)
wh(W('manche')); put(fx, gears(2.0), W('manche') + .1, .4); put(fx, stamp(), W('Maschinen'), .4)
# ban
wh(bs('ban')); put(fx, rustle(.5), bs('ban') + .1, .35); put(fx, riser(.6), W('1782') - .6, .3); put(fx, boom(1.3), W('1782'), .5); put(fx, stamp(), W('1782'), .5)
wh(W('Krippen', bs('ban'))); [put(fx, step(), W('Krippen', bs('ban')) + i * .22, .25) for i in range(7)]; put(fx, boom(1.0), W('raus'), .45); put(fx, stamp(), W('raus'), .5)
wh(W('Beamte')); [put(fx, step(), W('Beamte') + i * .45, .2) for i in range(4)]; put(fx, heart(), W('kontrollierten'), .35); put(fx, stamp(), W('kontrollierten'), .35)
# home
wh(bs('home')); [put(fx, step(), bs('home') + .2 + i * .3, .2) for i in range(10)]; put(fx, stamp(), W('Holten'), .4); put(fx, sleigh(1.2), W('Hause'), .15)
wh(W('Als', bs('home'))); put(fx, crackle(3.5), W('Als', bs('home')), .25); put(fx, ding(), W('Wohnzimmern'), .3); put(fx, stamp(), W('längst'), .35)
# payoff
wh(bs('payoff')); put(fx, riser(.7), W('überall') - .7, .3); put(fx, boom(1.1), W('überall'), .35); put(fx, stamp(), W('überall'), .4); put(fx, cheer(1.3), W('überall') + .1, .25)
wh(W('Und', bs('payoff'))); put(fx, moo(), W('Ochs', bs('payoff')) + .1, .3); put(fx, stamp(), W('vorne'), .4)
wh(W('Obwohl')); put(fx, stamp(), W('nie', bs('payoff')), .45); put(fx, boing(.6, 200), W('standen'), .35); put(fx, heehaw(), W('standen') + .5, .4); put(fx, ding(), W('standen') + .3, .3)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .6 * duck + fx * .4 * (1 - .3 * np.clip(envv / (envv.max() * .12), 0, 1))
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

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
# A: fröhliches Seemannslied in D-Dur (Zupfen, Tuba, Akkordeon-Flächen) bis "Weißt du".
# B: Spannung (Drone, Herzschlag, Moll-Celesta) bis zur Flucht. C: hell in D-Dur mit Glocken bis zum Schluss.
beats = {b['scene']: b for b in tl['beats'][::-1]}
bs = lambda n: beats[n]['s']
W = wt
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .6, .7) * .12
def accord(fs, d):
    t = t_(d); s = sum(sum(np.sign(np.sin(2*np.pi*f*(1+dt)*t)) * .3 + np.sin(2*np.pi*f*(1+dt)*t) for dt in (-.004, .004)) for f in fs)
    return lpf(s, 2200) * env(len(t), .04, .15) * (1 + .15*np.sin(2*np.pi*5*t)) * .07
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def bell(f, d=1.6):
    t = t_(d); s = sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) * a for m, dd, a in [(1, 2.2, 1), (2.76, 4, .4), (5.4, 7, .25), (.5, 1.5, .3)])
    return s * env(len(t), .002, .2) * .4
mus = np.zeros(N)
E = .2  # Achtel, 6/8
tB0 = bs('why'); tC0 = bs('escape')
MAJ = [(2, [2, 6, 9]), (7, [7, 11, 14]), (2, [2, 6, 9]), (9, [9, 13, 16])]   # D G D A
MIN = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (0, [0, 4, 7]), (-3, [-3, 1, 4])]    # Dm Bb C A
MEL = [14, 18, 21, 18, 16, 14, 19, 23, 26, 23, 21, 19, 18, 21, 26, 21, 18, 14, 16, 21, 25, 21, 19, 16]
def shanty(t0, END, bright=0):
    i = 0
    while t0 < END:
        root, ch = MAJ[i % 4]
        put(mus, tuba(nf(root - 12), .35), t0, .7); put(mus, tuba(nf(root - 5), .3), t0 + 3 * E, .5)
        for k in (1, 2, 4, 5):
            if t0 + k * E < END: put(mus, accord([nf(c) for c in ch], E * .9), t0 + k * E, .8)
        for k in range(6):
            tt = t0 + k * E
            if tt < END and k % 2 == 0: put(mus, pluck(nf(MEL[(i * 6 + k) % 24]), .35, .7), tt, .55)
            if tt < END and k % 2 == 1 and (i % 2 or bright): put(mus, pluck(nf(MEL[(i * 6 + k) % 24]), .3, .7), tt, .35)
        put(mus, tamb(.1), t0 + 3 * E, .25)
        if bright and i % 2 == 0: put(mus, bell(nf(root + 12)), t0, .25)
        t0 += 6 * E; i += 1
def tension(t0, END):
    while t0 < END:
        for root, ch in MIN:
            if t0 >= END: break
            put(mus, drone(6 * E + .4, nf(root - 24)), t0, .5); put(mus, strings([nf(c) for c in ch], 6 * E + .4), t0, .45); put(mus, heart(), t0, .4)
            for k in range(3):
                tt = t0 + k * 2 * E
                if tt < END: put(mus, celesta(nf(ch[k % 3] + 12), .6), tt, .16)
            t0 += 6 * E
shanty(0., tB0 - .1); tension(tB0 - .1, tC0 - .1); shanty(tC0 - .1, DUR - 2.0, bright=1)
for c in (2, 6, 9, 14): put(mus, bell(nf(c + 12), 2.2), DUR - 1.9, .5)

# ---------------- SFX ----------------
def waves(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 700) * (.55 + .45 * np.sin(2 * np.pi * .18 * t) ** 2) * env(len(t), .5, .8)
def splash(d=.7):
    t = t_(d); return (bpf(rng.normal(0, 1, len(t)), 400, 6000) * np.exp(-t * 6) + lpf(rng.normal(0, 1, len(t)), 300) * np.exp(-t * 9)) * .8
def blow(d=1.0):  # Blas-Fontäne
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 800, 5000) * np.sin(np.pi * t / d) ** .6 * np.exp(-t * 1.5)
def gull():
    t = t_(.5); f = 1500 - 600 * t / .5 + 200 * np.sin(2 * np.pi * 12 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .5) * .4
def horn(d=1.2, f=82):
    t = t_(d); return lpf(sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9)), 700) * env(len(t), .08, .3) * .6
def rotor(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 600) * (np.abs(np.sin(2 * np.pi * 8 * t)) ** 4) * env(len(t), .3, .4) * 1.5
def plop():
    t = t_(.15); f = 300 + 500 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 25)
def crowd(d=1.5):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * env(len(t), .2, .5) * (.7 + .3 * np.sin(2 * np.pi * 3.3 * t))
def sadtrom():
    out = np.zeros(int(SR * 2.0))
    for k, s in enumerate([7, 6, 5]): put(out, tuba(nf(s - 12), .38) * 1.2, k * .4)
    t = t_(.9); f = nf(4 - 12) * (1 + .03 * np.sin(2 * np.pi * 6 * t)); put(out, lpf(sum(np.sin(2 * np.pi * np.cumsum(f) * k / SR) / k for k in range(1, 6)), 900) * env(len(t), .03, .3) * .8, 1.2)
    return out
def tick():
    t = t_(.04); return bpf(rng.normal(0, 1, len(t)), 2000, 8000) * np.exp(-t * 120)
def pfft():
    t = t_(.25); return bpf(rng.normal(0, 1, len(t)), 1000, 6000) * np.exp(-t * 18) + np.sin(2 * np.pi * 120 * t) * np.exp(-t * 40) * .5
def twinkle(n=6, f0=2400):
    out = np.zeros(int(SR * (n * .07 + .6)))
    for k in range(n): put(out, celesta(f0 * 2 ** (k / 6), .5), k * .07, .5)
    return out
fx = np.zeros(N)
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
S = lambda wd, f=0, g=.4, d=0: put(fx, stamp(), W(wd, f) - .1 + d, g)
bh, bf, bb, br, bw, bz, bj, bp, bst, be, bl, bx = [bs(n) for n in ('hook', 'find', 'beluga', 'river', 'why', 'zoo', 'hunt', 'protest', 'stop', 'escape', 'legacy', 'payoff')]
put(fx, waves(DUR), 0, .35)
# hook
put(fx, gull(), .3, .3); put(fx, wind(2.5), 0, .25); put(fx, riser(.6), W('Vor') - .6, .25); wh(W('Vor')); put(fx, riser(.8), W('Köln') - .8, .3)
put(fx, boom(1.0), W('Köln'), .5); put(fx, blow(.9), W('Köln') - .1, .5); S('Köln', 0, .5)
# find
wh(bf); put(fx, horn(1.4), bf + .2, .45); S('1966', 0, .4); put(fx, gull(), W('Schiffer'), .25)
put(fx, splash(.7), W('weißen') - .3, .5); put(fx, blow(.8), W('Wal', bf), .45); S('weißen', 0, .4)
wh(W('Polizei')); put(fx, hiss(.6), W('Alkoholtest') + .2, .35); put(fx, hiss(.5), W('Alkoholtest') + .9, .3); S('Alkoholtest', 0, .4)
put(fx, splash(.8), W('Negativ') - .1, .55); put(fx, ding(), W('Negativ'), .35); S('Negativ', 0, .5)
# beluga
wh(bb); put(fx, pop(), W('Beluga'), .3); put(fx, scrape(), W('vier') - .1, .3); S('vier', 0, .3); put(fx, twinkle(5, 2600), W('Eismeer') - .2, .25)
wh(W('Presse')); put(fx, shutter(), W('Presse') + .2, .6); put(fx, shutter(), W('Moby', bb) - .05, .6); put(fx, rustle(.4), W('tauft'), .35); S('Moby', bb, .5); put(fx, twinkle(7, 2200), W('Moby', bb), .3)
# river
wh(br); put(fx, splash(.6), br + .2, .3); put(fx, crowd(1.2), W('Düsseldorf'), .25); S('Düsseldorf', 0, .35); wh(W('Köln', br)); S('Köln', br, .4); wh(W('bis', br)); S('Bonn', 0, .45); put(fx, ding(), W('Bonn'), .25)
# why
wh(bw); [put(fx, pop(), W('gefährlich') + .2 + i * .25, .2) for i in range(3)]
wh(W('Rhein', bw)); put(fx, boom(1.1), W('Kloake', bw), .45); put(fx, squelch(), W('Kloake', bw) + .1, .45); S('Kloake', bw, .45)
[put(fx, glug(), W('Abwässer') + i * .22, .35) for i in range(6)]; [put(fx, glug(), W('Chemiewerken') + i * .22, .3) for i in range(4)]
wh(W('Bald')); put(fx, riser(.8), W('Flecken') - .8, .3); put(fx, boom(1.2), W('Flecken'), .45); S('Flecken', 0, .45)
# zoo
wh(bz); [put(fx, step(), bz + i * .3, .4) for i in range(4)]; S('Zoodirektor', bz, .4)
wh(W('Er', bz)); put(fx, twinkle(5, 1800), W('fangen'), .25); put(fx, bubbles(1.0), W('Delfinarium') - .2, .3); S('Delfinarium', 0, .35)
wh(W('Sein', bz)); put(fx, riser(1.0), W('Gewalt', bz) - 1.0, .45); put(fx, boom(1.6), W('Gewalt', bz), .6); S('Gewalt', bz, .55)
# hunt
wh(bj); put(fx, whoosh(.6, 300, 2000), W('Tennisnetzen') - .2, .4); S('Tennisnetzen', 0, .35)
put(fx, splash(.8), W('Der', bj) + .1, .45); put(fx, boing(.6, 220), W('entwischt') + .1, .35); S('entwischt', 0, .45)
wh(W('Dann', bj)); put(fx, riser(.5), W('Betäubungspfeilen') - .5, .3); put(fx, pfft(), W('Betäubungspfeilen') + .1, .6); put(fx, splash(.5), W('Betäubungspfeilen') + .7, .4); S('Betäubungspfeilen', 0, .45)
# protest
wh(bp); put(fx, crowd(1.8), bp, .45); S('empört', 0, .45)
put(fx, rotor(3.2), W('Tierschützer') - .2, .55); [put(fx, plop(), W('Orangen') + i * .13 + rng.uniform(0, .05), .35) for i in range(12)]; S('Orangen', 0, .35)
wh(W('Eine', bp)); put(fx, rustle(.5), W('Eine', bp), .45); put(fx, riser(.6), W('Verhaftet') - .6, .3); put(fx, boom(1.2), W('Verhaftet'), .5); S('Verhaftet', 0, .5)
# stop
wh(bst); put(fx, rustle(.3), bst + .1, .3); S('10', bst, .35); put(fx, sadtrom(), W('gibt') - .1, .5)
# escape
wh(be); put(fx, splash(.7), be + .2, .35); put(fx, twinkle(6, 2000), W('allein', be), .3); S('allein', be, .4)
wh(W('Am', be + .5)); [put(fx, tick(), W('Am', be + .5) + i * .25, .35) for i in range(10)]; S('18', be + 1, .4)
put(fx, horn(1.6, 98), W('erreicht') - .2, .4); put(fx, gull(), W('Hoek'), .3); put(fx, blow(.9), W('Nordsee') - .1, .45); put(fx, boom(1.0), W('Nordsee'), .4); S('Nordsee', 0, .45)
wh(W('Dann', be + 4)); put(fx, splash(.9), W('verliert'), .45); put(fx, bubbles(1.0), W('Spur') - .2, .3)
# legacy
wh(bl); put(fx, crowd(1.6), W('redet') - .2, .4); S('dreckigen', 0, .4)
wh(W('Heute')); put(fx, twinkle(8, 2400), W('sauberer') - .1, .35); [put(fx, splash(.3), W('Heute') + .4 + i * .5, .2) for i in range(3)]; S('sauberer', 0, .45)
# payoff
wh(bx); put(fx, gull(), bx + .2, .25); put(fx, twinkle(7, 2200), W('überlebt'), .3); S('überlebt', 0, .45)
wh(W('Und', bx)); put(fx, splash(.5), W('gerettet'), .25); S('allein', bx, .45)
wh(W('Vor', bx)); put(fx, riser(.7), W('Rettern') - .7, .35); put(fx, blow(1.2), W('Rettern') - .3, .7); put(fx, splash(.9), W('Rettern') + .2, .6); put(fx, boom(1.5), W('Rettern'), .55); S('Rettern', 0, .55); put(fx, boing(.7, 160), W('Rettern') + .6, .3)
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

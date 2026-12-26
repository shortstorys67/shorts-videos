import numpy as np, json, wave
SR = 48000
rng = np.random.default_rng(7)
tl = json.load(open('timeline.json'))
DUR = tl['dur']; N = int(SR * DUR)
def wt(word, after=0):
    for w in tl['words']:
        if w['s'] >= after - .01 and w['w'].strip('.,:?!… ').replace(',', '') == word: return w['s']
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
# A: neugieriges Pizzicato/Celesta in C-Dur (Hook, Erklärung, Krim). B: Spannung in d-Moll (Krieg, falsche Rechnung).
# C: Aufbruch/Abenteuer in C-Dur (Expedition). B2: Spannung (Regen/Wolken). D: Triumph mit Glocken (London, Weltstar, Pointe).
beats = {b['scene']: b for b in tl['beats'][::-1]}
bs = lambda n: beats[n]['s']
W = wt
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .6, .7) * .12
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def bell(f, d=1.6):
    t = t_(d); s = sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) * a for m, dd, a in [(1, 2.2, 1), (2.76, 4, .4), (5.4, 7, .25), (.5, 1.5, .3)])
    return s * env(len(t), .002, .2) * .4
mus = np.zeros(N)
E = .21  # Achtel
MAJ = [(0, [0, 4, 7]), (-3, [-3, 0, 4]), (5, [5, 9, 12]), (7, [7, 11, 14])]   # C Am F G
MIN = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (0, [0, 4, 7]), (-3, [-3, 1, 4])]    # Dm Bb C A
MEL = [12, 16, 19, 16, 14, 12, 9, 12, 16, 12, 11, 9, 17, 21, 24, 21, 19, 17, 19, 23, 26, 23, 21, 19]
def curious(t0, END, bright=0, march=0):
    i = 0
    while t0 < END:
        root, ch = MAJ[i % 4]
        put(mus, bass(nf(root - 24), .4), t0, .9); put(mus, bass(nf(root - 17), .35), t0 + 4 * E, .6)
        if march: [put(mus, snare(.12), t0 + k * E, .18 if k % 2 else .3) for k in range(8) if t0 + k * E < END]; put(mus, kick(), t0, .5); put(mus, kick(), t0 + 4 * E, .45)
        for k in range(8):
            tt = t0 + k * E
            if tt >= END: break
            if k % 2 == 0 or bright: put(mus, pluck(nf(MEL[(i * 6 + k) % 24]), .35, .7), tt, .5 if k % 2 == 0 else .3)
            if k in (2, 6): put(mus, celesta(nf(ch[(k // 2) % 3] + 12), .5), tt, .18)
        if bright: put(mus, strings([nf(c) for c in ch], 8 * E + .3), t0, .5)
        if bright and i % 2 == 0: put(mus, bell(nf(root + 12)), t0, .22)
        t0 += 8 * E; i += 1
def tension(t0, END):
    while t0 < END:
        for root, ch in MIN:
            if t0 >= END: break
            put(mus, drone(8 * E + .4, nf(root - 24)), t0, .5); put(mus, strings([nf(c) for c in ch], 8 * E + .4), t0, .45); put(mus, heart(), t0, .45); put(mus, heart(), t0 + 4 * E, .3)
            for k in range(4):
                tt = t0 + k * 2 * E
                if tt < END: put(mus, celesta(nf(ch[k % 3] + 12), .6), tt, .14)
            t0 += 8 * E

def twinkle(n=6, f0=2400):
    out = np.zeros(int(SR * (n * .07 + .6)))
    for k in range(n): put(out, celesta(f0 * 2 ** (k / 6), .5), k * .07, .5)
    return out
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def chalk(d=.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 7000) * (np.abs(np.sin(2*np.pi*4*t)) ** 2) * env(len(t), .03, .1) * .7
def rainS(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 1500, 9000) * env(len(t), .3, .5) * .6
def thunder(d=2.0):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 250) * 3 * np.exp(-t * 1.6) * (1 + np.sin(2*np.pi*3*t) * .3)
def march(d):
    out = np.zeros(int(SR * d))
    for k in range(int(d / .45)): put(out, step() * 1.2, k * .45); put(out, step() * .8, k * .45 + .22)
    return out
def horn(d=1.2, f=82):
    t = t_(d); return lpf(sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 9)), 700) * env(len(t), .08, .3) * .6
def waves(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 700) * (.55 + .45 * np.sin(2 * np.pi * .18 * t) ** 2) * env(len(t), .5, .8)
def crowd(d=1.5):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * env(len(t), .2, .5) * (.7 + .3 * np.sin(2 * np.pi * 3.3 * t))
def applause(d=2.0):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 90)): put(out, bpf(rng.normal(0, 1, 500), 1000, 6000) * np.exp(-np.arange(500) / 80) * rng.uniform(.3, 1), rng.uniform(0, d - .02))
    return out * env(len(out), .3, .6)
def shimmer(d=1.5):
    t = t_(d); return sum(np.sin(2*np.pi*f*t) for f in (1047, 1319, 1568, 2093)) * env(len(t), .4, .6) * .15
fx = np.zeros(N)
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
Sx = lambda wd, f=0, g=.4, d=0: put(fx, stamp(), W(wd, f) - .1 + d, g)
def splashS(d=.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 400, 6000) * np.exp(-t * 7) * 1.2 + lpf(rng.normal(0, 1, len(t)), 300) * np.exp(-t * 12)
def drip():
    t = t_(.15); return np.sin(2*np.pi*(900 + 1200*t/.15)*t) * np.exp(-t * 30)
def firework():
    t = t_(1.2); whs = bpf(rng.normal(0, 1, int(SR * .5)), 2000, 8000) * np.linspace(0, 1, int(SR * .5)) ** 2
    out = np.zeros(int(SR * 1.7)); put(out, whs, 0, .5); put(out, boom(1.2) * .8, .5, 1); put(out, crackle(1.0), .5, 1); return out
def crackle(d=1.0):
    out = np.zeros(int(SR * d))
    for k in range(int(d * 70)): put(out, bpf(rng.normal(0, 1, 300), 2000, 9000) * np.exp(-np.arange(300) / 40) * rng.uniform(.2, 1), rng.uniform(0, d - .01))
    return out
def trumpet(f, d=.5):
    t = t_(d); return lpf(sum(np.sin(2*np.pi*f*k*t) / k ** .9 for k in range(1, 10)), 2500) * env(len(t), .03, .1) * .5
def fanfare(t0, g=.35):
    for k, (s, dd) in enumerate([(7, .18), (7, .18), (12, .5)]): put(fx, trumpet(nf(s), dd + .1), t0 + [0, .2, .4][k], g)
def trumpetE():  # Elefanten-Tröten
    t = t_(.9); f = 420 + 260 * np.sin(np.pi * t / .9); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .4 + np.sin(2*np.pi*np.cumsum(f*2)/SR) * .3
    return bpf(s, 300, 4000) * env(len(t), .05, .25)
def flip():
    return rustle(.35) * .8
def gong(d=2.5):
    t = t_(d); return sum(np.sin(2*np.pi*f*t) * np.exp(-t*dd) * a for f, dd, a in [(110, 1.2, 1), (163, 1.6, .6), (231, 2.2, .4), (347, 3, .25)]) * env(len(t), .01, .4) * .7
def fanfareS():
    out = np.zeros(int(SR * 1.0))
    for k, (s_, dd) in enumerate([(7, .18), (7, .18), (12, .5)]): put(out, trumpet(nf(s_), dd + .1), [0, .2, .4][k], 1)
    return out
def splat(): return squelch() * 1.2

B = bs
def sizzle(d=.8):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 10000) * np.exp(-t * 3) * (1 + .5 * np.sin(2*np.pi*31*t))
def jingle(t0, d=1.2, g=.25): put(fx, sleigh(d), t0, g)
def jingle(t0, d=1.2, g=.25): put(fx, sleigh(d), t0, g)
# Radium: geheimnisvolle Celesta in Moll/Dur, Glühen = Shimmer, Geiger-Knacken, Spannung bei Gefahr, warmes Ende mit Glocken
MEL[:] = [12, 15, 19, 24, 22, 19, 17, 15, 14, 17, 21, 19, 12, 16, 19, 23, 24, 21, 19, 16, 17, 14, 12, 11]
def geiger(d, rate=12):
    out = np.zeros(int(SR * d))
    for k in range(int(d * rate)): put(out, hpf(rng.normal(0, 1, 120), 2000) * np.exp(-np.arange(120) / 15), rng.uniform(0, d - .01), rng.uniform(.5, 1))
    return out
hum = lambda d: (lambda t: (np.sin(2*np.pi*220*t) + .5*np.sin(2*np.pi*331*t) + .3*np.sin(2*np.pi*440*t*1.003)) * env(len(t), .4, .6) * .25)(t_(d))
bsh, bf, bwy, bwk, bc, bn, bp = bs('shed'), bs('found'), bs('why'), bs('work'), bs('craze'), bs('notes'), bs('payoff')
curious(0., W('das', W('Weihnachtsgeschenk')) - .1, bright=1); tension(W('das', W('Weihnachtsgeschenk')) - .1, bsh - .1)
curious(bsh - .1, bf - .1); curious(bf - .1, bwy - .1, bright=1)
tension(bwy - .1, W('Das', bwy) - .1); curious(W('Das', bwy) - .1, bwk - .1, bright=1)
curious(bwk - .1, W('Die', bwk + 3) - .1, march=1); tension(W('Die', bwk + 3) - .1, bc - .1)
curious(bc - .1, W('Dass') - .1, bright=1); tension(W('Dass') - .1, W('Marie', bc) - .1)
for k in range(int((bn - W('Marie', bc)) / 1.7)): put(mus, strings([nf(c) for c in [(-3, 0, 4), (5, 9, 12), (0, 4, 7), (7, 11, 14)][k % 4]], 2.0), W('Marie', bc) - .1 + k * 1.7, .6)
tension(bn - .1, W('Lesen') - .1); tension(W('Lesen') - .1, bp - .1)
curious(bp - .1, W('Maries') - .1); curious(W('Maries') - .1, DUR - 1.9, bright=1)
for c in (0, 4, 7, 12): put(mus, bell(nf(c + 12), 2.2), DUR - 1.9, .5)
# hook
put(fx, twinkle(6, 2200), W('128'), .3); jingle(W('Weihnachtsgeschenk') - .1, 1.0, .25); Sx('Weihnachtsgeschenk', 0, .3)
wh(W('das', W('Weihnachtsgeschenk'))); put(fx, riser(.7), W('strahlt') - .7, .35); put(fx, shimmer(1.6), W('strahlt'), .6); put(fx, hum(1.5), W('strahlt'), .5); put(fx, geiger(1.2, 25), W('Wortwörtlich') - .1, .5); put(fx, boom(1.2), W('Wortwörtlich'), .45)
# shed
wh(bsh); put(fx, wind(2.0), bsh, .3); put(fx, bubbles(1.4), W('Curie'), .3); Sx('Schuppen', 0, .3)
wh(W('An', bsh)); put(fx, thud(.4), W('Erz', bsh), .4); put(fx, geiger(1.4, 14), W('stärker', bsh) - .2, .45); put(fx, boing(.5, 220), W('dürfte'), .25)
# found
wh(bf); put(fx, flip(), W('26') + .1, .4); put(fx, scribble(1.2), W('Dezember'), .3); Sx('1898', 0, .4)
wh(W('melden')); put(fx, crowd(1.4), W('Akademie'), .25); put(fx, gong(1.8), W('Element') - .05, .35)
wh(W('900-mal')); put(fx, riser(.6), W('900-mal') - .4, .3); put(fx, boom(1.0), W('900-mal') + .1, .45); put(fx, gasp() if 'gasp' in dir() else ding(), W('Uran'), .25)
wh(W('Sein', bf)); put(fx, shimmer(1.5), W('Radium', bf) - .1, .45); put(fx, bell(nf(19), 1.6), W('Radium', bf), .3); put(fx, applause(1.8), W('Radium', bf) + .2, .3)
# why
wh(bwy); put(fx, boing(.6, 220), W('weißt') + .3, .25); put(fx, hum(2.0), W('Dunkeln'), .4)
wh(W('Radium-Atome')); put(fx, geiger(3.2, 18), W('zerfallen', bwy), .4); put(fx, whoosh(.4, 800, 5000), W('schleudern'), .35); put(fx, pop(), W('Energie') + .1, .35)
wh(W('Das', bwy)); put(fx, shimmer(2.0), W('Luft'), .45); put(fx, hum(2.0), W('Salz'), .4)
wh(W('Marie', bwy)); put(fx, twinkle(10, 1800), W('Feenlichter', bwy) - .2, .4)
# work
wh(bwk); put(fx, ding(), W('Zehntel'), .25); put(fx, thud(.6), W('Tonne'), .6); put(fx, boom(.8), W('Tonne'), .3)
wh(W('Drei')); put(fx, bubbles(1.4), W('Drei'), .35); [put(fx, flip(), W('Jahre', W('Drei')) + k * .12, .2) for k in range(5)]
wh(W('Die', bwk + 3)); put(fx, rustle(.5), W('trägt'), .3); put(fx, geiger(1.5, 20), W('Kitteltasche'), .45); put(fx, heart(), W('Kitteltasche') + .2, .45)
# craze
wh(bc); [put(fx, pop(), W(x), .3) for x in ('Wasser', 'Seife', 'Schokolade', 'Zahnpasta')]; put(fx, register(), W('Zahnpasta') + .3, .25)
wh(W('Als', bc)); fanfare(W('Wundermittel') - .05, .3); put(fx, cheer(1.2), W('Wundermittel') + .2, .25)
wh(W('Dass')); put(fx, riser(.7), W('krank') - .7, .3); put(fx, alarm(1.0), W('krank'), .25); put(fx, boom(1.2), W('krank'), .45)
put(fx, whoosh(.8, 200, 1500), W('Marie', bc) - .1, .15)
# notes
wh(bn); put(fx, geiger(1.8, 22), W('Strahlen', bn) - .1, .5); Sx('Strahlen', bn, .3)
wh(W('Sie', bn)); put(fx, clank(), W('Bleikisten'), .45); put(fx, thud(.5), W('Bleikisten') + .05, .4)
wh(W('Wer', bn)); put(fx, step(), W('Wer', bn) + .2, .3); put(fx, step(), W('öffnen'), .3); put(fx, crinkle(.6), W('Schutzkleidung'), .3); put(fx, scribble(.8), W('unterschreiben'), .35)
wh(W('Lesen')); put(fx, stamp(), W('Gefahr') - .05, .55); put(fx, boom(1.0), W('Gefahr'), .4)
# payoff
wh(bp); put(fx, riser(.8), W('1600') - .8, .3); Sx('1600', 0, .45); put(fx, geiger(1.5, 10), W('Hälfte'), .3)
wh(W('Also', bp)); jingle(W('Lichterkette') - .1, .8, .2); put(fx, creak(.8, 120), W('Keller') - .2, .3); put(fx, snap(), W('Keller') + .2, .35)
wh(W('Maries')); put(fx, shimmer(2.2), W('Feenlichter', bp), .5); put(fx, twinkle(8, 2000), W('weiter', bp) - .2, .45); put(fx, hum(2.0), W('leuchten', bp), .35)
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

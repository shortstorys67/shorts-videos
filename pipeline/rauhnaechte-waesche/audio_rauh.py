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
# Rauhnächte: geheimnisvolle Celesta-Melodie in Moll-Färbung, Sturm/Geister-Heulen bei der Wilden Jagd, warme Glocken beim Räuchern, verspielt am Ende
MEL[:] = [16, 19, 21, 19, 16, 14, 12, 14, 16, 21, 24, 21, 19, 17, 16, 14, 12, 16, 19, 23, 21, 19, 16, 14]
tW, tSh, tSm, tG, tL, tT, tP = bs('why'), bs('sheet'), bs('smoke'), bs('gap'), bs('los'), bs('today'), bs('payoff')
def howl(d=1.6, f0=520):
    t = t_(d); f = f0 + 160 * np.sin(2*np.pi*.7*t) + 80 * np.sin(2*np.pi*2.1*t)
    s = np.sin(2*np.pi*np.cumsum(f)/SR) + .3*np.sin(2*np.pi*np.cumsum(f*1.5)/SR)
    return lpf(s + bpf(rng.normal(0, 1, len(t)), 400, 1500) * .3, 1600) * env(len(t), .4, .6) * .45
def flap(d=1.0):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * (np.abs(np.sin(2*np.pi*6*t)) ** 3) * env(len(t), .05, .2)
curious(0., W('Bloß') - .1); tension(W('Bloß') - .1, tW - .1)
curious(tW - .1, W('In', tW) - .1); tension(W('In', tW) - .1, W('Wer', tW) - .1); curious(W('Wer', tW) - .1, tSh - .1)
tension(tSh - .1, tSm - .1); curious(tSm - .1, tG - .1, bright=1); curious(tG - .1, tL - .1); curious(tL - .1, tT - .1, bright=1)
curious(tT - .1, tP - .1, bright=1, march=1); tension(tP - .1, W('Aber', tP) - .1); curious(W('Aber', tP) - .1, DUR - 1.9, bright=1)
for c in (0, 4, 7, 12): put(mus, bell(nf(c + 12), 2.2), DUR - 1.9, .5)
# hook
put(fx, wind(4.0), 0, .25); put(fx, bell(nf(7), 1.8), W('Rauhnächte'), .3); put(fx, twinkle(6, 2200), W('Rauhnächte') + .2, .3)
wh(W('Und')); put(fx, flap(.8), W('strenge'), .3); put(fx, riser(.8), W('keine') - .8, .3); put(fx, boom(1.2), W('keine'), .5); Sx('keine', 0, .45)
# why
wh(tW); put(fx, boing(.6, 220), W('Weißt') + .3, .3)
wh(W('In', tW)); put(fx, wind(4.5), W('In', tW), .45); put(fx, howl(2.0, 480), W('rast') - .1, .5); put(fx, thunder(2.0), W('Wilde'), .5)
wh(W('Ein', tW)); put(fx, howl(1.8, 600), W('Toten'), .4); put(fx, riser(.9), W('Wotan') - .9, .35); put(fx, thunder(2.2), W('Wotan'), .6); put(fx, boom(1.3), W('Wotan'), .45)
wh(W('Wer', tW)); put(fx, creak(1.0, 120), W('drinnen'), .35); put(fx, howl(1.4, 700), W('Fenster') - .2, .25)
# sheet
wh(tSh); put(fx, wind(3.0), tSh, .35); put(fx, flap(2.0), W('Laken') - .2, .4); put(fx, howl(1.2, 560), W('Geist', tSh), .35); put(fx, snap(), W('verfangen'), .45)
wh(W('Schlimmer')); put(fx, riser(.8), W('nimmt') - .8, .3); put(fx, whoosh(.9, 200, 4000), W('nimmt'), .6); put(fx, flap(1.2), W('nimmt'), .4)
wh(W('Als', tSh)); put(fx, gong(2.4), W('Leichentuch') - .05, .45); put(fx, boom(1.4), W('Leichentuch'), .5); put(fx, heart(), W('Haus', tSh), .4)
# smoke
wh(tSm); put(fx, ding(), W('leer'), .35); wh(W('Stattdessen')); put(fx, sizzle(1.2), W('räucherten'), .35); put(fx, hiss(1.5), W('räucherten') + .3, .2)
put(fx, shimmer(1.5), W('Weihrauch') - .2, .4); wh(W('Vielleicht')); put(fx, boing(.5, 300), W('Name'), .3); Sx('Rauchnächte', 0, .4)
# gap
wh(tG); put(fx, boing(.6, 200), W('genau'), .3); wh(W('Mondmonate') - .3); put(fx, shimmer(1.4), W('Mondmonate'), .4); Sx('354', 0, .4)
wh(W('Das', tG)); put(fx, twinkle(6, 2400), W('Sonnenjahr'), .3); put(fx, riser(.7), W('elf', tG) - .7, .3); Sx('elf', tG, .45)
wh(W('Diese', tG)); put(fx, beep(.12, 880), W('Lücke'), .3); put(fx, beep(.12, 880), W('Lücke') + .25, .3); put(fx, bell(nf(12), 1.6), W('zwischen', tG), .35)
# los
wh(tL); [put(fx, flip(), W('jede', tL) + k * .12, .25) for k in range(12)]; Sx('Monat', tL, .35)
wh(W('Schien')); put(fx, shimmer(1.5), W('Sonne', tL) - .1, .45); put(fx, cheer(1.2), W('gut', tL), .25)
# today
wh(tT); put(fx, twinkle(8, 2000), W('Comeback') - .1, .35); Sx('Comeback', 0, .35)
wh(W('Seit')); [put(fx, thud(.3), W('2007') + k * .1, .15) for k in range(14)]; put(fx, riser(.8), W('verzehnfacht') - .8, .3); Sx('verzehnfacht', 0, .4)
wh(W('Dazu', tT)); put(fx, sizzle(.8), W('Räuchersets'), .25); put(fx, flip(), W('Orakelkarten'), .4); put(fx, pop(), W('TikTok'), .4)
# payoff
wh(tP); put(fx, boing(.6, 180), W('unsicher'), .35)
wh(W('Aber', tP)); put(fx, riser(.8), W('keine', tP) - .8, .3); put(fx, stamp(), W('keine', tP) - .05, .5); put(fx, boom(1.0), W('keine', tP), .35)
wh(W('Nur', tP)); put(fx, howl(1.0, 650), W('Geist', tP), .2); put(fx, riser(.8), W('Faulheit') - .8, .3); put(fx, boom(1.2), W('Faulheit'), .45); Sx('Faulheit', 0, .45); put(fx, cheer(1.6), W('Faulheit') + .2, .3)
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

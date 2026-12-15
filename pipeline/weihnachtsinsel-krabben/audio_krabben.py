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
# Teil A: tropischer Calypso in C-Dur (Marimba-Ostinato, Steel-Drum-Akzente, Shaker, Bass).
# Teil B ("Dann kam ein Feind" bis "Rettung"): Spannung in a-Moll mit Drone + Herzschlag.
# Teil C (ab "Rettung"): heller Calypso in F/C, Finale.
def marimba(f, d=.35):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .25*np.sin(2*np.pi*f*4*t)*np.exp(-t*30) + .1*np.sin(2*np.pi*f*10*t)*np.exp(-t*60)
    return s * np.exp(-t * 9) * env(len(t), .002, .05)
def steel(f, d=.6):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*4) + .3*np.sin(2*np.pi*f*3.02*t)*np.exp(-t*7) + .2*np.sin(2*np.pi*f*4.1*t)*np.exp(-t*10)
    return s * np.exp(-t * 4) * env(len(t), .003, .1) * .6
def shaker(d=.09):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 6000, 14000) * env(len(t), .02, .05)
mus = np.zeros(N)
E = .2
tB0 = W('Dann', bs('ants')); tC0 = W('Rettung')
PROG = [(0, [0, 4, 7]), (5, [5, 9, 12]), (7, [7, 11, 14]), (0, [0, 4, 7])]          # C F G C
MINP = [(-3, [-3, 0, 4]), (-7, [-7, -3, 0]), (-8, [-8, -4, -1]), (-5, [-5, -1, 2])]  # Am F E G
PAT = [0, 1, 2, 1, 2, 1, 0, 2]
LEAD = [12, 16, 19, 16, 17, 21, 19, 14, 12, 16, 19, 24, 19, 17, 16, 12]
def partA(t0, END, bright=0):
    i = 0
    while t0 < END:
        root, ch = PROG[i % 4]
        for k in range(8):
            tt = t0 + k * E
            if tt >= END: break
            put(mus, marimba(nf(ch[PAT[k]] + 12)), tt, .32)
            put(mus, shaker(), tt + (E * .5 if k % 2 else 0), .1)
            if k in (0, 3, 5): put(mus, bass(nf(root - 12), .3), tt, .5)
        if i % 2 == 1 or bright:
            for k in range(4):
                tt = t0 + k * 2 * E
                if tt < END: put(mus, steel(nf(LEAD[(i * 4 + k) % 16] + 12), .5), tt + E, .18 + .06 * bright)
        put(mus, kick(), t0, .25); put(mus, kick(), t0 + 4 * E, .22)
        put(mus, strings([nf(c) for c in ch], 8 * E + .4), t0, .2)
        t0 += 8 * E; i += 1
    return t0
def partB(t0, END):
    while t0 < END:
        for root, ch in MINP:
            if t0 >= END: break
            for k in range(6):
                tt = t0 + k * E
                if tt < END: put(mus, marimba(nf(ch[[0, 2, 1, 2, 0, 1][k]] + 12), .3), tt, .22)
            put(mus, drone(6 * E + .4, nf(root - 24)), t0, .45); put(mus, strings([nf(c) for c in ch], 6 * E + .4), t0, .45)
            put(mus, heart(), t0, .4)
            t0 += 6 * E
    return t0
partA(0., tB0 - .1); partB(tB0 - .1, tC0 - .1); partA(tC0 - .1, DUR - 2.0, bright=1)
for c in (0, 4, 7, 12): put(mus, steel(nf(c + 12), 2.0), DUR - 1.9, .5)

# ---------------- SFX ----------------
def scuttle(d, dens=60):  # viele kleine Krabbenbeine-Klicks
    out = np.zeros(int(SR * d))
    for k in range(int(d * dens)):
        n = 220; s = bpf(rng.normal(0, 1, n), 2500, 9000) * np.exp(-np.arange(n) / 25); put(out, s * rng.uniform(.2, 1), rng.uniform(0, d - .01))
    return out
def rainn(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 800, 9000) * env(len(t), .6, .8) * .5
def waves(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 700) * (.5 + .5 * np.sin(2*np.pi*.25*t)**2) * env(len(t), .5, .8) * 1.5
def gull():
    t = t_(.5); f = 1800 - 900 * t / .5; return np.sin(2*np.pi*np.cumsum(f)/SR) * env(len(t), .03, .2) * .3
def horn():
    t = t_(.5); return lpf(np.sign(np.sin(2*np.pi*415*t)) + np.sign(np.sin(2*np.pi*520*t)), 2500) * env(len(t), .01, .08) * .25
def bar_clank():
    t = t_(.4); return (np.sin(2*np.pi*620*t) + .6*np.sin(2*np.pi*1580*t)) * np.exp(-t*12) * .5
def buzz(d):
    t = t_(d); f = 230 + 15 * np.sin(2*np.pi*3*t); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * (.6 + .4*np.sin(2*np.pi*38*t)); return lpf(s, 3000) * env(len(t), .1, .2) * .25
def spray(d=.6):
    t = t_(d); return hpf(rng.normal(0, 1, len(t)), 3000) * env(len(t), .02, .2) * .6
def creakship(d=1.2):
    return creak(d, 90)
def gulp():
    t = t_(.25); f = 300 - 200 * t / .25; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t*10)
def snapclaw():
    t = t_(.08); return bpf(rng.normal(0, 1, len(t)), 2000, 7000) * np.exp(-t * 80) * 1.2
fx = np.zeros(N)
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
# hook
put(fx, horn(), W('Straßen') - .3, .35); put(fx, bar_clank(), W('gesperrt'), .5); put(fx, stamp(), W('gesperrt'), .4)
wh(W('Für')); put(fx, scuttle(2.2, 160), W('Für'), .6); put(fx, riser(.6), W('Millionen') - .6, .3); put(fx, boom(1.2), W('Millionen'), .5); put(fx, stamp(), W('hundert'), .4)
# name
wh(bs('name')); put(fx, waves(6), bs('name'), .35); put(fx, ding(), W('Weihnachtsinsel'), .35); put(fx, sleigh(1.0), W('Weihnachtsinsel'), .1)
wh(W('weil')); put(fx, creakship(1.4), W('weil') + .2, .3); put(fx, gull(), W('Kapitän'), .3); put(fx, stamp(), W('Weihnachtstag'), .4)
wh(W('an', bs('name') + 3)); put(fx, boing(.6, 200), W('vorbeisegelte'), .3); put(fx, gull(), W('vorbeisegelte') + .5, .25)
# forest
wh(bs('forest')); [put(fx, pop(), W('Krabben', bs('forest')) - .3 + i * .15, .2) for i in range(4)]; put(fx, stamp(), W('Regenwald') - .2, .35)
wh(W('In', bs('forest'))); put(fx, hiss(1.2), W('Sonne'), .25); put(fx, stamp(), W('austrocknen'), .4); put(fx, boing(.4, 300), W('austrocknen') + .3, .25)
# rain
wh(bs('rain')); put(fx, rainn(7.0), W('Regen') - .8, .5); put(fx, thud(.6), W('Regen'), .3); put(fx, stamp(), W('Regen'), .45)
wh(W('laufen', bs('rain'))); put(fx, scuttle(5.0, 140), W('laufen', bs('rain')), .7); put(fx, stamp(), W('Meer', bs('rain')) - .15, .35)
wh(W('Über')); put(fx, horn(), W('Straßen', bs('rain')) + .1, .3); put(fx, stamp(), W('Gärten') - .1, .35)
wh(W('sogar')); put(fx, scrape(), W('Häuser') - .2, .3); put(fx, stamp(), W('Häuser'), .4)
wh(W('Die', bs('rain') + 4)); put(fx, clank(), W('baut'), .35); put(fx, clank(), W('baut') + .3, .3); put(fx, stamp(), W('Brücken'), .4); put(fx, scuttle(1.5, 60), W('Brücken'), .4)
# moon
wh(bs('moon')); put(fx, waves(7.5), bs('moon'), .4); put(fx, scuttle(1.5, 80), bs('moon'), .4)
wh(W('Der', bs('moon'))); put(fx, riser(.6), W('Mond', bs('moon')) - .6, .25); put(fx, celesta(nf(19), 1.5), W('Mond', bs('moon')), .4); put(fx, stamp(), W('Termin') - .1, .4)
wh(W('Die', bs('moon') + 2.5)); put(fx, stamp(), W('Sonnenaufgang') - .1, .35)
wh(W('bei', bs('moon'))); put(fx, waves(2.0), W('ablaufender'), .5); put(fx, stamp(), W('ablaufender'), .35)
# eggs
wh(bs('eggs')); put(fx, waves(6.5), bs('eggs'), .3); put(fx, riser(.7), W('hunderttausend') - .7, .3); [put(fx, pop(), W('hunderttausend') + i * .08, .15) for i in range(9)]; put(fx, ding(), W('hunderttausend') + .7, .35)
wh(W('Rund')); put(fx, ding(), W('Wochen'), .25); put(fx, stamp(), W('Höhle') - .1, .35)
wh(W('dann', bs('eggs'))); [put(fx, snapclaw(), W('schüttelt') + i * .05, .3) for i in range(10)]; put(fx, bubbles(1.4), W('schüttelt') + .1, .35); put(fx, squelch(), W('Wellen'), .4); put(fx, stamp(), W('Wellen') - .1, .35)
# babies
wh(bs('babies')); put(fx, waves(8.0), bs('babies'), .3); put(fx, scuttle(2.0, 120), W('winzige') - .3, .35); put(fx, stamp(), W('winzige'), .35)
wh(W('fünf')); put(fx, squeak(), W('Millimeter', bs('babies')), .3); put(fx, stamp(), W('Millimeter', bs('babies')) - .1, .4)
wh(W('Meist')); put(fx, squelch(), W('keine') - .9, .3); put(fx, gulp(), W('keine') - .1, .5); put(fx, stamp(), W('keine') - .1, .4)
wh(W('Aber')); put(fx, scuttle(2.5, 220), W('Strand', bs('babies')) - .6, .6); put(fx, riser(.6), W('rot') - .6, .3); put(fx, boom(1.0), W('rot'), .4); put(fx, cheer(1.2), W('rot') + .1, .25)
# ants
put(fx, boom(1.4), W('Feind'), .55); put(fx, stamp(), W('Gelbe') - .1, .45); put(fx, scuttle(2.0, 90), W('Gelbe'), .4)
wh(W('Ihre')); put(fx, spray(.7), W('Säure') - .1, .5); put(fx, spray(.6), W('Säure') + .2, .4); put(fx, boom(1.2), W('getötet'), .45); put(fx, stamp(), W('Millionen', bs('ants')) - .1, .4)
# wasp
wh(bs('wasp')); put(fx, rustle(.6), W('Giftköder') - .3, .4); put(fx, stamp(), W('Giftköder') - .1, .45); [put(fx, pop(), W('Giftköder') + .2 + i * .1, .2) for i in range(4)]
wh(W('eine', bs('wasp'))); put(fx, buzz(2.4), W('Wespe') - .3, .5); put(fx, ding(), W('Wespe'), .3); put(fx, stamp(), W('Malaysia') - .1, .35)
wh(W('Sie', bs('wasp'))); put(fx, buzz(1.5), W('Sie', bs('wasp')), .35); [put(fx, pop(), W('Schildläuse') + i * .12, .25) for i in range(6)]; put(fx, stamp(), W('Zuckersaft') - .1, .35); put(fx, boing(.5, 220), W('Ameisen', bs('wasp')) + .2, .3)
wh(W('Heute')); put(fx, scuttle(2.0, 160), W('Heute'), .6); put(fx, riser(.6), W('Millionen', bs('wasp')) - .6, .3); put(fx, boom(1.0), W('Millionen', bs('wasp')), .4); put(fx, cheer(1.4), W('Millionen', bs('wasp')) + .1, .3)
# payoff
wh(bs('payoff')); put(fx, waves(2.6), bs('payoff'), .35); put(fx, creakship(1.2), bs('payoff') + .2, .3); put(fx, gull(), W('vorbei', bs('payoff')), .3); put(fx, stamp(), W('vorbei', bs('payoff')) - .2, .35)
wh(W('Für', bs('payoff'))); put(fx, scuttle(3.5, 120), W('Für', bs('payoff')), .5); put(fx, horn(), W('hält') - .2, .25); put(fx, stamp(), W('ganze', bs('payoff')) - .1, .45); put(fx, sleigh(1.6), W('Insel', bs('payoff')), .2); put(fx, ding(), W('Insel', bs('payoff')) + .2, .3)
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

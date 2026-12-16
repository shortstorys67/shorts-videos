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
# Teil A: geheimnisvolle Sternen-Musik in d-Moll (Celesta-Arpeggien, Streicher, leise Schellen, Bass).
# Teil B ("Doch Herodes starb" bis Ende "verrechnet"): Spannung mit Drone + Herzschlag.
# Teil C (ab "Historiker"): heller in D-Dur mit Glocken, Finale.
mus = np.zeros(N)
E = .22
tB0 = bs('roots'); tC0 = W('Ende')
MIN = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (0, [0, 4, 7]), (-3, [-3, 1, 4])]      # Dm Bb C A
MAJ = [(2, [2, 6, 9]), (7, [7, 11, 14]), (-1, [-1, 2, 6]), (9, [9, 13, 16])]    # D G Hm A
ARP = [0, 1, 2, 1, 2, 1]
LEADM = [14, 17, 21, 17, 22, 21, 17, 14, 12, 16, 19, 16, 13, 16, 21, 16]
LEADJ = [14, 18, 21, 18, 19, 23, 26, 23, 18, 21, 26, 21, 21, 25, 28, 25]
def bell(f, d=1.6):
    t = t_(d); s = sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) * a for m, dd, a in [(1, 2.2, 1), (2.76, 4, .4), (5.4, 7, .25), (.5, 1.5, .3)])
    return s * env(len(t), .002, .2) * .4
def part(t0, END, prog, lead, bright=0):
    i = 0
    while t0 < END:
        root, ch = prog[i % 4]
        for k in range(6):
            tt = t0 + k * E
            if tt >= END: break
            put(mus, celesta(nf(ch[ARP[k]] + 12), .8), tt, .22 + .05 * bright)
            if bright: put(fx_dummy, np.zeros(1), 0)
        put(mus, bass(nf(root - 12), .6), t0, .5); put(mus, bass(nf(root - 12), .5), t0 + 3 * E, .35)
        put(mus, strings([nf(c) for c in ch], 6 * E + .5), t0, .35)
        for k in range(3):
            tt = t0 + k * 2 * E
            if tt < END and (i % 2 or bright): put(mus, celesta(nf(lead[(i * 3 + k) % 16] + 12), 1.0), tt, .28)
        if bright: put(mus, sleigh(6 * E), t0, .05)
        if i % 2 == 0: put(mus, bell(nf(root + 12)), t0, .12 + .1 * bright)
        t0 += 6 * E; i += 1
    return t0
fx_dummy = np.zeros(10)
def partB(t0, END):
    while t0 < END:
        for root, ch in MIN:
            if t0 >= END: break
            put(mus, drone(6 * E + .4, nf(root - 24)), t0, .5); put(mus, strings([nf(c) for c in ch], 6 * E + .4), t0, .45); put(mus, heart(), t0, .45)
            for k in range(3):
                tt = t0 + k * 2 * E
                if tt < END: put(mus, celesta(nf(ch[k % 3] + 12), .6), tt, .14)
            t0 += 6 * E
    return t0
part(0., tB0 - .1, MIN, LEADM); partB(tB0 - .1, tC0 - .1); part(tC0 - .1, DUR - 2.2, MAJ, LEADJ, bright=1)
for c in (2, 6, 9, 14): put(mus, bell(nf(c + 12), 2.2), DUR - 2.1, .5)

# ---------------- SFX # ---------------- SFX ----------------
def twinkle(n=6, f0=2400):
    out = np.zeros(int(SR * (n * .07 + .6)))
    for k in range(n): put(out, celesta(f0 * 2 ** (k / 6), .5), k * .07, .5)
    return out
def siren(d=2.0):
    t = t_(d); f = np.where((t % 1.0) < .5, 440, 585); ph = np.cumsum(f) / SR
    return lpf(np.sign(np.sin(2 * np.pi * ph)) * .5 + np.sin(2 * np.pi * ph) * .5, 2500) * env(len(t), .05, .3) * .6
def slide(d=.6):  # Rutschen auf Eis
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 7000) * np.exp(-((t - d / 2) / (d / 3)) ** 2) * .7
def shake(d=1.0):
    out = np.zeros(int(SR * d))
    for k in range(int(d / .11)): put(out, tamb(.08), k * .11, .7 if k % 2 else 1)
    return out
def drip():
    t = t_(.18); f = 900 + 1400 * t / .18; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 25)
fx = np.zeros(N)
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
S = lambda wd, f=0, g=.4, d=0: put(fx, stamp(), W(wd, f) - .1 + d, g)
# hook
put(fx, wind(5.5), 0, .3); put(fx, slide(.8), .4, .4); put(fx, slide(.7), 1.6, .35); put(fx, boom(1.0), W('Eisbahn'), .5); S('Eisbahn', 0, .45)
wh(W('Und')); put(fx, riser(.6), W('niemand') - .6, .3); put(fx, boom(1.0), W('Salz'), .45); S('niemand', 0, .5)
# ice
wh(bs('ice')); put(fx, slide(.9), W('spiegelglatt') - .5, .5); put(fx, thud(.5), W('spiegelglatt') + .15, .6); put(fx, boing(.5, 160), W('spiegelglatt') + .35, .25); S('spiegelglatt', 0, .45)
put(fx, siren(2.4), W('Feuerwehr') - .3, .3); put(fx, riser(.9), W('3000') - .9, .3); S('3000', 0, .5); put(fx, ding(), W('Sturz-Einsätze'), .25)
wh(W('mehr', bs('ice'))); put(fx, riser(.6), W('doppelt') - .6, .3); put(fx, boom(1.2), W('doppelt'), .5); S('doppelt', 0, .5)
# senate
wh(bs('senate')); put(fx, page := rustle(.4), W('30', bs('senate')), .4); S('30', bs('senate'), .4); put(fx, scribble(.6), W('erlaubt') - .2, .4); put(fx, ding(), W('Senat', bs('senate')), .3); S('Senat', bs('senate'), .45)
wh(W('Sogar')); put(fx, shake(1.0), W('Speisesalz'), .5); S('Speisesalz', 0, .35); put(fx, shake(.8), W('Spülmaschinensalz'), .5); put(fx, twinkle(5, 2200), W('Spülmaschinensalz'), .25); S('Spülmaschinensalz', 0, .4)
# court
wh(W('Doch')); put(fx, rustle(.4), W('klagt') - .1, .35); S('Naturschutzverband', 0, .4)
wh(W('Vier')); put(fx, riser(.5), W('kippt') - .5, .3); put(fx, gavel(), W('kippt'), .7); put(fx, gavel(), W('kippt') + .25, .5); put(fx, boom(1.1), W('kippt'), .4); S('kippt', 0, .5); put(fx, scribble(.4), W('kippt') + .1, .35); S('keine', 0, .35)
# why
wh(bs('why')); put(fx, wind(2.0), bs('why'), .2); [put(fx, pop(), W('verboten') - .1 + i * .25, .2) for i in range(3)]
wh(W('Erst')); put(fx, shake(1.0), W('Erst'), .45); put(fx, ding(), W('wirkt'), .3); S('wirkt', 0, .45)
wh(W('Salz', bs('why') + 3)); [put(fx, pop(), W('Salz', bs('why') + 3) + .2 + i * .15, .2) for i in range(6)]; put(fx, twinkle(6, 1800), W('Wasserfilm'), .25); S('hindert', 0, .35)
wh(W('Allerdings')); put(fx, wind(2.5), W('Allerdings'), .4); put(fx, whoosh(.9, 1500, 200), W('minus') - .2, .35); S('minus', 0, .45); put(fx, boing(.5, 120), W('zehn') + .3, .25)
# roots
wh(bs('roots')); put(fx, squelch(), W('Problem'), .35); put(fx, riser(.5), W('später', bs('roots')) - .5, .25); S('später', bs('roots'), .4)
wh(W('Schmelzwasser')); [put(fx, drip(), W('Schmelzwasser') + .1 + i * .3, .3) for i in range(6)]; S('Boden', 0, .35)
wh(W('Wurzeln')); put(fx, glug(), W('nehmen'), .4); put(fx, glug(), W('auf') , .35); put(fx, boom(.9), W('kaum'), .35); S('kaum', 0, .45)
wh(W('Er', bs('roots'))); put(fx, boom(1.3), W('verdurstet'), .5); put(fx, squelch(), W('Matsch'), .4); S('Matsch', 0, .45)
# summer
wh(bs('summer')); put(fx, twinkle(5, 1600), bs('summer'), .2); S('braune', 0, .4); put(fx, rustle(1.2), W('früher'), .4); S('früher', 0, .35)
wh(W('Und', bs('summer'))); put(fx, wind(1.5), W('jeden'), .25); [put(fx, pop(), W('jeden') + i * .45, .3) for i in range(3)]; S('neues', 0, .4)
# fine
wh(bs('fine')); put(fx, scribble(.6), W('drohen'), .4); put(fx, riser(.7), W('10.000') - .7, .35); put(fx, register(), W('10.000'), .45); put(fx, coins(10), W('10.000') + .1, .4); S('10.000', 0, .5)
# law
wh(bs('law')); put(fx, rustle(.4), W('Februar'), .3); put(fx, cheer(1.2), W('Gesetz', bs('law')) - .1, .2); S('Gesetz', bs('law'), .45)
wh(W('Bei')); put(fx, slide(.6), W('extremem'), .35); put(fx, ding(), W('künftig'), .25); S('künftig', 0, .4)
# payoff
wh(bs('payoff')); [put(fx, beep(.04, 1400), bs('payoff') + .05 + i * .09, .15) for i in range(9)]; put(fx, twinkle(8, 2400), W('Darf-Frage'), .3); S('meistgegoogelte', 0, .45)
wh(W('Antwort')); put(fx, boing(.6, 240), W('manchmal'), .35); S('jetzt', 0, .45)
wh(W('Das', bs('payoff') + 4)); put(fx, rustle(.3), W('Winter', bs('payoff') + 4) - .25, .5); put(fx, riser(1.0), W('Winter', bs('payoff') + 4) - 1.0, .4); put(fx, boom(1.5), W('Winter', bs('payoff') + 4), .55); put(fx, wind(2.5), W('Winter', bs('payoff') + 4), .5); S('Winter', bs('payoff') + 4, .5); put(fx, slide(.8), W('Winter', bs('payoff') + 4) + .4, .35)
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

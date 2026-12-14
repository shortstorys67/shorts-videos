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
# Teil A: fröhliches Weihnachts-Zupf-Ostinato in G-Dur (Laden 1917).
# Teil B (Kundensturm bis "Ersatz"): Spannung in e-Moll mit Drones + Herzschlag.
# Teil C (ab "bunt"): G-Dur mit Celesta + Schellen, Finale mit Glocken.
mus = np.zeros(N)
E = .2
tB0 = W('Doch'); tC0 = W('bunt')
PROG = [(7, [7, 11, 14]), (4, [4, 7, 11]), (0, [0, 4, 7]), (2, [2, 6, 9])]        # G Em C D
PROGM = [(4, [4, 7, 11]), (0, [0, 4, 7]), (9, [9, 12, 16]), (11, [11, 15, 18])]   # Em C Am B
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
def major(t0, END, bells=True, drums=True):
    while t0 < END:
        for ci, (root, ch) in enumerate(PROG):
            bt = t0
            if bt >= END: break
            for k in range(8):
                tt = bt + k * E
                if tt >= END: break
                put(mus, pluck(nf(ch[ARP[k]] + 12), .35, .6), tt, .3)
            put(mus, celesta(nf(ch[2] + 12 + (12 if ci % 2 else 0)), 1.0), bt, .14)
            put(mus, bass(nf(root - 12), 1.6), bt, .55)
            put(mus, strings([nf(c) for c in ch], 8 * E + .5), bt, .5)
            if bells: put(mus, sleigh(min(8 * E, END - bt)), bt, .05)
            if drums:
                for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .2)
            t0 += 8 * E
    return t0
def minor(t0, END):
    while t0 < END:
        for root, ch in PROGM:
            if t0 >= END: break
            for k in range(8):
                tt = t0 + k * E
                if tt >= END: break
                put(mus, pluck(nf(ch[[0, 1, 2, 1][k % 4]] + 12), .25, .4), tt, .24)
            put(mus, drone(8 * E + .4, nf(root - 24)), t0, .35); put(mus, strings([nf(c) for c in ch], 8 * E + .4), t0, .5)
            for k in (0, 4): put(mus, kick(), t0 + k * E, .3)
            t0 += 8 * E
    return t0
major(0., tB0 - .1, bells=True)
minor(tB0 - .1, tC0 - .1)
major(tC0 - .1, DUR - 2.4)
for c in (7, 11, 14, 19): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)

# ---------------- SFX ----------------
put(fx, wind(DUR), 0, .02)
# hook
put(fx, rustle(.8), .15, .35); put(fx, ding(), W('Geschenkpapier'), .2)
wh(W('weil')); put(fx, riser(.6), W('ausgegangen') - .6, .3); put(fx, boom(1.2), W('ausgegangen'), .45); put(fx, stamp(), W('ausgegangen'), .45)
# before
put(fx, rustle(.5), W('braunes') - .1, .35); put(fx, stamp(), W('braunes'), .3)
wh(W('Zeitung') - .2); put(fx, crinkle(.5), W('Zeitung'), .4); put(fx, rustle(.4), W('Stoff'), .3); put(fx, stamp(), W('Stoff'), .35)
wh(W('Hübsch')); put(fx, boing(.5, 220), W('selten'), .3); put(fx, stamp(), W('selten'), .35)
# shop
wh(bs('shop')); [put(fx, step(), bs('shop') + .3 + i * .33, .18) for i in range(7)]; put(fx, stamp(), W('1917'), .3)
wh(W('Zwei')); put(fx, doorbell(), W('Zwei') + .1, .35); put(fx, stamp(), W('Hall'), .35)
wh(W('Für')); [put(fx, rustle(.3), W(x) - .05, .3) for x in ('Rot', 'Grün', 'Weiß')]; put(fx, stamp(), W('Seidenpapier', bs('shop')), .3)
# sold
wh(bs('sold')); put(fx, doorbell(), W('stürmen') - .3, .3); put(fx, cheer(1.4), W('stürmen') - .1, .35); [put(fx, step(), W('stürmen') + i * .12, .3) for i in range(10)]; put(fx, stamp(), W('stürmen'), .4)
wh(W('Das', bs('sold'))); put(fx, riser(.5), W('ausverkauft', bs('sold')) - .5, .3); put(fx, boom(1.3), W('ausverkauft', bs('sold')), .5); put(fx, stamp(), W('ausverkauft', bs('sold')), .5)
# search
wh(bs('search')); [put(fx, step(), bs('search') + .2 + i * .4, .2) for i in range(5)]; put(fx, creak(.8), W('Lager'), .25); put(fx, stamp(), W('Lager'), .35)
put(fx, scrape(), W('Ersatz'), .3); put(fx, heart(), W('Ersatz') + .3, .35)
wh(W('Und', bs('search'))); put(fx, crinkle(.7), W('bunt') - .2, .4); put(fx, ding(), W('bunt'), .3); put(fx, stamp(), W('Frankreich'), .35)
wh(W('Eigentlich')); put(fx, rustle(.5), W('Eigentlich') + .3, .3); put(fx, stamp(), W('Briefumschlägen'), .35)
# sell
wh(bs('sell')); put(fx, rustle(.4), W('Kasse') - .2, .3); put(fx, register(), W('Cent'), .4); put(fx, stamp(), W('Zehn'), .35)
wh(W('Nach', bs('sell'))); [put(fx, rustle(.25), W('Nach', bs('sell')) + .2 + i * .3, .25) for i in range(5)]; put(fx, register(), W('weg') - .1, .35); put(fx, stamp(), W('weg'), .5)
# next
wh(bs('next')); put(fx, register(), W('Wieder'), .3); put(fx, stamp(), W('Wieder'), .45)
wh(W('Also')); put(fx, pressthump(2.6, 2.5), W('Also') + .2, .35); put(fx, stamp(), W('eigenes'), .4)
wh(W('Heute', bs('next'))); put(fx, coins(10), W('Milliardengeschäft') - .2, .45); put(fx, riser(.6), W('Milliardengeschäft') - .6, .25); put(fx, stamp(), W('Milliardengeschäft'), .45)
# why
wh(bs('why')); put(fx, boing(.5, 260), W('Weißt'), .3); put(fx, crinkle(.6), W('glänzendes'), .35); put(fx, stamp(), W('Altpapier'), .4)
wh(W('Beim')); put(fx, bubbles(1.6), W('Fasern') - .2, .4); put(fx, glug(), W('Wasser'), .4); put(fx, stamp(), W('Wasser'), .35)
wh(W('Bei', bs('why'))); put(fx, bubbles(.8), W('Bei', bs('why')) + .1, .3); put(fx, boom(1.0), W('klappt'), .4); put(fx, stamp(), W('klappt'), .45)
wh(W('Der', bs('why'))); put(fx, tear(.4), W('Ecke') - .05, .7); put(fx, stamp(), W('Reiß'), .4)
wh(W('Fasert')); put(fx, tear(.3), W('Fasert'), .4); put(fx, ding(), W('Papier', W('Fasert')), .3); put(fx, stamp(), W('Papier', W('Fasert')), .4)
wh(W('Glänzt')); put(fx, crinkle(.5), W('Glänzt'), .45); put(fx, lid(), W('Restmüll'), .5); put(fx, stamp(), W('Restmüll'), .45)
# today
wh(bs('today')); put(fx, lid(), W('Deutschland'), .3); put(fx, riser(.7), W('Prozent') - .7, .3); put(fx, boom(1.2), W('Prozent'), .4); put(fx, stamp(), W('zwanzig') - .3, .4); put(fx, crinkle(1.0), W('Müll'), .35)
# payoff
wh(bs('payoff')); put(fx, rustle(.6), W('Erfunden') + .2, .3); put(fx, ding(), W('ausging'), .3); put(fx, stamp(), W('ausging'), .4)
wh(W('Heute', bs('payoff'))); put(fx, riser(.8), W('Tonne') - .8, .3); put(fx, lid(), W('Tonne'), .6); put(fx, boom(1.4), W('Tonne'), .5); put(fx, crinkle(1.2), W('Tonne'), .4); put(fx, stamp(), W('Platz'), .45); put(fx, cheer(1.4), W('Tonne') + .4, .25)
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

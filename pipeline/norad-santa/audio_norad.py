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

# ---------------- Musik (eigene Komposition, synthetisiert) ----------------
# Teil A (Hook bis "Militär"): d-Moll Spannungs-Ostinato, tiefe Drones, Herzschlag, Radar-Pings.
# Teil B (ab "Ho, ho, ho"): G-Dur Weihnachts-Walzer mit Celesta, Schellen, Zupf-Ostinato; Finale mit Glocken.
mus = np.zeros(N)
E = .2
tB = W('Ho', bs('play'))
# Teil A
t0 = 0.
PROG_A = [(2, [2, 5, 9]), (10, [-2, 2, 5]), (7, [7, 10, 14]), (9, [9, 13, 16])]   # Dm Bb Gm A
while t0 < tB - .2:
    for root, ch in PROG_A:
        if t0 >= tB - .2: break
        for k in range(8):
            tt = t0 + k * E
            if tt >= tB - .2: break
            put(mus, pluck(nf(ch[[0, 1, 2, 1][k % 4]] + 12), .25, .4), tt, .22)
        put(mus, drone(8 * E + .4, nf(root - 24)), t0, .35)
        put(mus, strings([nf(c) for c in ch], 8 * E + .4), t0, .55)
        for k in (0, 4): put(mus, kick(), t0 + k * E, .3)
        t0 += 8 * E
# Teil B
PROG = [(7, [7, 11, 14]), (4, [4, 7, 11]), (0, [0, 4, 7]), (2, [2, 6, 9])]        # G Em C D
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
t0 = tB; END = DUR - 2.4
while t0 < END:
    for ci, (root, ch) in enumerate(PROG):
        bt = t0
        if bt >= END: break
        for k in range(8):
            tt = bt + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[ARP[k]] + 12), .35, .6), tt, .3)
        put(mus, celesta(nf(ch[2] + 12 + (12 if ci % 2 else 0)), 1.0), bt, .16); put(mus, celesta(nf(ch[1] + 24), .8), bt + 4 * E, .1)
        put(mus, bass(nf(root - 12), 1.6), bt, .55)
        put(mus, strings([nf(c) for c in ch], 8 * E + .5), bt, .6)
        put(mus, sleigh(8 * E), bt, .05)
        for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .22)
        if bs('payoff') <= bt: put(mus, snare(), bt + 4 * E, .08)
        t0 += 8 * E
for c in (7, 11, 14, 19): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)

# ---------------- SFX ----------------
put(fx, wind(DUR), 0, .025)
# hook
put(fx, dial(), .2, .3); put(fx, ding(), W('Weihnachtsmann'), .2)
wh(W('Und')); put(fx, bell_ring(1.4), W('geheimen') - .2, .35); put(fx, riser(.6), W('Luftverteidigung') - .6, .3); put(fx, boom(1.4), W('Luftverteidigung'), .5); put(fx, stamp(), W('Luftverteidigung'), .45); put(fx, alarm(1.0), W('Luftverteidigung'), .12)
# cold
wh(bs('cold')); [put(fx, step(), bs('cold') + .3 + i * .33, .2) for i in range(7)]; put(fx, stamp(), W('1955'), .3); put(fx, boom(1.0), W('Krieg'), .35); put(fx, stamp(), W('Krieg'), .4)
wh(W('In')); [put(fx, radar_ping(), W('In') + i * 1.0, .2) for i in range(3)]
wh(W('Sie', bs('cold'))); put(fx, drone(1.6, 50), W('Bomber') - .2, .3); put(fx, heart(), W('Bomber'), .4); put(fx, stamp(), W('Bomber'), .4)
# phone
wh(bs('phone')); put(fx, ding(), W('rotes'), .25); put(fx, stamp(), W('rotes'), .4)
wh(W('Die', bs('phone'))); put(fx, clank(), W('wenige') - .3, .3); put(fx, stamp(), W('wenige') - .3, .4)
wh(W('Wenn')); put(fx, heart(), W('Wenn') + .2, .4); put(fx, heart(), W('Wenn') + .8, .4); put(fx, boom(1.0), W('ernst'), .4); put(fx, stamp(), W('ernst'), .45)
# ring
put(fx, bell_ring(2.0), W('klingelt', bs('ring')) - .15, .55); put(fx, stamp(), W('klingelt', bs('ring')), .35); put(fx, pickup(), W('reißt'), .6); put(fx, whoosh(.3, 800, 4000), W('reißt') - .1, .3)
wh(W('Eine', bs('ring'))); put(fx, staticn(1.8), W('Eine', bs('ring')), .15); put(fx, celesta(nf(28), 1.2), W('Bist'), .3)
# why
wh(bs('why')); put(fx, boing(.5, 260), W('Weißt'), .3)
wh(W('Ein', bs('why'))); put(fx, scrape(), W('Anzeige'), .3); put(fx, ding(), W('Ruf'), .3)
wh(W('Doch')); put(fx, bell_ring(.8), W('Militär') - .4, .3); put(fx, boom(1.2), W('Militär'), .45); put(fx, stamp(), W('Militär'), .45)
wh(W('Druckfehler')); put(fx, boing(.4, 300), W('Druckfehler'), .25); put(fx, boing(.4, 220), W('verwählt'), .25); put(fx, stamp(), W('unklar') - .2, .35)
# play
wh(bs('play')); put(fx, thud(.5), W('wütend'), .45); put(fx, hiss(.9), W('wütend'), .2); put(fx, stamp(), W('wütend'), .45)
wh(W('Dann', bs('play'))); [put(fx, ho(), W(x, bs('play')), .5) for x in ('Ho', 'ho')]; put(fx, sleigh(1.0), W('Ho', bs('play')), .2)
wh(W('Und', bs('play'))); [put(fx, bell_ring(.6), W('Und', bs('play')) + i * .3, .18) for i in range(4)]; put(fx, stamp(), W('Kinder', bs('play')), .35)
wh(W('Also')); put(fx, pop(), W('Weihnachtsmann', W('Also')), .3); put(fx, pop(), W('Weihnachtsmann', W('Also')) + .25, .3)
# sleigh
wh(bs('sleigh')); put(fx, scribble(1.6), W('Schlitten', bs('sleigh')) - .3, .35); put(fx, sleigh(1.5), W('acht'), .2); put(fx, stamp(), W('acht'), .35)
wh(W('Shoup', W('Luftlagekarte'))); put(fx, dial(), W('Shoup', W('Luftlagekarte')) + .1, .3); put(fx, stamp(), W('Radio'), .35)
wh(W('Wir')); put(fx, staticn(1.6), W('Wir'), .15); put(fx, riser(.7), W('Flugobjekt') - .7, .3); put(fx, boom(1.2), W('Flugobjekt'), .4); put(fx, stamp(), W('Flugobjekt'), .45)
wh(W('Sieht')); put(fx, sleigh(2.0), W('Sieht'), .35); put(fx, ding(), W('Schlitten', W('Sieht')), .35); put(fx, stamp(), W('Schlitten', W('Sieht')), .4)
# norad
wh(bs('norad')); put(fx, stamp(), W('1958'), .3); put(fx, ding(), W('NORAD'), .3); put(fx, stamp(), W('NORAD'), .4)
wh(W('Die', bs('norad'))); put(fx, stamp(), W('bleibt'), .4)
# today
wh(bs('today')); put(fx, cheer(1.2), W('tausend', bs('today')), .25); put(fx, stamp(), W('tausend', bs('today')), .35)
wh(W('Zuletzt')); [put(fx, bell_ring(.5), W('Zuletzt') + .2 + i * .25, .12) for i in range(8)]; put(fx, riser(.8), W('dreihundertachtzigtausend') - .2, .25); put(fx, register(), W('Anrufe'), .3); put(fx, stamp(), W('dreihundertachtzigtausend'), .4)
# payoff
wh(bs('payoff')); [put(fx, radar_ping(), bs('payoff') + .2 + i * .9, .2) for i in range(3)]; put(fx, drone(1.8, 50), W('Angriffen') - .2, .25); put(fx, stamp(), W('Angriffen'), .35)
wh(W('Jetzt')); put(fx, alarm(.9), W('Eindringling'), .15); put(fx, boom(1.2), W('Eindringling'), .45); put(fx, stamp(), W('Eindringling'), .45); put(fx, sleigh(1.6), W('Nordpol'), .3)
wh(W('Und', bs('payoff'))); put(fx, cheer(1.6), W('freuen') - .2, .4); put(fx, ding(), W('freuen'), .35); put(fx, stamp(), W('freuen'), .45)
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

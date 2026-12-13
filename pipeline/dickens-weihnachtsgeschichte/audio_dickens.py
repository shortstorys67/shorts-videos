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

# ---------------- Musik: eigene viktorianische Weihnachts-Miniatur (selbst komponiert, synthetisiert):
# G-Dur Walzer-Gefühl mit Zupf-Ostinato, Celesta, Streichern, Schellen; a-Moll-Passage bei Raubdruck/Prozess; G-Dur am Ende ----------------
mus = np.zeros(N)
E = .22
PROG = [(7, [7, 11, 14]), (4, [4, 7, 11]), (0, [0, 4, 7]), (2, [2, 6, 9])]        # G Em C D
PROG_M = [(9, [9, 12, 16]), (5, [5, 9, 12]), (2, [2, 5, 9]), (4, [4, 8, 11])]     # Am F Dm E
MEL = [14, 12, 11, 9, 11, 14, 19, 18]
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
tM0 = bs('pirate'); tM1 = bs('legacy')
t0 = .0; END = DUR - 2.4; bar = 0
while t0 < END:
    prog = PROG_M if tM0 <= t0 < tM1 else PROG
    for ci, (root, ch) in enumerate(prog):
        bt = t0
        if bt >= END: break
        for k in range(8):
            tt = bt + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[ARP[k]] + 12), .35, .6), tt, .3)
        if t0 >= bs('broke'):
            put(mus, celesta(nf(ch[2] + 12 + (12 if ci % 2 else 0)), 1.0), bt, .16); put(mus, celesta(nf(ch[1] + 24), .8), bt + 4 * E, .1)
        put(mus, bass(nf(root - 12), 1.6), bt, .55)
        put(mus, strings([nf(c) for c in ch], 8 * E + .5), bt, .7)
        if (bs('sale') <= bt < bs('why')) or (bs('payoff') <= bt) or (bs('luxury') <= bt < bs('sale')):
            put(mus, sleigh(8 * E), bt, .05)
            for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .25)
        if tM0 <= bt < tM1:
            for k in range(0, 8, 4): put(mus, kick(), bt + k * E, .3)
            put(mus, snare(), bt + 4 * E, .12)
        t0 += 8 * E; bar += 1
for c in (7, 11, 14, 19): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)

put(fx, wind(DUR), 0, .03)
W2 = lambda w, a=0: W(w, a)
# hook
put(fx, sleigh(2.0), 0, .12); put(fx, ding(), W('Weihnachtsgeschichte'), .25); put(fx, coins(1), W('Geld'), .4); put(fx, stamp(), W('Geld'), .4)
wh(W('Dafür')); put(fx, gavel(), W('Ärger'), .5); put(fx, boom(1.0), W('Ärger'), .45); put(fx, stamp(), W('Ärger'), .45)
# broke
wh(bs('broke')); [put(fx, step(), bs('broke') + .3 + i * .33, .2) for i in range(8)]; put(fx, stamp(), W('1843'), .3); put(fx, coins(2), W('Kasse'), .3); put(fx, stamp(), W('Kasse'), .4)
wh(W('Sein')); put(fx, scrape(), W('Roman'), .25); put(fx, boing(.7, 150), W('schlecht'), .4); put(fx, stamp(), W('schlecht'), .45)
wh(W('das', bs('broke'))); put(fx, pop(), W('Kind'), .4); put(fx, stamp(), W('Kind'), .35)
# idea
wh(bs('idea')); put(fx, creak(.9, 120), W('besucht'), .25); put(fx, heart(), W('Lumpen'), .4); put(fx, stamp(), W('Lumpen'), .4)
wh(W('Da')); put(fx, riser(.5), W('Idee') - .5, .3); put(fx, ding(), W('Idee'), .4); put(fx, stamp(), W('Idee'), .45)
wh(W('eine', W('Idee'))); put(fx, drone(2.2, 52), W('Geistergeschichte'), .3); put(fx, hiss(1.2), W('Geistergeschichte'), .12); put(fx, coins(3), W('Geizhals'), .3); put(fx, boom(1.0), W('Scrooge'), .4); put(fx, stamp(), W('Scrooge'), .45)
# write
wh(bs('write')); put(fx, scribble(1.6), bs('write') + .1, .35); [put(fx, whoosh(.3, 1500, 5000), bs('write') + .3 + i * .35, .12) for i in range(5)]; put(fx, stamp(), W('Wochen'), .4)
wh(W('hofft')); put(fx, coins(8), W('tausend') - .1, .35); put(fx, stamp(), W('tausend'), .45)
# luxury
wh(bs('luxury')); put(fx, pressthump(2.4, 2.0), bs('luxury'), .25); put(fx, coins(2), W('selbst'), .35); put(fx, stamp(), W('selbst'), .4)
wh(W('Goldprägung')); put(fx, ding(), W('Goldprägung'), .3); put(fx, ding(), W('Goldschnitt'), .3); put(fx, pop(), W('handkolorierte'), .35)
wh(W('Preis')); put(fx, register(), W('Schilling'), .35); put(fx, stamp(), W('fünf'), .3)
# sale
wh(bs('sale')); put(fx, ding(), W('Dezember'), .2); put(fx, stamp(), W('1843', bs('sale')), .3)
wh(W('Sechstausend')); put(fx, cheer(1.6), W('ausverkauft') - .3, .35); put(fx, register(), W('ausverkauft'), .35); put(fx, boom(1.2), W('ausverkauft'), .35); put(fx, stamp(), W('ausverkauft'), .45)
wh(W('Es', bs('sale'))); put(fx, pressthump(1.8, 3.5), W('Es', bs('sale')), .25)
# why
wh(bs('why')); put(fx, boing(.5, 260), W('Weißt'), .3)
wh(W('Der', bs('why'))); put(fx, squelch(), W('fraß'), .4); put(fx, coins(6), W('Gewinn') - .2, .3); put(fx, boom(1.0), W('Gewinn'), .4); put(fx, stamp(), W('Gewinn'), .45)
wh(W('Statt')); put(fx, scrape(), W('Statt') + .3, .3); put(fx, boing(.8, 140), W('zweihundert'), .4); put(fx, stamp(), W('zweihundert'), .45)
# pirate
wh(bs('pirate')); [put(fx, step(), bs('pirate') + .2 + i * .22, .18) for i in range(9)]; put(fx, stamp(), W('1844'), .3)
wh(W('Ein', bs('pirate'))); put(fx, pressthump(1.9, 4.0), W('Ein', bs('pirate')), .3); put(fx, stamp(), W('nach', bs('pirate')), .45)
wh(W('Fast')); put(fx, pop(), W('Wort'), .3); put(fx, coins(1), W('Spottpreis'), .35); put(fx, stamp(), W('Spottpreis'), .4)
# court
wh(bs('court')); put(fx, gavel(), W('gewinnt'), .5); put(fx, gavel(), W('gewinnt') + .22, .4); put(fx, cheer(1.0), W('gewinnt'), .3); put(fx, stamp(), W('gewinnt'), .4)
wh(W('Doch')); put(fx, boing(.7, 200), W('Pleite'), .4); put(fx, stamp(), W('Pleite'), .45)
wh(W('Prozesskosten')); put(fx, heart(), W('Prozesskosten') + .3, .4); put(fx, riser(.5), W('siebenhundert') - .5, .3); put(fx, boom(1.6), W('siebenhundert'), .5); put(fx, coins(8), W('siebenhundert'), .3); put(fx, stamp(), W('siebenhundert'), .5)
# legacy
wh(bs('legacy')); put(fx, drill(1.4), bs('legacy') + .2, .15); put(fx, stamp(), W('hundert', bs('legacy')), .35)
wh(W('Gerade')); put(fx, ding(), W('Kino'), .3); put(fx, stamp(), W('Kino'), .4)
# payoff
wh(bs('payoff')); put(fx, coins(10), W('großzügig'), .35); put(fx, cheer(1.2), W('großzügig'), .3); put(fx, stamp(), W('großzügig'), .4)
wh(W('Und', bs('payoff'))); put(fx, boing(.5, 240), W('Autor', bs('payoff')), .3); put(fx, stamp(), W('gelernt'), .3)
put(fx, coins(7), W('draufzahlen'), .35); put(fx, boing(.9, 130), W('draufzahlen'), .45); put(fx, stamp(), W('draufzahlen'), .55)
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

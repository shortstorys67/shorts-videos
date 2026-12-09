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
# ---------------- music: eigene Walzer-Miniatur in a-Moll -> C-Dur (Celesta, Zupf, Pizzicato), selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
mus = np.zeros(N)
# 3/4-Takt, 8 Takte je Phrase: Melodie (Halbtöne über C4, Dauer in Vierteln)
MEL = [[(9,2),(12,1)], [(11,2),(9,1)], [(7,2),(4,1)], [(9,3)], [(5,2),(9,1)], [(8,2),(11,1)], [(12,1),(11,1),(9,1)], [(9,3)],
       [(12,2),(16,1)], [(14,2),(12,1)], [(11,2),(7,1)], [(12,3)], [(9,2),(12,1)], [(14,2),(11,1)], [(12,1),(11,1),(7,1)], [(12,3)]]
ROOT = [9, 4, 0, 9, 5, 4, 4, 9, 0, 7, 7, 0, 5, 7, 7, 0]; MIN = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]
U = .36
wL = W('Luft'); wK = W('Krieg'); wH = W('Händler', bs('obit'))
dark = [(bs('blast') + 2.5, bs('dynamit')), (wK - .2, wK + 1.4), (wH - .3, bs('will'))]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .15
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(16):
        bt = t0 + bi * 3 * U
        if bt > END: break
        tt = bt; g = gain(bt)
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .3 * g); put(mus, pluck(nf(semi), d * U + .3, .6), tt, .14 * g)
            tt += d * U
        r = ROOT[bi]; third = 3 if MIN[bi] else 4
        put(mus, pizz(nf(r - 24)), bt, .55 * g)
        for k in (1, 2): put(mus, pluck(nf(r + third - 12), .2, .4), bt + k * U, .13 * g); put(mus, pluck(nf(r + 7 - 12), .2, .4), bt + k * U, .1 * g)
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .05 * g)
        put(mus, tamb(), bt + U, .04 * g)
        if wK - 3 <= bt < wK + 1:
            for k in range(3): put(mus, snare(.12), bt + k * U, .18)
            put(mus, kick(.25), bt, .3)
    t0 += 48 * U
for c in (9, 12, 16, 21): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.3, .35)
put(mus, glassbell(nf(33), 2.4), DUR - 2.3, .3)
for a, b in dark: put(mus, drone(b - a, 41), a, .5)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def rustle():
    t = t_(.4); return bpf(rng.normal(0, 1, len(t)), 2000, 8000) * np.sin(np.pi * t / .4) ** 2 * (.5 + .5 * np.sin(2*np.pi*23*t))
def quack():
    t = t_(.28); f = 520 - 260 * t / .28; s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .5; return bpf(s, 600, 3000) * np.sin(np.pi * t / .28) ** .5 * 1.4
def fanfare(t0, g=.25):
    for i, f in enumerate([392, 523, 659, 784]): put(fx, lpf(sum(np.sin(2*np.pi*f*k*t_(.4 if i < 3 else .9)) / k ** .9 for k in range(1, 9)), 2200) * env(int(SR*(.4 if i < 3 else .9)), .03, .1) * .5, t0 + i * .15, g)
def hiss(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 3000, 9000) * (.6 + .4 * np.sin(2*np.pi*14*t))
# hook
put(fx, rustle(), W('Zeitung') - .05, .35); put(fx, riser(.6), W('Nachruf') - .6, .2); put(fx, stamp(), W('Nachruf'), .45); put(fx, boing(.5, 240), W('Nachruf') + .3, .25)
put(fx, whoosh(.5), W('Das') - .1, .25); put(fx, ding(), W('1888'), .22); put(fx, stamp(), W('Schweden'), .35)
put(fx, whoosh(.6), W('Und') - .1, .25); shimmer(W('berühmteste'), .25); fanfare(W('Preis'), .22)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('10', bs('why')), .4)
put(fx, whoosh(.6, 150, 1500), W('Es', bs('why')) - .1, .25); put(fx, glassbell(nf(21), 2.0), W('Todestag'), .3)
put(fx, whoosh(.5), W('Und', bs('why')) - .1, .25); put(fx, hiss(1.2), W('Sprengstoff-Erfinder') - .3, .25); put(fx, stamp(), W('Sprengstoff-Erfinder'), .45)
# blast
put(fx, whoosh(.6), bs('blast') - .1, .3); put(fx, glug(), W('Öl', bs('blast')), .3); put(fx, clank(), W('Stoß'), .3); put(fx, stamp(), W('Stoß'), .4)
put(fx, whoosh(.5), W('1864') - .1, .25); put(fx, riser(1.0), wL - 1.0, .3); put(fx, boom(1.8), wL, .9); put(fx, thud(), wL, .5); put(fx, stamp(), wL + .05, .3)
put(fx, wind(3.0), W('Fünf') - .2, .25); put(fx, heart(), W('Emil') - .1, .3)
# dynamit
put(fx, whoosh(.6), bs('dynamit') - .1, .3); put(fx, glug(), W('mischt'), .3); put(fx, squelch(), W('Erde'), .3)
put(fx, whoosh(.5), W('1867') - .1, .25); put(fx, hiss(1.2), W('Patent'), .25); put(fx, stamp(), W('Dynamit'), .45); shimmer(W('Dynamit'), .2)
put(fx, whoosh(.5), W('Für', bs('dynamit')) - .1, .25); put(fx, boom(1.0), W('Tunnel'), .45); put(fx, boom(1.0), W('Bergwerke'), .45)
put(fx, boom(1.6), wK, .8); put(fx, stamp(), wK, .35)
put(fx, whoosh(.5), W('Am', bs('dynamit')) - .1, .25)
for i in range(10): put(fx, clink(2400 + i * 60), W('90') + i * .1, .2)
put(fx, stamp(), W('90'), .4)
# obit
put(fx, whoosh(.7, 200, 2500), bs('obit') - .1, .3); put(fx, glassbell(nf(16), 1.8), W('Ludvig'), .25)
put(fx, whoosh(.5), W('Doch', bs('obit')) - .1, .25); put(fx, boing(.5, 200), W('verwechseln'), .3); put(fx, stamp(), W('verwechseln'), .4)
put(fx, rustle(), W('Alfreds') - .1, .35); put(fx, stamp(), W('Tod', bs('obit')), .4)
put(fx, whoosh(.6, 150, 1500), W('Eine', bs('obit')) - .1, .25); put(fx, riser(.8), wH - .8, .25); put(fx, boom(1.4), wH, .6); put(fx, heart(), wH + .5, .35); put(fx, stamp(), W('tot', bs('obit')), .4)
# will
put(fx, whoosh(.6), bs('will') - .1, .3); put(fx, scrape(), W('unterschreibt'), .3); put(fx, scrape(), W('unterschreibt') + .35, .25); put(fx, stamp(), W('heimlich'), .35)
put(fx, whoosh(.5), W('94') - .1, .25); put(fx, riser(.7), W('94') - .2, .2); put(fx, ding(), W('94') + .6, .25)
for i in range(8): put(fx, clink(2600 + i * 40), W('Preise', bs('will')) + i * .18, .15)
for k in ['Physik', 'Chemie', 'Medizin', 'Literatur', 'Frieden']: put(fx, pop(), W(k), .35)
shimmer(W('Frieden'), .25)
# family
put(fx, whoosh(.6), bs('family') - .1, .3); put(fx, stamp(), W('entsetzt'), .45); put(fx, boing(.6, 150), W('entsetzt') + .2, .3)
put(fx, whoosh(.5), W('Doch', bs('family')) - .1, .25); put(fx, ding(), W('26'), .25); put(fx, stamp(), W('durch'), .45); shimmer(W('durch'), .2)
put(fx, whoosh(.6), W('1901') - .1, .25); fanfare(W('ersten', bs('family')) - .1, .3); shimmer(W('ersten', bs('family')), .25)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, rustle(), bs('payoff') + .2, .3); put(fx, boing(.5, 260), W('Händler', bs('payoff')), .2)
put(fx, whoosh(.6), W('Den', bs('payoff')) - .1, .25)
for i in range(6): put(fx, rustle(), W('niemand') + i * .15, .2)
put(fx, stamp(), W('gefunden'), .45); put(fx, boing(.6, 140), W('gefunden') + .2, .3)
put(fx, whoosh(.6), W('Der', W('gefunden')) - .1, .25); put(fx, riser(.8), W('Zeitungsente') - .8, .25); put(fx, quack(), W('Zeitungsente') - .05, .7); put(fx, stamp(), W('Zeitungsente'), .4)
put(fx, quack(), W('zwei') - .05, .6); put(fx, quack(), W('zwei') + .3, .5); put(fx, boing(.7, 180), W('zwei') + .55, .3)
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

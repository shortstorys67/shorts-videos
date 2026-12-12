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
# ---------------- Musik: eigene Weltraum-Miniatur (selbst komponiert, synthetisiert): Pad + Celesta-Arpeggio in C/a-Moll;
# an Heiligabend kurz die gemeinfreie Melodie von „Stille Nacht“ (Franz Xaver Gruber, 1818) auf der Celesta ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .6, .7) * .12
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def beep(d=.12, f=780):
    t = t_(d); return np.sin(2*np.pi*f*t) * env(len(t), .004, .02)
mus = np.zeros(N)
E = .25
PROG = [(-3, [9, 12, 16]), (-7, [5, 9, 12]), (0, [7, 12, 16]), (-5, [7, 11, 14])]   # Am F C G
PROG_UP = [(0, [7, 12, 16]), (-5, [7, 11, 14]), (-3, [9, 12, 16]), (-7, [5, 9, 12])]
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
tLaunch = W('Als'); tRise = W('Oh'); tX0 = bs('xmas'); tX1 = bs('santa')
def g(t):
    if tX0 - .2 <= t < tX1: return .35
    return 1.0
t0 = .0; END = DUR - 2.4
while t0 < END:
    prog = PROG_UP if t0 >= tRise else PROG
    for root, ch in prog:
        bt = t0
        if bt >= END: break
        for k in range(8):
            tt = bt + k * E
            if tt >= END: break
            put(mus, celesta(nf(ch[ARP[k]] + 12), .9), tt, .28 * g(tt))
        put(mus, bass(nf(root - 12), 1.6), bt, .5 * g(bt))
        put(mus, strings([nf(c) for c in ch], 8 * E + .5), bt, (1.0 if bt >= tRise else .75) * g(bt))
        if bs('plan') <= bt < bs('orbit') or bs('rise') <= bt < bs('joke') + 1:
            for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .3)
            put(mus, snare(), bt + 4 * E, .15)
        t0 += 8 * E
# Stille Nacht (gemeinfrei, 1818) – erste zwei Phrasen
SN = [(7, 3), (9, 1), (7, 2), (4, 6), (7, 3), (9, 1), (7, 2), (4, 6)]
tt = tX0 + .1
for p, d in SN:
    put(mus, celesta(nf(p + 12), d * .2 + .6), tt, .55); put(mus, celesta(nf(p), d * .2 + .6), tt, .2); tt += d * .2
put(mus, strings([nf(0), nf(4), nf(7)], tX1 - tX0), tX0, .9)
for c in (0, 4, 7, 12, 16): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)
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
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
# hook
put(fx, drone(4.5, 55), 0, .25); put(fx, stamp(), W('Plan'), .45); put(fx, shutter(), W('Versehen') - .05, .6); put(fx, ding(), W('Versehen'), .3); put(fx, stamp(), W('Versehen'), .4)
wh(W('Es')); put(fx, ding(), W('Heiligabend'), .25)
# plan
wh(bs('plan')); put(fx, stamp(), W('1968'), .35); put(fx, clank(), W('Mondfähre'), .2); put(fx, boing(.6, 160), W('fertig'), .35); put(fx, stamp(), W('fertig'), .5)
wh(W('Doch')); put(fx, whoosh(1.6, 300, 3000), W('Doch') + .2, .25); put(fx, stamp(), W('Sowjets'), .45)
wh(W('Also')); put(fx, stamp(), W('ohne', bs('plan')), .5); put(fx, pop(), W('Fähre'), .4)
# start / launch
wh(bs('start')); put(fx, stamp(), W('21'), .35); [put(fx, step(), bs('start') + .3 + i * .28, .25) for i in range(12)]; put(fx, stamp(), W('Saturn-Fünf-Rakete'), .45)
put(fx, riser(.9), tLaunch - .9, .35); put(fx, boom(2.0), tLaunch, .7); put(fx, rumble(bs('orbit') - tLaunch + .5, 38), tLaunch, 1.0); put(fx, cheer(1.6), W('erste'), .3); put(fx, stamp(), W('Mond', bs('start')), .45)
# orbit
wh(bs('orbit')); put(fx, hiss(2.0), bs('orbit'), .12)
for i in range(10): put(fx, beep(.06, 900 + i * 40), W('Zehnmal') + i * .12, .2)
wh(W('Auftrag')); put(fx, shutter(), W('Krater', bs('orbit')), .4); put(fx, shutter(), W('Krater', bs('orbit')) + .5, .4)
# why
wh(bs('why')); put(fx, boing(.5, 260), W('Weißt'), .3); put(fx, whoosh(.4, 2000, 8000), W('Fotos'), .3); put(fx, boom(1.0), W('niedrigste'), .35); put(fx, stamp(), W('niedrigste'), .5)
wh(W('Dreimal'))
for i in range(3): put(fx, celesta(nf(19 + i * 2), .8), W('Dreimal') + i * .65, .3)
put(fx, boing(.7, 140), W('Keiner', bs('why') + 4), .35); put(fx, stamp(), W('Keiner', bs('why') + 4), .45)
# rise
wh(bs('rise')); put(fx, whoosh(1.4, 200, 2000), W('Kapsel'), .35); put(fx, stamp(), W('dreht'), .35)
put(fx, heart(), W('Plötzlich'), .4); put(fx, heart(), W('Plötzlich') + .7, .4); put(fx, riser(1.4), W('Oh') - 1.0, .35); put(fx, ding(), W('Oh'), .3)
put(fx, boom(1.6), W('Erde', bs('rise')), .45); put(fx, stamp(), W('Da'), .45); put(fx, cheer(.8), W('Erde', bs('rise')), .1)
for c in (12, 16, 19, 24): put(fx, celesta(nf(c + 12), 1.6), W('Erde', bs('rise')) + (c - 12) * .02, .35)
# joke
wh(bs('joke')); put(fx, chirp(), W('Nicht', bs('joke')) - .3, .2); put(fx, boing(.6, 200), W('eingeplant'), .3); put(fx, stamp(), W('eingeplant') + .3, .35)
# film
wh(bs('film')); put(fx, shutter(), W('Bild'), .7); put(fx, snap(), W('Bild') + .05, .4); put(fx, stamp(), W('Schwarzweiß'), .35)
wh(W('Dann')); put(fx, whoosh(.4, 1000, 6000), W('Schnell'), .35); put(fx, pop(), W('Rolle'), .4); put(fx, shutter(), W('Klick'), .9); put(fx, snap(), W('Klick'), .6); put(fx, ding(), W('Klick') + .1, .35); put(fx, stamp(), W('Klick'), .4)
# xmas
wh(bs('xmas'), .2); put(fx, staticn(.4), bs('xmas') + .05, .15); put(fx, chirp(), bs('xmas') + .05, .15); put(fx, stamp(), W('Zuhörerschaft'), .3)
# santa
wh(bs('santa')); put(fx, riser(.8), W('zündet') - .8, .3); put(fx, boom(1.4), W('zündet'), .5); put(fx, rumble(2.4, 45), W('zündet'), .55); put(fx, stamp(), W('Heimreise'), .45)
put(fx, chirp(), W('Lovell', bs('santa')), .25); put(fx, staticn(.3), W('funkt'), .15); put(fx, stamp(), W('Weihnachtsmann'), .45); put(fx, cheer(1.8), W('Weihnachtsmann'), .45)
for i, c in enumerate([12, 16, 19, 24]): put(fx, celesta(nf(c + 12), 1.0), W('Weihnachtsmann') + i * .1, .3)
# famous
wh(bs('famous')); put(fx, ding(), W('Erdaufgang'), .3); put(fx, stamp(), W('Jahrhunderts'), .45)
wh(W('Und', bs('famous'))); put(fx, stamp(), W('wieder'), .4); put(fx, whoosh(1.2, 300, 3000), W('2026'), .25)
# payoff
wh(bs('payoff')); put(fx, stamp(), W('erkunden'), .3); wh(W('Und', bs('payoff')), .25); put(fx, riser(.9), W('Erde', bs('payoff')) - .9, .3); put(fx, boom(1.4), W('Erde', bs('payoff')), .4); put(fx, stamp(), W('Erde', bs('payoff')), .45)
put(fx, whoosh(1.0, 400, 3000), W('Ganz'), .3); put(fx, boing(.8, 170), W('Plan', bs('payoff')), .4)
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

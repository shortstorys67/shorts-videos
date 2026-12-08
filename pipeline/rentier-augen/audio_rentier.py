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
# ---------------- music: eigene Polarnacht-Miniatur in a-Moll/C-Dur (Celesta, Glas, Zupf, Pizzicato), selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
def pad(f, d):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t + m) / m for m in (1, 2, 3)) * env(len(t), .8, 1.0) * (.8 + .2*np.sin(2*np.pi*.4*t))
mus = np.zeros(N)
MEL = [[(9,1),(12,1),(16,2)], [(14,1),(12,1),(11,2)], [(12,1),(11,1),(9,1),(7,1)], [(9,4)],
       [(4,1),(7,1),(9,2)], [(11,1),(12,1),(14,2)], [(12,1),(11,1),(7,1),(11,1)], [(9,4)]]
ROOT = [9, 5, 0, 4, 9, 7, 5, 4]; THIRD = [3, 4, 4, 4, 3, 4, 4, 4]
U = .26
W = wt
wG = W('gefährlich'); wS = W('steigt'); wW = W('Wolfsfell')
dark = [(wG - .2, wG + 1.0), (wS - .3, wS + 1.2), (wW - .2, wW + 1.1)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
drive = (bs('pressure'), bs('effect') + 2)
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * U
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .32 * gain(tt)); put(mus, pluck(nf(semi), d * U + .3, .6), tt, .15 * gain(tt))
            tt += d * U
        r = ROOT[bi]
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pluck(nf(r + THIRD[bi] - 12), .2, .4), bt + k * U, .15 * gain(bt))
        if bi % 2 == 0: put(mus, pad(nf(r - 12), 8 * U + .8), bt, .07 * gain(bt))
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .06 * gain(bt))
        put(mus, tamb(), bt + 2 * U, .05 * gain(bt))
        if drive[0] <= bt < drive[1]:
            for k in range(4): put(mus, kick(.2) if k % 2 == 0 else snare(.1), bt + k * U, .18 * gain(bt))
    t0 += 32 * U
for c in (9, 12, 16, 21): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.3, .35)
put(mus, glassbell(nf(33), 2.4), DUR - 2.3, .3)
def spooky(a, b, f=41):
    put(mus, drone(b - a, f), a, .5); k = 0
    while a + k * .5 < b: put(mus, pizz(nf([9, 8, 9, 7][k % 4] - 24), .45), a + k * .5, .55); k += 1
for a, b in dark: spooky(a, b)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def sleighbells(d=1.5):
    out = np.zeros(int(SR * d))
    for i in range(int(d / .09)): put(out, clink(3000 + rng.uniform(0, 1500)), i * .09 + rng.uniform(0, .02), .5)
    return out
def growl(d=1.0):
    t = t_(d); f = 70 + 15 * np.sin(2*np.pi*6*t); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)); return lpf(s + rng.normal(0, .5, len(t)), 600) * env(len(t), .1, .3)
def crunch():
    t = t_(.12); return lpf(rng.normal(0, 1, len(t)), 2500) * np.exp(-t * 35)
def drip():
    t = t_(.2); f = 600 + 900 * t / .2; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 25)
# hook
put(fx, whoosh(.6), .05, .2); put(fx, boing(.5, 300), W('Augenfarbe'), .25); put(fx, stamp(), W('Augenfarbe'), .4)
put(fx, whoosh(.5), W('Sommer') - .1, .25); shimmer(W('golden'), .25); put(fx, ding(), W('golden'), .2)
put(fx, whoosh(.6, 150, 1500), W('Winter') - .1, .25); put(fx, wind(2.0), W('Winter'), .2); shimmer(W('tiefblau'), .25); put(fx, glassbell(nf(33), 1.2), W('tiefblau'), .25)
put(fx, whoosh(.5), W('Und') - .1, .25); put(fx, riser(.7), wG - .7, .25); put(fx, stamp(), wG, .5); put(fx, boom(1.0), wG, .35)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3)
put(fx, whoosh(.5), W('Im', bs('why')) - .1, .25); put(fx, ding(), W('Uhr'), .25); put(fx, stamp(), W('Uhr'), .35)
put(fx, whoosh(.6, 150, 1500), W('Im', W('Uhr')) - .1, .25); put(fx, wind(3.0), W('Im', W('Uhr')), .25); put(fx, stamp(), W('Polarnacht'), .4); shimmer(W('Polarnacht'), .2)
# mirror
put(fx, whoosh(.6), bs('mirror') - .1, .3); put(fx, pop(), W('Netzhaut'), .25); put(fx, stamp(), W('Spiegel'), .4); shimmer(W('Spiegel'), .25)
put(fx, whoosh(.5), W('Im', bs('mirror') + 2) - .1, .25); put(fx, riser(.6), W('hinaus') - .6, .2); put(fx, stamp(), W('hinaus'), .4)
# research
put(fx, whoosh(.6), bs('research') - .1, .3)
for i in range(6): put(fx, crunch(), bs('research') + .3 + i * .45, .12)
put(fx, pop(), W('Sommer', bs('research')), .2); put(fx, pop(), W('Winter', bs('research')), .2)
put(fx, whoosh(.5), W('staunten') - .1, .25); put(fx, riser(.7), W('blau', bs('research')) - .7, .25); put(fx, stamp(), W('blau', bs('research')), .5); shimmer(W('blau', bs('research')), .3)
# pressure
put(fx, whoosh(.6, 150, 1500), bs('pressure') - .1, .3); put(fx, creak(1.2, 90), W('Pupillen'), .25); put(fx, stamp(), W('offen'), .35)
put(fx, whoosh(.5), W('Flüssigkeit') - .1, .25)
for i in range(5): put(fx, drip(), W('Flüssigkeit') + .2 + i * .3, .2)
put(fx, heart(), W('Druck', bs('pressure')), .4); put(fx, heart(), W('Druck', bs('pressure')) + .6, .4); put(fx, stamp(), wS, .5); put(fx, boom(.9), wS, .35)
put(fx, ding(), W('Star'), .2); put(fx, whoosh(.5), W('Druck', W('Star')) - .1, .25); put(fx, creak(1.0, 130), W('presst'), .3)
put(fx, riser(.7), W('blau', W('Star')) - .7, .25); put(fx, stamp(), W('blau', W('Star')), .5); shimmer(W('blau', W('Star')), .3)
# effect
put(fx, whoosh(.6), bs('effect') - .1, .3); shimmer(W('verstreut'), .2); put(fx, stamp(), W('verstreut'), .35)
put(fx, whoosh(.5), W('Die', bs('effect')) - .1, .25); put(fx, riser(.8), W('tausendmal') - .8, .3); put(fx, stamp(), W('tausendmal'), .5); put(fx, boom(.8), W('tausendmal'), .25)
put(fx, whoosh(.5), W('Preis') - .1, .25); put(fx, boing(.6, 150), W('unschärfer'), .3)
# uv
put(fx, whoosh(.6), bs('uv') - .1, .3); put(fx, riser(.6), W('UV-Licht') - .6, .25); put(fx, stamp(), W('UV-Licht'), .45); shimmer(W('UV-Licht'), .25)
put(fx, whoosh(.5), W('Schnee', bs('uv')) - .1, .25); shimmer(W('90') - .2, .3); put(fx, stamp(), W('90'), .35)
put(fx, whoosh(.5), W('Flechten') - .1, .25)
for i in range(4): put(fx, crunch(), W('Flechten') + i * .25, .2)
put(fx, growl(1.0), wW - .2, .45); put(fx, stamp(), wW, .5); put(fx, boom(.9), wW, .3); put(fx, ding(), W('Flecken'), .25)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, stamp(), W('getarnt'), .3); put(fx, riser(.6), W('Beute') - .6, .25); put(fx, stamp(), W('Beute'), .5); put(fx, growl(.6), W('Beute') + .1, .25)
put(fx, whoosh(.6), W('Und', bs('payoff') + 1) - .1, .3); put(fx, sleighbells(3.0), W('Und', bs('payoff') + 1), .3); put(fx, sleighbells(2.0), W('fliegen'), .3)
put(fx, riser(.6), W('blauen') - .6, .25); put(fx, stamp(), W('blauen'), .5); shimmer(W('blauen'), .3); put(fx, boing(.7, 220), W('Augen', W('blauen')) + .2, .3)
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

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
# ---------------- music: eigene Spieluhr-/Pizzicato-Miniatur in G-Dur (selbst komponiert + synthetisiert) ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)


# eigene Melodie in d-Moll/D-Dur (Seefahrer-Miniatur), selbst komponiert + synthetisiert
MEL = [[(2,1),(5,1),(9,2)], [(7,1),(5,1),(4,2)], [(2,1),(4,1),(5,1),(7,1)], [(9,4)],
       [(10,1),(9,1),(7,1),(5,1)], [(4,1),(5,1),(7,2)], [(5,1),(4,1),(1,1),(4,1)], [(2,4)]]
ROOT = [2, 10, 2, 9, 10, 0, 9, 2]
U = .25
W = wt
wGek = W('geklaut'); wBrech = W('brechen'); wKn = W('Knochen'); wMit = W('mitgenommen'); wFess = W('fesseln'); wMaenner = W('Männer')
dark = [(wGek - .1, wGek + 1.2), (wMaenner - .2, wKn + 1.0), (wMit - .2, wMit + 1.2)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .22
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * U
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .36 * gain(tt))
            tt += d * U
        r = ROOT[bi]; third = 3 if r in (2, 9) else 4
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pizz(nf(r + third - 12), .2), bt + k * U, .22 * gain(bt))
        if bi % 2 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .06 * gain(bt))
        put(mus, tamb(), bt + 2 * U, .05 * gain(bt))
    t0 += 32 * U
for c in (2, 6, 9, 14): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.5, .35)
put(mus, glassbell(nf(26), 2.4), DUR - 2.5, .3)
def spooky(a, b, f=41):
    put(mus, drone(b - a, f), a, .5); k = 0
    while a + k * .5 < b: put(mus, pizz(nf([2, 3, 2, 1][k % 4] - 24), .45), a + k * .5, .55); k += 1
spooky(wGek - .1, wGek + 1.2); spooky(wMaenner - .2, wKn + 1.0, 39); spooky(wMit - .2, wMit + 1.2, 37)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def applause(d):
    s = np.zeros(int(SR * d))
    for i in range(int(d * 60)): put(s, bpf(rng.normal(0, 1, int(SR * .03)), 900, 5000) * np.exp(-np.arange(int(SR*.03))/SR*120), rng.uniform(0, d - .05), rng.uniform(.3, 1))
    return s * env(len(s), .2, .6)
def crack():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 600, 5000) * np.exp(-t * 40) * 2 + np.sin(2*np.pi*160*t) * np.exp(-t*30)
def gull():
    t = t_(.5); f = 1400 - 500 * t / .5 + 120*np.sin(2*np.pi*14*t); return bpf(np.sin(2*np.pi*np.cumsum(f)/SR), 600, 4000) * np.sin(np.pi*t/.5) ** 2
def waveswash(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 700) * (.5 + .5*np.sin(2*np.pi*.35*t)) * env(len(t), .4, .6)
def drip():
    t = t_(.15); f = 900 + 1400 * t / .15; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 30)
def coins(t0, n=8):
    for i in range(n): put(fx, clink(3000 + rng.uniform(0, 1500)), t0 + i * .07 + rng.uniform(0, .03), .25)
def steps(t0, n=8, dt=.2, g=.25):
    for i in range(n): put(fx, step(), t0 + i * dt, g)
put(fx, riser(.8), W('Nikolaus') - .7, .2); put(fx, glassbell(nf(26), 1.2), W('Nikolaus'), .2); shimmer(W('Geschenke'), .2)
put(fx, riser(.5), wGek - .5, .3); put(fx, stamp(), wGek, .55); put(fx, boom(1.0), wGek, .4); steps(wGek - 1.2, 10, .16, .2); put(fx, waveswash(3), W('Dabei'), .2)
put(fx, whoosh(.7, 200, 2000), bs('legend') - .1, .3); put(fx, waveswash(4), bs('legend'), .2); put(fx, gull(), W('Myra') + .3, .15); put(fx, ding(), W('Bischof'), .2)
put(fx, whoosh(.5), W('Legende') - .1, .25); put(fx, boing(.5, 200), W('Mitgift'), .25); put(fx, stamp(), W('Mitgift'), .35)
put(fx, whoosh(.5), W('Nachts') - .1, .25); put(fx, whoosh(.6, 600, 4000), W('wirft'), .3); put(fx, crack(), W('Fenster'), .25); coins(W('Fenster') + .05, 8); shimmer(W('Fenster'), .2)
put(fx, whoosh(.5), W('Daher') - .1, .25); put(fx, stamp(), W('heimlichen'), .45); shimmer(W('heimlichen'), .22)
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('Italien'), .45)
steps(W('Pilger') - .3, 8, .2, .18); coins(W('Geld', bs('why')), 12); put(fx, ding(), W('Ruhm'), .2)
put(fx, whoosh(.5), W('Venedig') - .1, .25); put(fx, waveswash(3), W('Venedig'), .2); put(fx, gull(), W('Markus'), .15); put(fx, ding(), W('Markus'), .2)
put(fx, whoosh(.6), bs('raid') - .1, .3); put(fx, gull(), W('Kaufleute'), .15); put(fx, pop(), W('Chance'), .3); put(fx, ding(), W('Chance') + .05, .2)
put(fx, whoosh(.6, 200, 1800), W('1087') - .2, .3); put(fx, boom(.9), W('1087'), .3); put(fx, waveswash(3.5), W('1087'), .3); put(fx, wind(3), W('Schiffe'), .15)
put(fx, riser(.5), wFess - .5, .25); put(fx, scrape(), wFess, .3); put(fx, creak(.6, 140), wFess + .2, .25)
for i in range(5): put(fx, thud(.4), wBrech + i * .21, .4)
put(fx, crack(), wBrech + .4, .35); put(fx, stamp(), wBrech, .45); put(fx, scrape(), W('Sarg'), .35); put(fx, rumble(1.2), W('Sarg'), .3)
put(fx, riser(.5), wKn - .5, .3); put(fx, stamp(), wKn, .5); put(fx, boom(1.0), wKn, .35); steps(W('tragen'), 10, .14, .22)
put(fx, whoosh(.6), bs('bari') - .1, .3); put(fx, applause(2.0), W('Bari', bs('bari')), .3); put(fx, gull(), W('Mai'), .15)
put(fx, riser(.7), W('Basilika') - .7, .25); put(fx, glassbell(nf(26), 1.4), W('Basilika'), .3); shimmer(W('Basilika'), .22)
put(fx, whoosh(.5), W('Zwölf') - .1, .25); put(fx, pop(), W('Reste'), .3); put(fx, stamp(), W('Reste'), .4)
put(fx, whoosh(.6), bs('science') - .1, .3)
for i in range(12): put(fx, drip(), bs('science') + .3 + i * .55, .25)
put(fx, stamp(), W('feucht'), .4); put(fx, glug(), W('Flüssigkeit'), .3); shimmer(W('Manna'), .22); put(fx, stamp(), W('Manna'), .4)
put(fx, whoosh(.5), W('Analysen') - .1, .25); put(fx, glug(), W('Analysen') + .3, .25); put(fx, stamp(), W('Wasser'), .45); put(fx, bloop(400) if 'bloop' in dir() else pop(), W('Wasser') + .2, .25)
put(fx, whoosh(.5), W('2017') - .1, .25); put(fx, ding(), W('Oxford'), .2); put(fx, riser(.6), W('viertes') - .6, .25); put(fx, stamp(), W('viertes'), .45); shimmer(W('viertes'), .2)
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, wind(3), bs('payoff'), .2); put(fx, stamp(), W('leeres'), .45)
steps(W('Mann') - .1, 6, .3, .15); put(fx, riser(.5), wMit - .5, .3); put(fx, stamp(), wMit, .55); put(fx, boom(1.0), wMit, .35); steps(wMit - .4, 12, .13, .22)
put(fx, pop(), W('Stiefel', bs('payoff')), .25); put(fx, stamp(), W('festhalten'), .5); put(fx, applause(2.2), W('festhalten') + .1, .3); put(fx, boing(.6, 320), W('festhalten') + .3, .25)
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

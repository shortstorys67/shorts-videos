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
# ---------------- music: eigene Celesta-Miniatur in e-Moll (selbst komponiert + synthetisiert) ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
MEL = [[(11,2),(7,1),(11,1)], [(9,1),(6,1),(7,2)], [(4,1),(4,1),(4,1),(3,1)], [(4,4)],
       [(11,1),(12,1),(11,1),(9,1)], [(7,1),(9,1),(6,2)], [(3,1),(6,1),(-1,1),(3,1)], [(4,4)]]
ROOT = [4, 4, 0, 4, 9, 4, -1, 4]
U = .25
wDurch, wMK, wKoepf = wt('durchgefallen'), wt('Mäusekönig'), wt('Köpfen')
wLangw, wHolz, wNie = wt('langweilt'), wt('hölzern'), wt('nie')
wStirbt, wErst = wt('stirbt'), wt('Erst')
wBez = wt('bezahlt', bs('payoff'))
dark = [(wDurch - .1, wDurch + 1.0), (wMK - .3, wKoepf + 1.0), (wt('Publikum') - .2, wHolz + 1.0), (wStirbt - .3, wErst - .1)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
def maj(semi, t): return semi + 1 if (t >= wBez and semi % 12 in (7, 0)) else semi
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * U
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(maj(semi, tt) + 12), d * U + .5), tt, .4 * gain(tt))
            tt += d * U
        r = ROOT[bi]; third = 4 if (bt >= wBez or r == 0) else 3
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pizz(nf(r + third - 12), .2), bt + k * U, .22 * gain(bt))
    t0 += 32 * U
for c in (4, 8, 11, 16): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.5, .35)
put(mus, glassbell(nf(28), 2.4), DUR - 2.5, .3)
def spooky(a, b, f=41):
    put(mus, drone(b - a, f), a, .55); k = 0
    while a + k * .6 < b: put(mus, pizz(nf([4, 5, 4, 3][k % 4] - 24), .5), a + k * .6, .6); k += 1
spooky(wMK - .3, wKoepf + 1.0); spooky(wStirbt - .3, wErst - .1, 37)
put(mus, drone(wHolz + 1.0 - wt('Publikum'), 49), wt('Publikum') - .2, .3)
# ---------------- sfx ----------------
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def page():
    t = t_(.25); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * np.sin(np.pi * t / .25) ** 3
def applause(d):
    s = np.zeros(int(SR * d))
    for i in range(int(d * 60)): put(s, bpf(rng.normal(0, 1, int(SR * .03)), 900, 5000) * np.exp(-np.arange(int(SR*.03))/SR*120), rng.uniform(0, d - .05), rng.uniform(.3, 1))
    return s * env(len(s), .2, .6)
def scratch(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * (.5 + .5 * np.sin(2*np.pi*7*t)) * env(len(t), .03, .1)
def crack():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 600, 5000) * np.exp(-t * 40) * 2 + np.sin(2*np.pi*160*t) * np.exp(-t*30)
def squeaks(t0, n=6):
    for i in range(n): put(fx, squeak(), t0 + i * .13, .25)
def yawn(d=1.3):
    t = t_(d); f = 260 * (1 - .4 * t / d); return lpf(np.sin(2*np.pi*np.cumsum(f)/SR) + .3*rng.normal(0, 1, len(t)), 900) * np.sin(np.pi * t / d) ** 2
def snore(d=1.6):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 300) * (np.sin(2*np.pi*.9*t) > 0) * np.sin(np.pi*t/d) * 1.5
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 3000, 8000) * np.exp(-t * 80)
def tvhum(d):
    t = t_(d); return (np.sin(2*np.pi*60*t)*.3 + bpf(rng.normal(0, 1, len(t)), 2000, 6000)*.2) * env(len(t), .1, .3)
put(fx, riser(.9), wt('Weihnachtsballett') - .7, .2); put(fx, glassbell(nf(28), 1.2), wt('Weihnachtsballett'), .2)
put(fx, applause(1.2), wt('Premiere') - .2, .2)
put(fx, riser(.6), wDurch - .6, .3); put(fx, stamp(), wDurch, .55); put(fx, boom(1.0), wDurch, .4); put(fx, boing(.6, 200), wDurch + .3, .3)
put(fx, whoosh(.5), wt('Heute') - .1, .25)
for i in range(14): put(fx, clink(1800 + rng.uniform(0, 900)), wt('Ballett-Kompanien') + i * .1, .22)
put(fx, stamp(), wt('Rechnungen'), .45); put(fx, ding(), wt('Rechnungen') + .1, .25)
put(fx, whoosh(.7, 200, 2000), bs('hoff') - .1, .3); put(fx, ding(), wt('1816'), .2); put(fx, scratch(1.4), wt('schreibt'), .25); put(fx, page(), wt('Hoffmann'), .35)
put(fx, wind(2.5), wt('düsteres'), .18)
for i in range(3): put(fx, crack(), wt('Nussknacker') + i * .18, .35)
put(fx, riser(.6), wMK - .6, .3); put(fx, boom(1.3), wMK, .5); squeaks(wMK + .2, 7); put(fx, heart(), wKoepf, .35)
for i in range(4): put(fx, clank(), wt('kämpft') + i * .3, .2)
put(fx, boing(.5, 280), wt('Weißt'), .3); put(fx, whoosh(.5), wt('Zarentheater') - .1, .25); put(fx, ding(), wt('Zarentheater'), .2)
put(fx, applause(.8), wt('Ballett', bs('why')), .15)
put(fx, whoosh(.6), wt('Paris') - .1, .25); put(fx, creak(.6, 90), wt('Paris') + .2, .2); put(fx, thud(.4), wt('Instrument') - .05, .3); put(fx, pop(), wt('Instrument'), .3)
put(fx, riser(.5), wt('Celesta') - .5, .25); shimmer(wt('Celesta'), .25)
for i, c in enumerate((16, 19, 23, 28, 23, 19)): put(fx, glassbell(nf(c + 12), 1.0), wt('Glöckchen') + i * .14, .2)
put(fx, whoosh(.5, 200, 1500), wt('Geheimnis') - .4, .3); put(fx, stamp(), wt('Geheimnis'), .5)
put(fx, scratch(1.0), wt('Verleger'), .25); put(fx, page(), wt('Niemand') - .1, .35)
put(fx, creak(.7, 120), wt('Komponist') - .5, .25); put(fx, boing(.5, 300), wt('Komponist'), .25)
put(fx, bpf(rng.normal(0, 1, int(SR * .5)), 3000, 9000) * np.sin(np.pi * np.arange(int(SR*.5))/(SR*.5)) ** 2, wt('zuvorkommen'), .3)
put(fx, whoosh(.6), bs('premiere') - .1, .3); put(fx, ding(), wt('1892'), .2); put(fx, applause(1.5), wt('Premiere', bs('premiere')) - .1, .3)
put(fx, boing(.5, 220), wt('dann'), .3); put(fx, yawn(), wLangw - .1, .4); put(fx, snore(1.6), wLangw + .5, .25)
put(fx, stamp(), wt('schwerfällig'), .45); put(fx, stamp(), wHolz, .5); put(fx, thud(.5), wHolz + .05, .35)
for i in range(int(wErst - wStirbt)): put(fx, tick(), wStirbt + i, .25)
put(fx, riser(.6), wNie - .6, .25); put(fx, boom(1.4), wNie, .45)
put(fx, whoosh(.7, 200, 2000), bs('rescue') - .1, .3); put(fx, ding(), wt('1944'), .2); put(fx, applause(1.6), wt('Amerika') - .2, .25)
put(fx, whoosh(.5), wt('1954') - .1, .25); put(fx, ding(), wt('1954'), .2); put(fx, applause(1.2), wt('New') , .2)
put(fx, tvhum(2.5), wt('Fernsehen') - .3, .15); put(fx, pop(), wt('Fernsehen') - .2, .3); shimmer(wt('Weihnachts-Ritual'), .25)
put(fx, whoosh(.6), bs('payoff') - .1, .3)
for i in range(20): put(fx, clink(1800 + rng.uniform(0, 1000)), wt('Hälfte') - .2 + i * .08, .2)
put(fx, riser(.6), wt('Hälfte') - .6, .25); put(fx, boom(.9), wt('Hälfte'), .3)
put(fx, yawn(1.0), wt('gelangweilt'), .3)
for i in range(16): put(fx, clink(1800 + rng.uniform(0, 1000)), wBez + i * .07, .2)
put(fx, riser(.5), wt('Miete') - .5, .3); put(fx, stamp(), wt('Miete'), .55); put(fx, applause(2.2), wt('Miete') + .1, .35); put(fx, boing(.6, 320), wt('Miete') + .3, .25)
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

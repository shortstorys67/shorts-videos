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
# ---------------- music: eigene Komposition (synthetisiert) – schwebendes Sternen-Thema ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*4*f*t)*np.exp(-t*6)
    return s * np.exp(-t*2.2) * env(len(t), .003, .2)
def pad(freqs, d):
    t = t_(d); s = np.zeros(len(t))
    for f in freqs:
        for dt in (-.6, .6): s += np.sin(2*np.pi*(f + dt)*t + rng.uniform(0, 6))
    return lpf(s, 1800) * env(len(t), .8, 1.0) / len(freqs)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def brass(f, d):
    t = t_(d); ph = 2*np.pi*f*t; s = sum(np.sin(k*ph)/k for k in range(1, 8)); return lpf(s, 1600) * env(len(t), .06, .2) * .6
beats = {b['scene']: b for b in tl['beats'][::-1]}
bs = lambda n: beats[n]['s']
# chord progression (A minor feel): Am F C G ; myth part in D major-ish brass
CH = [(-3, [0, 3, 7]), (-7, [0, 4, 7]), (0, [0, 4, 7]), (-5, [0, 4, 7])]
BAR = 2.0
myth = (bs('payoff'), wt('Wenn', bs('payoff')))
dark = [(wt('keine') - .2, wt('keine') + 1.0), (wt('kein', bs('twist')) - .2, wt('kein', bs('twist')) + 1.2), (wt('Gewaltiges') - .3, wt('Was', bs('mystery')))]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .35
    return 1.0
END = DUR - 2.4; t0 = 0.0; bi = 0
while t0 < END:
    root, iv = CH[bi % 4]; d = min(BAR, END - t0)
    fr = [nf(root + i - 12) for i in iv]
    put(mus, pad(fr, d + .9), t0, .5 * gain(t0))
    put(mus, bass(nf(root - 24), 1.2), t0, .5 * gain(t0)); put(mus, bass(nf(root - 24), .8), t0 + 1.0, .3 * gain(t0))
    arp = [iv[0], iv[1], iv[2], iv[1] + 12, iv[2] + 12, iv[1] + 12, iv[2], iv[1]]
    for k, a in enumerate(arp):
        tt = t0 + k * BAR / 8
        if tt >= END: break
        if myth[0] <= tt < myth[1]: put(mus, brass(nf(root + a), .24), tt, .32)
        else: put(mus, celesta(nf(root + a + 12), .9), tt, .34 * gain(tt))
    if t0 >= bs('find'): 
        for k in range(4): put(mus, tamb(), t0 + k * .5 + .25, .15 * gain(t0))
    if t0 >= bs('why'):
        for k in range(2): put(mus, kick(), t0 + k * 1.0, .4 * gain(t0))
    t0 += BAR; bi += 1
for c in (-3, 0, 4, 9): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.4, .32)
put(mus, glassbell(nf(21), 2.4), DUR - 2.4, .3)
put(mus, drone(wt('Was', bs('mystery')) - wt('Gewaltiges') + 1, 44), wt('Gewaltiges') - .3, .35)
# ---------------- sfx ----------------
fx = np.zeros(N)
def zip_(d=.5):  # meteor streak
    t = t_(d); f = 3000 * np.exp(-t * 4) + 600; return (np.sin(2*np.pi*np.cumsum(f)/SR) * .3 + bpf(rng.normal(0, 1, len(t)), 2500, 9000) * .5) * np.sin(np.pi * t / d) ** 2
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def beep(f=1200, d=.12):
    t = t_(d); return np.sign(np.sin(2*np.pi*f*t)) * .3 * env(len(t), .005, .02)
def sizzle(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 3000, 9000) * (.5 + .5 * (rng.random(len(t)) > .97)) * env(len(t), .2, .3)
def crackle(d):
    s = np.zeros(int(SR * d))
    for i in range(int(d * 25)): put(s, pop() * rng.uniform(.2, .6), rng.uniform(0, d))
    return s + lpf(rng.normal(0, 1, len(s)), 700) * .3 * env(len(s), .2, .3)
def gallop(t0, d, g=.25):
    k = 0
    while k * .32 < d:
        for o in (0, .08, .16): put(fx, step(), t0 + k * .32 + o, g)
        k += 1
for i in range(8): put(fx, zip_(.45), .3 + i * .55 + rng.uniform(0, .2), .25)
put(fx, zip_(.8), wt('Sternschnuppen') - .2, .4); put(fx, boom(1.0), wt('150'), .3); shimmer(wt('150'), .2)
put(fx, riser(.8), wt('keine') - .8, .35); put(fx, stamp(), wt('keine'), .55); put(fx, boom(1.2), wt('keine'), .4)
put(fx, whoosh(.6, 200, 2000), bs('first') - .1, .3); put(fx, ding(), wt('1862'), .25); shimmer(wt('Sternbild'), .2); put(fx, ding(), wt('Gemini'), .25)
for i in range(2): put(fx, zip_(.5), wt('zehn') + i * .7, .2)
put(fx, whoosh(.6), bs('comet') - .1, .3); put(fx, whoosh(1.0, 400, 4000), wt('Kometen', bs('comet')) - .3, .25); shimmer(wt('Staub', bs('comet')), .15)
put(fx, riser(.6), wt('keinen') - .6, .3); put(fx, stamp(), wt('keinen'), .5); put(fx, boing(.5, 200), wt('keinen') + .15, .25)
put(fx, whoosh(.5), bs('find') - .1, .3); put(fx, ding(), wt('1983'), .25)
for i in range(4): put(fx, beep(1400 + 200 * (i % 2)), wt('schnelles') + i * .18, .3)
put(fx, stamp(), wt('Objekt'), .4); put(fx, radio(.4) if 'radio' in dir() else ding(), wt('Astronom'), .2)
put(fx, riser(.7), wt('Bahn') - .3, .25); shimmer(wt('Geminiden', bs('find')), .3)
put(fx, riser(.9), wt('kein', bs('twist')) - .9, .4); put(fx, boom(1.4), wt('kein', bs('twist')), .55); put(fx, stamp(), wt('kein', bs('twist')), .5)
put(fx, thud(), wt('Steinbrocken'), .35); shimmer(wt('Phaethon', bs('twist')), .3); put(fx, glassbell(nf(28), 1.4), wt('Phaethon', bs('twist')), .25)
put(fx, boing(.5, 300), wt('Weißt'), .3); put(fx, whoosh(1.2, 300, 3000), wt('Phaethon', bs('why')), .3)
put(fx, sizzle(1.6), wt('Merkur') - .5, .3); put(fx, rumble(1.0), wt('Merkur') - .4, .3)
put(fx, whoosh(.6), bs('why') + 0 if False else wt('Seit') - .1, .25); put(fx, ding(), wt('2009'), .25); put(fx, sizzle(2.4), wt('Schweif') - .2, .3)
put(fx, pop(), wt('Natrium-Gas'), .3); put(fx, stamp(), wt('nicht', bs('why')), .5)
put(fx, whoosh(.6), bs('mystery') - .1, .3); put(fx, creak(1.0, 90), wt('Milliarde') - .2, .35); put(fx, thud(), wt('Milliarde') + .3, .45); put(fx, stamp(), wt('Viel'), .4)
put(fx, riser(1.0), wt('Gewaltiges') - 1.0, .4); put(fx, boom(1.8), wt('Gewaltiges'), .7); put(fx, rumble(1.4), wt('Gewaltiges'), .45)
for i in range(8): put(fx, scrape(), wt('Gewaltiges') + .1 + i * .12, .15)
put(fx, boing(.5, 220), wt('Was', bs('mystery')), .25)
put(fx, whoosh(.7), bs('payoff') - .1, .3); gallop(bs('payoff') + .2, wt('stürzt') - bs('payoff'), .2)
put(fx, crackle(1.8), wt('nah', bs('payoff')) - .3, .35); put(fx, stamp(), wt('nah', bs('payoff')), .45)
put(fx, whoosh(1.0, 150, 1500), wt('stürzt'), .45); put(fx, boom(1.2), wt('ab', bs('payoff')) + .1, .4)
put(fx, whoosh(.5), wt('Wenn', bs('payoff')) - .1, .25); put(fx, zip_(.9), wt('wünschst', bs('payoff')) - .3, .4); shimmer(wt('wünschst', bs('payoff')), .2)
put(fx, pop(), wt('Krümeln'), .3); put(fx, glassbell(nf(31), 1.2), wt('Krümeln') + .1, .25)
for i in range(5): put(fx, zip_(.5), wt('kam') + .3 + i * .4, .18)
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

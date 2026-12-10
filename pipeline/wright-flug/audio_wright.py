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
# ---------------- music: eigene Ragtime-/Marsch-Miniatur in F-Dur (Honky-Tonk-Klavier, Tuba, Snare) – selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def piano(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t*(1 + .0015*(k-1))) * np.exp(-t*(2.5 + k*1.2)) / k for k in range(1, 6))
    s += .6 * sum(np.sin(2*np.pi*f*1.004*k*t) * np.exp(-t*(2.5 + k*1.2)) / k for k in range(1, 4))  # honky detune
    return s * env(len(t), .002, .08) * .5
mus = np.zeros(N)
# 8 Takte à 4 Schläge; Melodie (Halbton, Dauer in Achteln)
MEL = [[(17,1),(19,1),(21,2),(24,2),(21,2)], [(22,2),(21,1),(19,1),(17,4)], [(19,1),(21,1),(22,2),(26,2),(22,2)], [(24,2),(22,1),(21,1),(19,4)],
       [(17,1),(19,1),(21,2),(24,2),(29,2)], [(28,2),(26,1),(24,1),(22,2),(21,2)], [(19,2),(24,2),(22,2),(19,2)], [(17,6),(-99,2)]]
ROOT = [5, 10, 0, 0, 5, 2, 0, 5]; MIN = [0, 0, 0, 0, 0, 1, 0, 0]
Q = .27  # Viertel (~111 bpm)
wS = W('stürzte'); wK = W('kracht'); wB = W('Windböe')
dark = [(wS - .1, wS + 1.3), (wK - .1, wK + 1.0), (wB - .2, wB + 1.6)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .12
    return 1.0
END = DUR - 2.4; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * Q
        if bt > END: break
        g = gain(bt); tt = bt
        for semi, d in MEL[bi]:
            if semi > -50 and tt < END: put(mus, piano(nf(semi), d * Q / 2 + .25), tt, .3 * gain(tt))
            tt += d * Q / 2
        r = ROOT[bi]; third = 3 if MIN[bi] else 4
        for k in range(4):
            tb = bt + k * Q; gk = gain(tb)
            if k % 2 == 0: put(mus, tuba(nf(r - 24 + (7 if k == 2 else 0)), .25), tb, .55 * gk); put(mus, kick(), tb, .25 * gk)
            else:
                for iv in (0, third, 7): put(mus, piano(nf(r + iv), .2), tb, .12 * gk)
                put(mus, snare(.12), tb, .1 * gk)
            put(mus, tamb(), tb + Q / 2, .05 * gk)
    t0 += 32 * Q
for c in (17, 21, 24, 29): put(mus, piano(nf(c), 2.4), DUR - 2.2, .35)
put(mus, tuba(nf(-7), 1.2), DUR - 2.2, .6)
for a, b in dark: put(mus, drone(b - a, 41), a, .5)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def typing(t0, d, g=.2):
    for i in range(int(d / .09)): put(fx, shutter(), t0 + i * .09 + rng.uniform(0, .03), g)
def motor(d):
    t = t_(d); f = 28 + 6 * np.sin(2*np.pi*.5*t); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .5 + bpf(rng.normal(0, 1, len(t)), 200, 1500) * .4
    return lpf(s, 900) * env(len(t), .3, .4)
def splashS():
    t = t_(1.0); return bpf(rng.normal(0, 1, len(t)), 300, 6000) * np.exp(-t * 4) + lpf(rng.normal(0, 1, len(t)), 300) * np.exp(-t * 6)
def coinS():
    t = t_(.4); return (np.sin(2*np.pi*3200*t) + .6*np.sin(2*np.pi*4700*t)) * np.exp(-t * 14) * .5
def morse(t0, d, g=.25):
    tt = t0
    while tt < t0 + d:
        L = .06 if rng.random() < .6 else .18; tn = t_(L); put(fx, np.sin(2*np.pi*750*tn) * env(len(tn), .004, .01), tt, g); tt += L + .07
def yawn():
    t = t_(.9); f = 220 - 90 * t / .9; return lpf(np.sin(2*np.pi*np.cumsum(f)/SR) + rng.normal(0, .2, len(t)), 800) * np.sin(np.pi * t / .9) * .6
def rotor(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 150, 1200) * (.6 + .4 * np.sign(np.sin(2*np.pi*42*t))) * env(len(t), .3, .3)
# hook
typing(.3, 2.2, .18); put(fx, stamp(), W('Times'), .3)
put(fx, whoosh(.5), W('Ein') - .1, .25); put(fx, scrape(), W('Ein'), .3); put(fx, riser(.7), W('Million') - .7, .25); put(fx, stamp(), W('Million'), .5); put(fx, boing(.6, 140), W('Jahre') , .3)
put(fx, whoosh(.6), W('69') - .1, .3); put(fx, motor(2.6), W('69'), .35); put(fx, stamp(), W('Fahrradmechaniker'), .4)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3)
put(fx, whoosh(.5), W('Zwei', bs('why')) - .1, .25); put(fx, motor(1.2), W('Zwei', bs('why')) + .3, .25); put(fx, whoosh(.6, 600, 4000), wS, .4); put(fx, splashS(), wS + .35, .7); put(fx, stamp(), wS + .3, .3)
put(fx, whoosh(.5), W('Militär') - .1, .25)
for i in range(14): put(fx, coinS(), W('50.000') - .4 + i * .12, .25)
put(fx, stamp(), W('50.000'), .45)
# brothers
put(fx, whoosh(.6), bs('brothers') - .1, .3); put(fx, ding(), W('reparieren'), .25)
for i in range(4): put(fx, clank(), W('reparieren') + .3 + i * .35, .12)
put(fx, stamp(), W('selbst'), .45)
put(fx, whoosh(.5), W('Sie', bs('brothers')) - .1, .25); put(fx, motor(2.0), W('Sie', bs('brothers')) + .3, .35); put(fx, stamp(), W('Motor'), .4)
put(fx, whoosh(.5), W('Getestet') - .1, .25); put(fx, wind(2.8), W('Getestet'), .5); put(fx, stamp(), W('Kitty'), .35)
# coin
put(fx, whoosh(.6), bs('coin') - .1, .3); put(fx, ding(), W('Münze') - .5, .3); put(fx, coinS(), W('Münze') + .6, .4)
put(fx, whoosh(.5), W('gewinnt') - .1, .25); put(fx, motor(1.8), W('gewinnt'), .35); put(fx, riser(.6), wK - .6, .2); put(fx, thud(), wK + .05, .8); put(fx, boom(1.0), wK + .05, .4); put(fx, stamp(), wK, .35)
# flight
put(fx, whoosh(.6), bs('flight') - .1, .3); put(fx, wind(3.0), bs('flight'), .6); put(fx, motor(1.6), W('Starker'), .3); put(fx, stamp(), W('Starker'), .35)
put(fx, whoosh(.5), W('Flieger') - .1, .2); put(fx, motor(4.0), W('Flieger'), .45); put(fx, riser(.9), W('hebt') - .9, .3); put(fx, shutter(), W('hebt') + .1, .5)
shimmer = lambda t0, g=.2: [put(fx, ding(), t0 + i * .12, g / 2) for i in range(3)]
put(fx, stamp(), W('12'), .45); put(fx, stamp(), W('37'), .45)
# crash
put(fx, whoosh(.6), bs('crash') - .1, .3); put(fx, motor(3.0), bs('crash'), .35); put(fx, stamp(), W('59'), .45)
put(fx, whoosh(.5), W('Dann') - .1, .25); put(fx, wind(2.0), wB - .3, .9); put(fx, whoosh(.8, 200, 2000), wB, .5); put(fx, creak(1.0), wB + .3, .4); put(fx, thud(), wB + .8, .8); put(fx, boom(1.2), wB + .8, .4)
put(fx, stamp(), W('nie', bs('crash')), .4)
# telegram
put(fx, whoosh(.6), bs('telegram') - .1, .3); morse(W('telegrafieren'), 3.8, .2); put(fx, stamp(), W('Erfolg') , .2)
put(fx, whoosh(.5), W('Unterwegs') - .1, .25); put(fx, boing(.6, 220), W('Orevelle') + .1, .35); put(fx, stamp(), W('Orevelle'), .45)
put(fx, whoosh(.5), W('Zeitungen', bs('telegram')) - .1, .25); put(fx, yawn(), W('Heimatstadt'), .45); put(fx, stamp(), W('kaum'), .35)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, wind(2.0), bs('payoff'), .3)
put(fx, whoosh(.6), W('Stück', bs('payoff')) - .1, .3); put(fx, glassbell(nf(29), 2.0) if 'glassbell' in dir() else ding(), W('Stück', bs('payoff')) + .3, .3); put(fx, stamp(), W('1969'), .45)
put(fx, whoosh(.6), W('anderes') - .1, .3); put(fx, rotor(3.4), W('Ingenuity'), .35); put(fx, riser(.6), W('Mars') - .6, .2); put(fx, stamp(), W('Mars'), .4)
put(fx, whoosh(.5), W('Startplatz') - .1, .25); put(fx, ding(), W('Field'), .35); put(fx, stamp(), W('Field'), .3)
put(fx, whoosh(.5), W('Eine', W('Field')) - .1, .25); put(fx, scrape(), W('Es', W('Field')), .4); put(fx, riser(.5), W('69', W('Field')) - .5, .25); put(fx, stamp(), W('69', W('Field')), .55); put(fx, boom(1.0), W('69', W('Field')), .3)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .62 * duck + fx * .4 * (1 - .3 * np.clip(envv / (envv.max() * .12), 0, 1))
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

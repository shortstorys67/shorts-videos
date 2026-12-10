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
# ---------------- Musik: eigene irische Jig-Miniatur in D-Dorisch (Tin-Whistle-Synth, Harfe, Bodhrán) – selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def whistle(f, d):
    t = t_(d); vib = 1 + .006 * np.sin(2 * np.pi * 5.5 * t) * np.clip(t / .15, 0, 1)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; s = np.sin(ph) + .18 * np.sin(2 * ph) + .06 * np.sin(3 * ph)
    s += bpf(rng.normal(0, 1, len(t)), 2000, 6000) * .05
    return s * env(len(t), .02, .06) * .5
def harp(f, d=.9): return pluck(f, d, .3)
def bodhran(acc=1.):
    t = t_(.22); f = 95 * np.exp(-t * 10) + 60; return (np.sin(2 * np.pi * np.cumsum(f) / SR) + lpf(rng.normal(0, 1, len(t)), 700) * .5) * np.exp(-t * 16) * acc
mus = np.zeros(N)
E = .19  # Achtel im 6/8 (~105 bpm punktierte Viertel)
# 8 Takte 6/8, D-Dorisch (D=2): Halbtonschritte, Dauer in Achteln
MEL = [[(14,1),(17,1),(21,1),(19,2),(17,1)], [(16,1),(14,1),(12,1),(14,3)], [(14,1),(17,1),(21,1),(24,2),(21,1)], [(19,1),(17,1),(16,1),(17,3)],
       [(21,1),(24,1),(21,1),(19,1),(17,1),(16,1)], [(14,1),(16,1),(17,1),(19,3)], [(21,1),(19,1),(17,1),(16,1),(12,1),(16,1)], [(14,6)]]
CH = [[2, 5, 9], [0, 4, 7], [2, 5, 9], [-3, 0, 4], [5, 9, 12], [0, 4, 7], [-3, 0, 4], [2, 5, 9]]
wE = W('Eingang', bs('find')); wG = W('Geist'); wW2 = W('Wolke', W('Und'))
dark = [(bs('sun'), bs('why')), (wE - .1, wE + 1.0), (W('Hängt'), DUR)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .18
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 6 * E
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, whistle(nf(semi), d * E * .95), tt, .32 * gain(tt))
            tt += d * E
        for k, iv in enumerate(CH[bi]): put(mus, harp(nf(iv - 12), 1.0), bt + k * E, .3 * gain(bt))
        put(mus, harp(nf(CH[bi][0] - 24), 1.2), bt, .35 * gain(bt))
        for k, a in enumerate([1, .4, .5, .8, .4, .5]): put(mus, bodhran(a), bt + k * E, .35 * gain(bt + k * E))
    t0 += 48 * E
# mystische Drones in dunklen Passagen
for a, b in dark: put(mus, drone(b - a, 36.7), a, .55); put(mus, drone(b - a, 73.4), a, .2)
# Schluss: Harfenakkord
for c in (2, 9, 14, 17): put(mus, harp(nf(c), 2.4), DUR - 2.0, .45)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def chime(f0=1046, d=2.5):
    t = t_(d); return sum(np.sin(2*np.pi*f0*k*t) * np.exp(-t * (1.5 + k)) / k for k in (1, 2.76, 5.4)) * .5
def rainS(d):
    t = t_(d); return (bpf(rng.normal(0, 1, len(t)), 1500, 9000) * .5 + bpf(rng.normal(0, 1, len(t)), 200, 900) * .3) * env(len(t), .4, .6)
def ghostS(d=1.6):
    t = t_(d); f = 520 + 140 * np.sin(2*np.pi*1.3*t); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/d) ** 2 * .5
def drumroll(d):
    sig = np.zeros(int(SR * d))
    for i in range(int(d / .06)): put(sig, bodhran(.4 + .6 * i * .06 / d), i * .06)
    return sig
# hook
put(fx, drumroll(1.6), .2, .25); put(fx, stamp(), W('Lotterie'), .45); put(fx, whoosh(.5), W('Der') - .1, .3)
put(fx, riser(.7), W('17') - .7, .3); put(fx, stamp(), W('17'), .5); put(fx, boom(1.0), W('Grab'), .45)
# tomb
put(fx, whoosh(.6), bs('tomb') - .1, .3); put(fx, chime(880), W('Newgrange'), .3); put(fx, stamp(), W('5000'), .45)
put(fx, pop(), W('Stonehenge'), .4); put(fx, pop(), W('Pyramiden'), .4); put(fx, stamp(), W('Älter'), .35)
# build
put(fx, whoosh(.6), bs('build') - .1, .3); put(fx, creak(1.5, 90), W('Steinzeit-Bauern'), .35); put(fx, rumble(1.6), W('türmten'), .5); put(fx, stamp(), W('200.000'), .5)
for i in range(7): put(fx, thud(.35), W('Rundherum') + .1 + i * .1, .25)
put(fx, stamp(), W('97'), .45); put(fx, whoosh(1.0, 200, 1500), W('Dann', bs('build')), .3)
# find
put(fx, whoosh(.6), bs('find') - .1, .3); put(fx, stamp(), W('1699'), .45)
for i in range(6): put(fx, clank(), W('Seine') + .2 + i * .3, .2)
put(fx, rumble(1.2), W('stoßen'), .6); put(fx, boom(1.4), wE, .6); put(fx, stamp(), wE, .45)
# box
put(fx, whoosh(.6), bs('box') - .1, .3); put(fx, boing(.5, 260), W('Weißt'), .3); put(fx, stamp(), W('1963'), .4)
put(fx, ding(), W('Schlitz', bs('box')), .35); put(fx, chime(1318), W('Fenster'), .4)
# sun
put(fx, whoosh(.7, 200, 2000), bs('sun') - .1, .3); put(fx, heart(), W('allein'), .6); put(fx, heart(), W('allein') + .8, .5)
put(fx, chime(660, 3), W('Draußen'), .4); put(fx, riser(2.2), W('kriecht') - .5, .35); put(fx, chime(1046, 3), W('Bis', bs('sun')), .5); put(fx, stamp(), W('19'), .4)
put(fx, ghostS(), wG - .2, .6); put(fx, boom(1.0), wG, .3)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, stamp(), W('ausgerichtet'), .4); put(fx, riser(1.2), W('Licht', bs('why')) - 1.2, .3)
put(fx, chime(1046, 3), W('Licht', bs('why')), .45); put(fx, stamp(), W('17', bs('why')), .45)
# today
put(fx, whoosh(.6), bs('today') - .1, .3); put(fx, drumroll(1.2), bs('today') + .2, .3); put(fx, stamp(), W('38'), .5); put(fx, ding(), W('38') + .1, .3)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, rainS(DUR - W('Wetter') + .3), W('Wetter') - .3, .35); put(fx, stamp(), W('Wetter'), .4); put(fx, boom(1.2), W('Wetter'), .35)
put(fx, whoosh(1.2, 150, 1200), W('Hängt'), .4); put(fx, stamp(), W('dunkel', bs('payoff')), .4)
put(fx, scrape(), W('Präzision'), .3); put(fx, riser(.6), wW2 - .6, .3); put(fx, stamp(), wW2, .55); put(fx, boom(1.4), wW2, .5); put(fx, boing(.7, 120), wW2 + .3, .3)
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

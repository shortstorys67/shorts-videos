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
# ---------------- Musik: eigene Spieluhr-/Celesta-Miniatur in G-Dur (selbst komponiert) + Zitat „Morgen kommt der Weihnachtsmann“
# (Volksmelodie „Ah! vous dirai-je, maman“, 18. Jh., gemeinfrei) im Weihnachtsmann-Teil – alles synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def bell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*k*t) * np.exp(-t*(2+k)) / k for k in (1, 2.4, 3.9, 5.6)) * env(len(t), .001, .2) * .45
def sleigh():
    sig = np.zeros(int(SR*.18))
    for k in range(4): put(sig, bpf(rng.normal(0,1,int(SR*.08)), 5000, 11000) * np.exp(-np.arange(int(SR*.08))/SR*50), k*.03, .6)
    return sig
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .4, .5) * .12
mus = np.zeros(N)
Q = .36  # Viertel (~83 bpm), 3/4
# 8 Takte 3/4 in G (G=7): (Halbton, Viertel)
MEL = [[(19,1),(23,1),(26,1)], [(24,2),(23,1)], [(21,1),(24,1),(28,1)], [(26,3)],
       [(28,1),(26,1),(24,1)], [(23,1),(21,1),(19,1)], [(21,1),(23,1),(21,1)], [(19,3)]]
CH = [[7,11,14],[0,4,7],[9,12,16],[2,6,9],[0,4,7],[7,11,14],[2,6,9],[7,11,14]]
TW = [(12,1),(12,1),(19,1),(19,1),(21,1),(21,1),(19,2),(17,1),(17,1),(16,1),(16,1),(14,1),(14,1),(12,2)] # Morgen kommt der Weihnachtsmann (C)
tR0 = bs('rival'); tR1 = bs('nbg')
dark = [(W('Passte') - .1, W('Passte') + 1.0)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
END = DUR - 2.4; t0 = .0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 3 * Q
        if bt > END: break
        if tR0 - .2 < bt < tR1 - 1.0: continue
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi), 1.4), tt, .5 * gain(tt))
            tt += d * Q
        put(mus, pluck(nf(CH[bi][0] - 12), .9, .2), bt, .5 * gain(bt))
        for k in (1, 2): put(mus, pluck(nf(CH[bi][1]), .5, .4), bt + k * Q, .25 * gain(bt)); put(mus, pluck(nf(CH[bi][2]), .5, .4), bt + k * Q, .22 * gain(bt))
        put(mus, strings([nf(c - 12) for c in CH[bi]], 3 * Q + .3), bt, .8 * gain(bt))
        for k in range(3): put(mus, sleigh(), bt + k * Q, .12 * gain(bt))
    t0 += 24 * Q
# Weihnachtsmann-Teil: Spieluhr-Zitat, etwas schneller
tt = tR0 + .1; E2 = .28
while tt < tR1 - 1.2:
    for semi, d in TW:
        if tt >= tR1 - 1.2: break
        put(mus, bell(nf(semi + 12), 1.0), tt, .45); put(mus, pluck(nf(semi - 12), .4, .3), tt, .3); put(mus, sleigh(), tt, .18)
        tt += d * E2
for a, b in dark: put(mus, drone(b - a, 49), a, .4)
for c in (7, 11, 14, 19): put(mus, celesta(nf(c + 12), 2.4), DUR - 2.1, .6)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def chime(f0=1046, d=2.5):
    t = t_(d); return sum(np.sin(2*np.pi*f0*k*t) * np.exp(-t * (1.5 + k)) / k for k in (1, 2.76, 5.4)) * .5
def harpGliss(up=True):
    sig = np.zeros(int(SR * 1.0))
    for i, s in enumerate([0, 4, 7, 11, 14, 19, 23, 26, 31]): put(sig, pluck(nf(s + 12), .6, .5), (i if up else 8 - i) * .06, .5)
    return sig
def steps(t0, n, dt=.26, g=.25):
    for i in range(n): put(fx, step(), t0 + i * dt, g)
def cheer(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 3500) * env(len(t), .1, .5) * (.7 + .3 * np.sin(2*np.pi*7*t))
# hook
put(fx, harpGliss(), .1, .35); put(fx, riser(.6), W('evangelische') - .6, .25); put(fx, stamp(), W('evangelische'), .5)
put(fx, whoosh(.5), W('Heute') - .1, .3); put(fx, stamp(), W('Katholiken'), .5); put(fx, ding(), W('Katholiken') + .05, .25)
# niko
put(fx, whoosh(.6), bs('niko') - .1, .3); put(fx, scrape(), W('Heiligabend'), .35); put(fx, stamp(), W('nicht', bs('niko')), .4)
put(fx, whoosh(.5), W('Sondern') - .1, .3); put(fx, stamp(), W('6', bs('niko')), .5); steps(W('Sondern'), 4); put(fx, chime(1318), W('Vom'), .35); put(fx, pop(), W('Vom') + .2, .3)
# luther
put(fx, whoosh(.6), bs('luther') - .1, .3); put(fx, boom(1.0), W('Luther', bs('luther')), .35); put(fx, stamp(), W('ab.', bs('luther')) if False else W('ab', bs('luther')), .5)
put(fx, whoosh(.5), W('Ein', bs('luther')) - .1, .3); put(fx, boing(.5, 260), W('Geschenkebringer'), .3); put(fx, stamp(), W('Passte'), .5); put(fx, boom(1.2), W('Passte'), .4); steps(W('Passte') + .3, 4, .18, .3)
# haus
put(fx, whoosh(.6), bs('haus') - .1, .3); put(fx, stamp(), W('1531'), .45); put(fx, chime(1046), W('Heilige', bs('haus')), .4); put(fx, harpGliss(), W('Heilige', bs('haus')), .25)
put(fx, whoosh(.5), W('Also') - .1, .3); put(fx, chime(1568, 3), W('Jesuskind'), .35); put(fx, stamp(), W('Weihnachten', bs('haus')), .45)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 300), W('Weißt'), .3); put(fx, stamp(), W('Engel'), .45)
put(fx, whoosh(.5), W('Bei', bs('why')) - .1, .3); put(fx, stamp(), W('Mädchen'), .4); put(fx, whoosh(.5), W('So', bs('why')) - .1, .3)
put(fx, pop(), W('blonde') - .1, .4); put(fx, chime(1318, 3), W('Heiligenschein'), .45); put(fx, harpGliss(), W('Heiligenschein'), .25)
# spread
put(fx, whoosh(.6), bs('spread') - .1, .3)
for i in range(5): put(fx, pop(), W('eroberte') + i * .2, .3)
put(fx, stamp(), W('evangelische', bs('spread')), .5)
# rival
put(fx, whoosh(.6), bs('rival') - .1, .3); put(fx, squeak(), bs('rival') + .3, .3); put(fx, stamp(), W('nie'), .45)
put(fx, whoosh(.5), W('Im', bs('rival')) - .1, .3); put(fx, stamp(), W('19.', bs('rival')) if False else W('19'), .35); put(fx, riser(.8), W('Weihnachtsmann', bs('rival')) - .8, .35)
put(fx, boom(1.4), W('Weihnachtsmann', bs('rival')), .5); put(fx, stamp(), W('Weihnachtsmann', bs('rival')), .5); put(fx, sleigh(), W('Weihnachtsmann', bs('rival')) + .2, .4)
# swap
put(fx, whoosh(.6), bs('swap') - .1, .3); steps(bs('swap') + .2, 8, .2, .25); put(fx, whoosh(.7, 400, 4000), W('Seiten') - .3, .35); put(fx, stamp(), W('Seiten'), .5)
put(fx, whoosh(.5), W('Das', bs('swap')) - .1, .3); put(fx, pop(), W('Bayern'), .4); put(fx, pop(), W('Rheinland'), .4)
put(fx, whoosh(.5), W('1932') - .1, .3); put(fx, scrape(), W('Umfrage'), .3); put(fx, stamp(), W('katholischen'), .5)
# nbg
put(fx, whoosh(.6), bs('nbg') - .1, .3); put(fx, cheer(1.6), W('Nürnberg'), .3); put(fx, stamp(), W('1948'), .4); put(fx, stamp(), W('Fleisch'), .45)
put(fx, whoosh(.5), W('1969') - .1, .3)
for i in range(6): put(fx, scrape(), W('1969') + .3 + i * .25, .15)
put(fx, stamp(), W('gewählt'), .5); put(fx, cheer(1.2), W('gewählt'), .35); put(fx, ding(), W('gewählt'), .3)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, stamp(), W('abgewöhnen'), .45)
put(fx, whoosh(.5), W('Am', bs('payoff')) - .1, .3); put(fx, stamp(), W('übernommen'), .5); put(fx, harpGliss(), W('übernommen'), .25)
put(fx, whoosh(.5), W('Und', bs('payoff')) - .1, .3); put(fx, boing(.5, 220), W('Evangelischen'), .3); put(fx, pop(), W('zurück') - .2, .4); put(fx, stamp(), W('zurück'), .45); put(fx, sleigh(), W('zurück'), .4)
put(fx, whoosh(.5), W('Nur', bs('payoff')) - .1, .3); put(fx, riser(.6), W('Bart') - .6, .3); put(fx, boing(.9, 140), W('Bart') - .1, .5); put(fx, stamp(), W('Bart'), .55); put(fx, boom(1.2), W('Bart'), .35)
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

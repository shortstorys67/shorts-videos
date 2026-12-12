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
# ---------------- Musik: eigene Spieluhr-Walzer-Miniatur in D-Dur (selbst komponiert, synthetisiert) ----------------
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
Q = .34  # Viertel, 3/4
D_ = 2  # D-Dur
MEL = [[(14,1),(18,1),(21,1)], [(26,2),(25,1)], [(23,1),(21,1),(19,1)], [(18,3)],
       [(16,1),(19,1),(23,1)], [(25,2),(23,1)], [(21,1),(19,1),(16,1)], [(14,3)]]
CH = [[2,6,9],[2,6,9],[7,11,14],[2,6,9],[9,13,16],[9,13,16],[9,13,16],[2,6,9]]
dark = [(W('giftig') - .1, W('giftig') + 1.1), (W('Schluss') - .1, W('Schluss') + 1.4), (W('Wegen') - .1, W('Wegen') + .9)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
END = DUR - 2.4; t0 = .0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 3 * Q
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12 * (t0 // (24*Q) % 2 == 1)), 1.4), tt, .5 * gain(tt))
            tt += d * Q
        put(mus, pluck(nf(CH[bi][0] - 12), .9, .2), bt, .5 * gain(bt))
        for k in (1, 2): put(mus, pluck(nf(CH[bi][1]), .5, .4), bt + k * Q, .25 * gain(bt)); put(mus, pluck(nf(CH[bi][2]), .5, .4), bt + k * Q, .22 * gain(bt))
        put(mus, strings([nf(c - 12) for c in CH[bi]], 3 * Q + .3), bt, .8 * gain(bt))
        put(mus, sleigh(), bt, .1 * gain(bt))
    t0 += 24 * Q
for a, b in dark: put(mus, drone(b - a, 49), a, .4)
for c in (2, 6, 9, 14): put(mus, celesta(nf(c + 12), 2.4), DUR - 2.1, .6)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def chime(f0=1046, d=2.5):
    t = t_(d); return sum(np.sin(2*np.pi*f0*k*t) * np.exp(-t * (1.5 + k)) / k for k in (1, 2.76, 5.4)) * .5
def glitter(d=1.2, n=10):
    sig = np.zeros(int(SR * (d + 1)))
    for i in range(n): put(sig, celesta(nf(int(rng.integers(26, 40))), .8), rng.uniform(0, d), .35)
    return sig
def steps(t0, n, dt=.26, g=.25):
    for i in range(n): put(fx, step(), t0 + i * dt, g)
def machine(d):
    t = t_(d); return (lpf(np.sign(np.sin(2*np.pi*12*t)) * .4, 400) + bpf(rng.normal(0,1,len(t)), 300, 1500) * .3) * env(len(t), .05, .3)
def powerdown(d=1.2):
    t = t_(d); f = 220 * np.exp(-t * 2.5) + 30; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t * 1.5) * .7
def heavy():
    t = t_(.4); return lpf(rng.normal(0,1,len(t)), 300) * np.exp(-t * 12) + np.sin(2*np.pi*60*t) * np.exp(-t*10)
# hook
put(fx, glitter(.8, 8), .05, .3); put(fx, stamp(), W('Stimmt'), .5); put(fx, boing(.5, 200), W('Lametta') + .1, .2)
put(fx, whoosh(.5), W('Aber') - .1, .3); put(fx, riser(.6), W('Blei') - .6, .3); put(fx, boom(1.3), W('Blei'), .5); put(fx, heavy(), W('Blei'), .5)
# kerzen
put(fx, whoosh(.6), bs('kerzen') - .1, .3); put(fx, chime(1046), W('Kerzen'), .3); put(fx, stamp(), W('Kerzen'), .35); put(fx, glitter(1.5, 14), W('Fäden', bs('kerzen')), .4)
# silber
put(fx, whoosh(.6), bs('silber') - .1, .3); put(fx, scrape(), W('1879'), .3); put(fx, stamp(), W('Kupfer', bs('silber')), .45); put(fx, chime(1568), W('versilbert'), .3)
put(fx, whoosh(.5), W('Fast') - .1, .3); put(fx, riser(.7), W('Fast'), .25); put(fx, pop(), W('Silber', bs('silber') + 5), .4); put(fx, stamp(), W('Silber', bs('silber') + 5), .35)
# mythos
put(fx, whoosh(.6), bs('mythos') - .1, .3); put(fx, boing(.5, 300), W('1610'), .3); put(fx, scrape(), W('Belegt'), .4); put(fx, stamp(), W('Belegt'), .55)
# dunkel
put(fx, whoosh(.6), bs('dunkel') - .1, .3); put(fx, drone(1.4, 55), W('läuft', bs('dunkel')), .3); put(fx, stamp(), W('läuft', bs('dunkel')), .4)
put(fx, whoosh(.5), W('Und', bs('dunkel')) - .1, .3); put(fx, boom(1.2), W('Weltkrieg'), .45); steps(W('Weltkrieg'), 7, .22, .3); put(fx, stamp(), W('Krieg', bs('dunkel') + 2), .45)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 300), W('Weißt'), .3); put(fx, stamp(), W('schnurgerade'), .4)
put(fx, riser(.7), W('Wegen') - .7, .35); put(fx, boom(1.4), W('Wegen'), .55); put(fx, heavy(), W('Wegen'), .5); put(fx, stamp(), W('Wegen'), .5)
put(fx, pop(), W('Stanniol'), .35); put(fx, pop(), W('Zinn'), .35); put(fx, heavy(), W('Blei', bs('why') + 6), .5)
put(fx, whoosh(.5), W('Es', bs('why')) - .1, .3); put(fx, heavy(), W('Gewicht'), .5); put(fx, stamp(), W('Gewicht'), .45)
# gift
put(fx, whoosh(.6), bs('gift') - .1, .3); put(fx, boom(1.0), W('giftig'), .45); put(fx, stamp(), W('giftig'), .5); put(fx, squeak(), W('Mund'), .3)
put(fx, whoosh(.5), W('USA') - .5, .3); put(fx, machine(W('freiwillig') - W('USA') + .3), W('USA') - .3, .3); put(fx, powerdown(1.0), W('freiwillig'), .45); put(fx, stamp(), W('freiwillig'), .45)
# roth
put(fx, whoosh(.6), bs('roth') - .1, .3); put(fx, stamp(), W('nie', bs('roth')), .5)
put(fx, whoosh(.5), W('Aber', bs('roth')) - .1, .3); put(fx, glitter(.8, 6), W('Mode') - .3, .2); put(fx, stamp(), W('Mode'), .45)
put(fx, whoosh(.5), W('Die', bs('roth')) - .1, .3)
for i in range(10): put(fx, pop(), W('50') - .4 + i * .08, .25)
put(fx, stamp(), W('50'), .45); put(fx, ding(), W('50') + .1, .25)
put(fx, whoosh(.5), W('Am', bs('roth')) - .1, .3); put(fx, boing(.9, 160), W('hundert') - .2, .35); put(fx, stamp(), W('hundert'), .45)
put(fx, whoosh(.5), W('Im', bs('roth') + 5) - .1, .3); put(fx, powerdown(1.4), W('Schluss') - .1, .55); put(fx, boom(1.4), W('Schluss'), .5); put(fx, stamp(), W('Schluss'), .5)
# heute
put(fx, whoosh(.6), bs('heute') - .1, .3); put(fx, glitter(1.6, 16), W('Plastik'), .45); put(fx, stamp(), W('Plastik'), .4)
put(fx, whoosh(.5), W('Und', bs('heute')) - .1, .3); put(fx, creak(.6, 150), W('Sondermüll') - .4, .35); put(fx, clank(), W('Sondermüll'), .5); put(fx, stamp(), W('Sondermüll'), .4)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, stamp(), W('wirklich') + .3, .4)
put(fx, whoosh(.5), W('Opa', bs('payoff')) - .1, .3); put(fx, chime(1318, 2), W('recht'), .4); put(fx, stamp(), W('recht'), .45)
put(fx, whoosh(.5), W('Er', bs('payoff')) - .1, .3); put(fx, riser(.7), W('Blei', bs('payoff')) - .7, .35); put(fx, boom(1.6), W('Blei', bs('payoff')), .6); put(fx, heavy(), W('Blei', bs('payoff')), .5); put(fx, stamp(), W('Blei', bs('payoff')), .55)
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

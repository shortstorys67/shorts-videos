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
# ---------------- music: "Jingle Bells" (J. L. Pierpont, 1857 – gemeinfrei), selbst synthetisiert ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def harmonica(f, d):
    t = t_(d); vib = 1 + .006 * np.sin(2*np.pi*5.5*t); ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = sum(np.sin(k*ph) / k**.9 * (1 if k % 2 else .55) for k in range(1, 9))
    return lpf(s, 3500) * env(len(t), .03, .08) * .55
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def sleighbell(g=1.0):
    t = t_(.25); n = rng.normal(0, 1, len(t)); return (bpf(n, 6000, 12000) * 1.2 + sum(np.sin(2*np.pi*f*t) for f in (5200, 6900, 8100)) * .2) * np.exp(-t * 18) * g
A = [[(4,1),(4,1),(4,2)], [(4,1),(4,1),(4,2)], [(4,1),(7,1),(0,1.5),(2,.5)], [(4,4)], [(5,1),(5,1),(5,1.5),(5,.5)], [(5,1),(4,1),(4,1),(4,.5),(4,.5)]]
MEL = A + [[(4,1),(2,1),(2,1),(4,1)], [(2,2),(7,2)]] + A + [[(7,1),(7,1),(5,1),(2,1)], [(0,4)]]
ROOT = [0, 0, 0, 0, 5, 0, 2, 7, 0, 0, 0, 0, 5, 0, 7, 0]
Q = .27
harm = (bs('jingle'), bs('why'))
dark = [(wt('unbekanntes') - .2, wt('Kommt')), (wt('Bewiesen') - .1, wt('Erst', bs('myth') + 1))]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .3
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(16):
        bt = t0 + bi * 4 * Q
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END:
                if harm[0] <= tt < harm[1]: put(mus, harmonica(nf(semi + 12), d * Q * .95), tt, .5)
                else: put(mus, musicbox(nf(semi + 12), d * Q + .6), tt, .42 * gain(tt))
            tt += d * Q
        r = ROOT[bi]
        for k in range(4):
            put(mus, pluck(nf((r if k % 2 == 0 else r + 7) - 24), .5, .3), bt + k * Q, .45 * gain(bt))
            if k % 2: 
                for c in (4, 7): put(mus, pluck(nf(r + c - 12), .35, .5), bt + k * Q, .18 * gain(bt))
        for k in range(8): put(mus, sleighbell(.9 if k % 2 == 0 else .5), bt + k * Q / 2, .25 * gain(bt))
    t0 += 64 * Q
for c in (0, 4, 7, 12): put(mus, musicbox(nf(c + 12), 2.6), DUR - 2.5, .35)
put(mus, glassbell(nf(24), 2.4), DUR - 2.5, .3)
put(mus, drone(wt('Kommt') - wt('unbekanntes') + .5, 46), wt('unbekanntes') - .2, .4)
# ---------------- sfx ----------------
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def beep(f=1200, d=.12):
    t = t_(d); return np.sign(np.sin(2*np.pi*f*t)) * .3 * env(len(t), .005, .02)
def radio(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 800, 3000) * .5 * env(len(t), .05, .1)
def gallop(t0, d, g=.25):
    k = 0
    while k * .32 < d:
        for o in (0, .08, .16): put(fx, step(), t0 + k * .32 + o, g)
        k += 1
def page():
    t = t_(.25); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * np.sin(np.pi * t / .25) ** 3
put(fx, riser(.9), wt('erste') - .9, .3); put(fx, boom(1.2), wt('erste'), .4); shimmer(wt('Weihnachtslied'))
put(fx, riser(.6), wt('keins') - .6, .3); put(fx, stamp(), wt('keins'), .55); put(fx, boing(.5, 260), wt('keins') + .1, .3)
put(fx, whoosh(.7, 200, 2000), bs('space') - .1, .3); put(fx, ding(), wt('Dezember'), .25)
for i in range(3): put(fx, beep(900 + i * 200), wt('treffen') + i * .15, .3)
put(fx, ding(), wt('30'), .3)
put(fx, radio(.4), bs('ufo') + .05, .35); put(fx, radio(.3), wt('Stafford', bs('ufo')), .3)
put(fx, riser(.7), wt('unbekanntes') - .7, .35); put(fx, boom(1.3), wt('unbekanntes'), .5)
for i in range(6): put(fx, beep(1500), wt('Signal') + i * .25, .3)
put(fx, heart(), wt('Signal') - .4, .4); put(fx, boing(.6, 300), wt('Weihnachtsmann'), .35)
for i in range(6): put(fx, sleighbell(), wt('Weihnachtsmann') + i * .12, .4)
put(fx, whoosh(.5), bs('jingle') - .1, .3); shimmer(wt('Jingle', bs('jingle')), .3); put(fx, boom(.8), wt('Jingle', bs('jingle')), .3)
for i in range(10): put(fx, sleighbell(), wt('schüttelt') + i * .12, .45)
put(fx, pop(), wt('geschmuggelt'), .3); put(fx, squeak(), wt('Zahnseide'), .25)
put(fx, boing(.5, 300), wt('Weißt'), .3); put(fx, riser(.6), wt('kein', bs('why')) - .6, .25); put(fx, stamp(), wt('kein', bs('why')), .5)
gallop(wt('Schlittenfahrt') - .2, bs('origin') - wt('Schlittenfahrt'), .22)
put(fx, pop(), wt('Flirten'), .3); put(fx, glassbell(nf(31), 1.0), wt('Flirten') + .1, .25); put(fx, whoosh(.8), wt('Wettrennen') - .2, .35)
put(fx, whoosh(.6), bs('origin') - .1, .3); put(fx, ding(), wt('1857'), .3)
for i in range(3): put(fx, page(), wt('Titel') + i * .15, .4)
put(fx, riser(.6), wt('Jingle', bs('origin')) - .6, .25); shimmer(wt('Jingle', bs('origin')), .3)
put(fx, whoosh(.5), bs('myth') - .1, .3); put(fx, stamp(), wt('nicht', bs('myth')), .6); put(fx, boom(.9), wt('nicht', bs('myth')), .3)
shimmer(wt('Zeit'), .2)
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, ding(), wt('Smithsonian-Museum'), .3)
put(fx, riser(.9), wt('Pferd') - .9, .35); put(fx, boom(1.2), wt('Pferd'), .45)
t = t_(.8); put(fx, np.sin(2*np.pi*np.cumsum(500 + 250*np.sin(2*np.pi*14*t)*np.exp(-t*2))/SR) * np.exp(-t*3) * .6, wt('Pferd') + .25, .4)  # whinny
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

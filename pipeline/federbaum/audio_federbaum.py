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
# ---------------- music: eigene Spieluhr-Miniatur in F-Dur (Celesta + Zupf + Pizzicato), selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
mus = np.zeros(N)
MEL = [[(5,1),(9,1),(12,1),(9,1)], [(10,2),(7,2)], [(9,1),(7,1),(5,1),(7,1)], [(4,2),(0,2)],
       [(5,1),(9,1),(12,1),(14,1)], [(12,2),(10,2)], [(9,1),(7,1),(4,1),(7,1)], [(5,4)]]
ROOT = [5, 10, 5, 0, 5, 10, 0, 5]
U = .26
W = wt
wVerw = W('Waldverwüstung'); wKrise = W('Krise'); wSchl = W('schließen'); wKein = W('kein')
dark = [(wVerw - .2, wVerw + 1.0), (wKrise - .2, wKrise + .9), (wSchl - .2, wSchl + .7), (wKein - .2, wKein + 1.0)]
fac = (bs('why') + 3.2, bs('myth'))   # factory section: add mechanical groove
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * U
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .34 * gain(tt)); put(mus, pluck(nf(semi), d * U + .3, .6), tt, .18 * gain(tt))
            tt += d * U
        r = ROOT[bi]; third = 4
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pluck(nf(r + third - 12), .2, .4), bt + k * U, .16 * gain(bt))
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .05 * gain(bt))
        put(mus, tamb(), bt + 2 * U, .05 * gain(bt))
        if fac[0] <= bt < fac[1]:
            for k in range(4): put(mus, kick(.2), bt + k * U, .35 * gain(bt)); put(mus, clank() * .3, bt + k * U + U / 2, .12 * gain(bt))
    t0 += 32 * U
for c in (5, 9, 12, 17): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.3, .35)
put(mus, glassbell(nf(29), 2.4), DUR - 2.3, .3)
def spooky(a, b, f=41):
    put(mus, drone(b - a, f), a, .5); k = 0
    while a + k * .5 < b: put(mus, pizz(nf([5, 4, 5, 3][k % 4] - 24), .45), a + k * .5, .55); k += 1
for a, b in dark: spooky(a, b)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def honk():
    t = t_(.35); f = 330 + 60 * np.sin(2*np.pi*7*t); s = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .5 + np.sin(2*np.pi*np.cumsum(f)/SR)
    return lpf(s, 1800) * env(len(t), .01, .1)
def horn(d=1.4):
    t = t_(d); return lpf(sum(np.sin(2*np.pi*110*k*t) / k for k in range(1, 8)), 700) * env(len(t), .08, .3)
def chop():
    t = t_(.25); return (lpf(rng.normal(0, 1, len(t)), 2500) + np.sin(2*np.pi*140*t)) * np.exp(-t * 30)
def rustle(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2000, 8000) * (.4 + .6 * np.abs(np.sin(2*np.pi*3*t))) * env(len(t), .1, .2)
def coins(t0, n=8):
    for i in range(n): put(fx, clink(3000 + rng.uniform(0, 1500)), t0 + i * .07 + rng.uniform(0, .03), .25)
def machinerun(d):
    t = t_(d); return (lpf(np.sign(np.sin(2*np.pi*6*t)) * .4 + rng.normal(0, .5, len(t)), 600) + np.sin(2*np.pi*60*t) * .2) * env(len(t), .2, .3)
def whirr_down(d=1.2):
    t = t_(d); f = 220 * np.exp(-t * 2.5) + 20; return np.sin(2*np.pi*np.cumsum(f)/SR) * env(len(t), .01, .3) * .6
def bloop():
    t = t_(.25); f = 500 + 900 * t / .25; return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/.25) ** 2
# hook
put(fx, pop(), W('Echter') + .1, .25); put(fx, pop(), W('Plastik') , .3); put(fx, boing(.5, 260), W('streitet'), .2)
put(fx, whoosh(.6), W('Dabei') - .15, .3); put(fx, honk(), W('Gänsefedern') + .1, .35); shimmer(W('Gänsefedern'), .2); put(fx, stamp(), W('Gänsefedern'), .4)
put(fx, whoosh(.8, 150, 1500), W('Und') - .1, .3); put(fx, riser(.7), W('retten') - .7, .25); put(fx, glassbell(nf(29), 1.2), W('retten'), .25)
# forest
put(fx, whoosh(.6), bs('forest') - .1, .3); put(fx, chop(), W('1554') + .2, .35); put(fx, chop(), W('1554') + .6, .35)
put(fx, stamp(), W('verbietet'), .5); put(fx, chop(), W('hauen'), .25); coins(W('Rappen') + .1, 8)
put(fx, whoosh(.6), W('Im') - .1, .25); k = 0
while W('Im') + k * .3 < W('Förster'): put(fx, step(), W('Im') + k * .3, .15); k += 1
put(fx, ding(), W('Familien'), .2)
put(fx, whoosh(.5), W('Förster') - .1, .25); put(fx, riser(.6), wVerw - .6, .25); put(fx, stamp(), wVerw, .5); put(fx, boom(1.2), wVerw, .4); put(fx, heart(), wVerw + .5, .3)
# feather
put(fx, whoosh(.6), bs('feather') - .1, .3); put(fx, honk(), W('Gänsefedern', bs('feather')) + .05, .35); put(fx, rustle(.8), W('Gänsefedern', bs('feather')), .2)
shimmer(W('grün', bs('feather')), .2); put(fx, stamp(), W('grün', bs('feather')), .35)
put(fx, whoosh(.5), W('Die', bs('feather')) - .1, .25); put(fx, ding(), W('weit'), .2); shimmer(W('Kerzen'), .15); put(fx, stamp(), W('anzünden'), .35)
put(fx, whoosh(.4), W('nadeln') - .3, .2); put(fx, rustle(.6), W('nadeln') - .2, .2); put(fx, ding(), W('nie'), .3)
# america
put(fx, whoosh(.7), bs('america') - .1, .3); put(fx, horn(1.4), W('Auswanderer'), .35); put(fx, stamp(), W('Amerika'), .4)
put(fx, whoosh(.5), W('Kaufhäuser') - .1, .25); put(fx, ding(), W('Kaufhäuser') + .1, .2); put(fx, riser(.6), W('zweieinhalb') - .6, .25); put(fx, stamp(), W('zweieinhalb'), .45)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('Bürsten'), .45)
put(fx, whoosh(.6), W('In', bs('why')) - .1, .3); put(fx, machinerun(W('Krise') - W('In', bs('why'))), W('In', bs('why')), .3)
put(fx, whirr_down(1.2), W('Krise') - .1, .4); put(fx, stamp(), W('Krise'), .5); put(fx, boom(1.0), W('Krise'), .35)
put(fx, whoosh(.5), W('Sie', bs('why')) - .1, .25); put(fx, machinerun(2.5), W('Sie', bs('why')), .25)
for i in range(4): put(fx, pop(), W('bunte') + i * .2, .25)
put(fx, bloop(), W('grünes'), .3); put(fx, boing(.6, 140), W('Plastik', W('grünes')) + .3, .35)
# machine
put(fx, whoosh(.6), bs('machine') - .1, .3); put(fx, stamp(), W('schließen'), .5); put(fx, heart(), W('schließen') + .4, .3)
put(fx, whoosh(.6, 200, 2500), W('Stattdessen') - .1, .3); put(fx, rustle(1.0), W('Tannen'), .15)
put(fx, whoosh(.5), W('Maschinen') - .25, .25); put(fx, clank(), W('Maschinen'), .3); shimmer(W('Maschinen'), .2); put(fx, machinerun(3.0), W('Maschinen') + .2, .25)
put(fx, riser(.9), W('800.000') - .9, .25); put(fx, stamp(), W('800.000'), .5); coins(W('800.000') + .1, 10)
# myth
put(fx, whoosh(.6), bs('myth') - .1, .3); put(fx, boing(.6, 220), W('Klobürsten-Legende'), .3); put(fx, pop(), W('Netz'), .25)
put(fx, ding(), W('1930'), .25); put(fx, whoosh(.5), W('US-Archiv') - .2, .25); put(fx, rustle(.9), W('nachgeforscht'), .2)
put(fx, riser(.5), wKein - .5, .25); put(fx, stamp(), wKein, .55); put(fx, boom(1.0), wKein, .35)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, glassbell(nf(29), 1.4), W('schonen'), .25); shimmer(W('schonen'), .2)
put(fx, whoosh(.5), W('Heute') - .1, .25)
for i in range(12): put(fx, clink(1800 + i * 90), W('fünf') - .5 + i * ((W('Jahre', W('siebzehn')) - W('fünf') + .6) / 12), .2)
put(fx, stamp(), W('siebzehn') + .3, .5); put(fx, honk(), W('echter'), .4)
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

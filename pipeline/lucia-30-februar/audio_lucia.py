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
# eigene Melodie (selbst komponiert): ruhige Winter-Weise in d-Moll/F-Dur, Celesta + Zupf + Pizzicato
MEL = [[(2,1),(5,1),(9,2)], [(7,1),(5,1),(4,2)], [(5,1),(4,1),(2,1),(0,1)], [(2,4)],
       [(9,1),(10,1),(12,2)], [(10,1),(9,1),(7,2)], [(5,1),(7,1),(9,1),(4,1)], [(2,4)]]
ROOT = [2, 10, 5, 9, 5, 0, 10, 2]; THIRD = [3, 4, 4, 4, 4, 4, 4, 3]
U = .27
W = wt
wF = W('falschen'); wK = W('Krieg'); wV = W('vergisst')
dark = [(wF - .2, wF + .9), (wK - .3, wK + 1.4), (wV - .2, wV + .9)]
def gain(t):
    for a, b in dark:
        if a <= t < b: return .2
    return 1.0
camp = (bs('war'), bs('feb30') + 2.5)
END = DUR - 2.6; t0 = 0.0
while t0 < END:
    for bi in range(8):
        bt = t0 + bi * 4 * U
        if bt > END: break
        tt = bt
        for semi, d in MEL[bi]:
            if tt < END: put(mus, celesta(nf(semi + 12), d * U + .5), tt, .34 * gain(tt)); put(mus, pluck(nf(semi), d * U + .3, .6), tt, .16 * gain(tt))
            tt += d * U
        r = ROOT[bi]
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pluck(nf(r + THIRD[bi] - 12), .2, .4), bt + k * U, .15 * gain(bt))
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .06 * gain(bt))
        put(mus, tamb(), bt + 2 * U, .05 * gain(bt))
        if camp[0] <= bt < camp[1]:
            for k in range(4): put(mus, snare(.12), bt + k * U, (.22 if k % 2 else .12) * gain(bt))
            put(mus, kick(.25), bt, .3 * gain(bt))
    t0 += 32 * U
for c in (2, 5, 9, 14): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.3, .35)
put(mus, glassbell(nf(26), 2.4), DUR - 2.3, .3)
def spooky(a, b, f=37):
    put(mus, drone(b - a, f), a, .5); k = 0
    while a + k * .5 < b: put(mus, pizz(nf([2, 1, 2, 0][k % 4] - 24), .45), a + k * .5, .55); k += 1
for a, b in dark: spooky(a, b)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def rip():
    t = t_(.18); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * (1 - t / .18) * (.6 + .4 * np.sin(2*np.pi*60*t))
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 3000, 9000) * np.exp(-t * 90)
def churchbell(f=330, d=2.5):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(.5, 1.2), (1, 1.6), (1.19, 2.2), (1.5, 2.5), (2, 3.5), (2.74, 5)]) * env(len(t), .003, .3) / 3
def trumpet(f, d=.4):
    t = t_(d); return lpf(sum(np.sin(2*np.pi*f*k*t) / k ** .9 for k in range(1, 9)), 2200) * env(len(t), .03, .1) * .5
def rips(t0, n, dur):
    for i in range(n): put(fx, rip(), t0 + i * dur / max(1, n - 1), .32)
# hook
k = 0
while k * .45 < bs('why') - 1.0: put(fx, step(), .3 + k * .45, .1); k += 1
put(fx, ding(), W('13') + .05, .22); shimmer(W('Lichterkrone'), .2); put(fx, pop(), W('Safranbrötchen'), .3)
put(fx, whoosh(.6), W('Doch') - .15, .3); put(fx, riser(.6), wF - .6, .25); put(fx, stamp(), wF, .5); put(fx, boom(1.0), wF, .35)
put(fx, whoosh(.5), W('Schuld') - .1, .25); rips(W('30') - .9, 4, .7); put(fx, stamp(), W('30'), .45); shimmer(W('30'), .25); put(fx, boing(.5, 260), W('hatte'), .2)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3)
put(fx, whoosh(.6, 150, 1500), W('Im', bs('why')) - .1, .25); put(fx, wind(2.5), W('Im', bs('why')), .25); put(fx, stamp(), W('längste', bs('why')), .35)
put(fx, whoosh(.5), W('Doch', bs('why')) - .1, .25)
for i in range(11): put(fx, tick(), W('elf') - .3 + i * .08, .35)
put(fx, stamp(), W('elf'), .4); put(fx, whoosh(.6), W('Über') - .1, .25); put(fx, riser(.7), W('Tage', bs('why')) - .7, .25); put(fx, stamp(), W('Tage', bs('why')), .45)
# pope
put(fx, whoosh(.6), bs('pope') - .1, .3); put(fx, churchbell(330), W('1582'), .3); put(fx, stamp(), W('Papst'), .35)
put(fx, whoosh(.5), W('Auf', bs('pope')) - .1, .25); rips(W('15') - .9, 11, .85); put(fx, stamp(), W('Zehn', bs('pope')), .5); put(fx, boom(.9), W('Zehn', bs('pope')), .3)
put(fx, whoosh(.5), W('Das', bs('pope')) - .1, .25); put(fx, stamp(), W('nicht', bs('pope')), .45); put(fx, honk() if False else boing(.5, 150), W('nicht', bs('pope')) + .2, .25)
# plan
put(fx, whoosh(.6), bs('plan') - .1, .3); put(fx, ding(), W('Idee'), .3); shimmer(W('Idee'), .2)
put(fx, whoosh(.5), W('Statt') - .1, .25)
for i in range(8): put(fx, pop(), W('vierzig') + i * .14, .18)
put(fx, stamp(), W('Schalttage', bs('plan')), .35); put(fx, whoosh(.5), W('Im', bs('plan')) - .1, .25); put(fx, ding(), W('klappt'), .3); put(fx, stamp(), W('29'), .35)
# war
put(fx, whoosh(.7, 150, 1500), bs('war') - .1, .3); put(fx, riser(.8), wK - .8, .25)
for i in range(3): put(fx, boom(1.2), wK - .1 + i * .7, .45); put(fx, thud(), wK + i * .7, .3)
put(fx, stamp(), wK, .4); put(fx, whoosh(.5), W('1704') - .1, .25); put(fx, ding(), W('1704'), .2); put(fx, rip(), W('1708') - .1, .3)
put(fx, stamp(), wV, .5); put(fx, heart(), wV + .4, .3); put(fx, whoosh(.5), W('Jetzt') - .1, .25)
for i in range(3): put(fx, pop(), W('Jetzt') + i * .3, .22)
put(fx, boing(.6, 200), W('keinem'), .3); put(fx, stamp(), W('keinem'), .35)
# feb30
put(fx, whoosh(.6), bs('feb30') - .1, .3)
for i, f in enumerate([392, 523, 659, 784]): put(fx, trumpet(f, .35 if i < 3 else .8), W('König') + i * .16, .3)
put(fx, stamp(), W('zurück'), .45); put(fx, whoosh(.5), W('Dafür') - .1, .25); put(fx, boing(.5, 180), W('fehlt'), .25)
rips(W('30', bs('feb30')) - .55, 2, .45); put(fx, riser(.6), W('30', bs('feb30')) - .6, .25); put(fx, stamp(), W('30', bs('feb30')), .5); shimmer(W('30', bs('feb30')), .3); put(fx, glassbell(nf(26), 1.4), W('30', bs('feb30')), .3)
put(fx, whoosh(.6), W('In', bs('feb30')) - .1, .25); put(fx, churchbell(392), W('heiratet') - .1, .35); put(fx, churchbell(330), W('heiratet') + .6, .3); shimmer(W('Paar'), .2)
# switch
put(fx, whoosh(.6), bs('switch') - .1, .3); put(fx, stamp(), W('radikal'), .45)
put(fx, whoosh(.5), W('Auf', bs('switch')) - .1, .25); rips(W('1', bs('switch')) - .9, 12, .85); put(fx, stamp(), W('Elf'), .5); put(fx, boom(.9), W('Elf'), .3)
# payoff
put(fx, whoosh(.7, 200, 2500), bs('payoff') - .1, .3); put(fx, boing(.5, 260), W('Lucia', bs('payoff')), .25); put(fx, stamp(), W('stur'), .35)
put(fx, whoosh(.6, 150, 1500), W('Die', W('Dezember', bs('payoff'))) - .1, .25); put(fx, wind(2.5), W('heute', bs('payoff')), .2); put(fx, ding(), W('21'), .3)
put(fx, whoosh(.5), W('Ein', bs('payoff')) - .1, .25); shimmer(W('Lichterfest'), .2); put(fx, riser(.7), W('Woche') - .7, .25); put(fx, stamp(), W('Woche'), .5); put(fx, boing(.7, 140), W('früh') + .1, .35)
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

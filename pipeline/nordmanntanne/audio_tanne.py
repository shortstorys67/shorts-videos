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
# ---------------- music: eigene Bergvolk-Miniatur in a-Moll (gezupfte Laute + Pizzicato + Glocke), selbst komponiert + synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def celesta(f, d):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*4*f*t)*np.exp(-t*7) + .12*np.sin(2*np.pi*2*f*t)) * np.exp(-t*3.2) * env(len(t), .002, .12)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pizz(f, d=.3):
    t = t_(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)) * np.exp(-t*12) * env(len(t), .003, .05)
mus = np.zeros(N)
# melody (semitones from C4), 8 bars of 4 beats
MEL = [[(9,1),(12,1),(11,1),(9,1)], [(7,2),(4,2)], [(5,1),(7,1),(9,1),(5,1)], [(4,4)],
       [(9,1),(12,1),(14,1),(12,1)], [(11,2),(7,2)], [(9,1),(7,1),(5,1),(4,1)], [(9,4)]]
ROOT = [9, 7, 5, 4, 9, 7, 2, 9]
U = .25
W = wt
wSeil = W('Seil'); wBrech = W('brechen'); wTod = W('Tod'); wAeste = W('Äste'); wHaelt = W('hält')
dark = [(wSeil - .1, wSeil + 1.0), (wAeste - .2, wTod + 1.0), (wHaelt - .1, wHaelt + .6)]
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
            if tt < END:
                if d >= 2: put(mus, mando(nf(semi + 12), d * U), tt, .16 * gain(tt))
                else: put(mus, pluck(nf(semi + 12), d * U + .35, .6), tt, .4 * gain(tt))
            tt += d * U
        r = ROOT[bi]; third = 3 if r in (9, 2, 4) else 4
        put(mus, pizz(nf(r - 24)), bt, .55 * gain(bt)); put(mus, pizz(nf(r - 17)), bt + 2 * U, .4 * gain(bt))
        for k in (1, 3): put(mus, pluck(nf(r + third - 12), .2, .4), bt + k * U, .18 * gain(bt))
        if bi % 4 == 0: put(mus, glassbell(nf(r + 24), 1.0), bt, .05 * gain(bt))
        put(mus, tamb(), bt + 2 * U, .05 * gain(bt))
    t0 += 32 * U
for c in (9, 12, 16, 21): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.5, .35)
put(mus, glassbell(nf(33), 2.4), DUR - 2.5, .3)
def spooky(a, b, f=41):
    put(mus, drone(b - a, f), a, .5); k = 0
    while a + k * .5 < b: put(mus, pizz(nf([9, 8, 9, 7][k % 4] - 24), .45), a + k * .5, .55); k += 1
spooky(wSeil - .1, wSeil + 1.0); spooky(wAeste - .2, wTod + 1.0, 39)
fx = np.zeros(N)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def shimmer(t0, g=.22):
    for i in range(10): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, .8), g)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def crack():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 600, 5000) * np.exp(-t * 40) * 2 + np.sin(2*np.pi*160*t) * np.exp(-t*30)
def snapwood():
    t = t_(.5); return bpf(rng.normal(0, 1, len(t)), 300, 4000) * (np.exp(-t * 18) + .5 * np.exp(-((t - .12) ** 2) / .0004)) * 2
def rustle(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2000, 8000) * (.4 + .6 * np.abs(np.sin(2*np.pi*3*t))) * env(len(t), .1, .2)
def bird():
    t = t_(.35); f = 3200 + 900 * np.sin(2*np.pi*9*t); return np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*t/.35) ** 2
def engine_(d):
    t = t_(d); return lpf(np.sign(np.sin(2*np.pi*38*t)) + .5 * rng.normal(0, 1, len(t)), 400) * env(len(t), .3, .5)
def coins(t0, n=8):
    for i in range(n): put(fx, clink(3000 + rng.uniform(0, 1500)), t0 + i * .07 + rng.uniform(0, .03), .25)
def climbsteps(t0, t1, dt=.22, g=.22):
    k = 0
    while t0 + k * dt < t1: put(fx, scrape() if k % 2 else step(), t0 + k * dt, g); k += 1
def pops(t0, n=6, dt=.12):
    for i in range(n): put(fx, pop(), t0 + i * dt, .22)
# hook
put(fx, glassbell(nf(33), 1.2), W('Weihnachtsbaum'), .2); shimmer(W('Weihnachtsbaum'), .18)
put(fx, whoosh(.6, 200, 2500), W('Mensch') - .2, .35); put(fx, wind(3.5), W('Mensch'), .2); climbsteps(W('Mensch'), W('Vierzig'), .18, .2)
put(fx, riser(1.0), W('Vierzig') - 1.0, .3); put(fx, stamp(), W('Vierzig'), .55); put(fx, boom(1.0), W('Vierzig'), .35)
put(fx, stamp(), wSeil - .1, .4); put(fx, creak(.8, 120), wSeil, .3)
# origin
put(fx, whoosh(.6), bs('origin') - .1, .3); put(fx, bird(), W('Namen') , .12); put(fx, ding(), W('Alexander'), .2); put(fx, bird(), W('Nordmann') + .3, .1)
put(fx, whoosh(.5), W('Er', bs('origin')) - .1, .25); shimmer(W('entdeckt'), .2); put(fx, stamp(), W('Kaukasus'), .4)
put(fx, whoosh(.9, 150, 1500), W('freier') - .1, .3); put(fx, riser(.8), W('sechzig') - .8, .25); put(fx, stamp(), W('sechzig'), .5); put(fx, boom(1.0), W('sechzig'), .25)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 280), W('Weißt'), .3); put(fx, stamp(), W('klettern', bs('why')), .4)
put(fx, whoosh(.5), W('Tannenzapfen') - .1, .25); put(fx, ding(), W('aufrecht'), .2)
put(fx, riser(.5), W('zerfallen') - .5, .25); put(fx, stamp(), W('zerfallen'), .4); put(fx, rustle(1.6), W('zerfallen'), .3); pops(W('zerfallen') + .1, 8, .1)
put(fx, whoosh(.5), W('Boden') - .1, .25); put(fx, boing(.5, 200), W('Schuppen'), .3)
put(fx, whoosh(.6, 200, 2500), W('Also') - .1, .3); put(fx, pop(), W('gepflückt'), .3); put(fx, stamp(), W('gepflückt'), .35); put(fx, rustle(.8), W('Krone'), .2)
# georgia
put(fx, whoosh(.6), bs('georgia') - .1, .3); put(fx, bird(), W('Ratscha') + .2, .12); put(fx, ding(), W('Ratscha'), .2); put(fx, stamp(), W('Georgien'), .4)
put(fx, whoosh(.5), W('Jeden') - .1, .25); put(fx, wind(4), W('Jeden'), .22); climbsteps(W('klettern', bs('georgia')), W('dreißig'), .2, .2); put(fx, stamp(), W('dreißig'), .45)
put(fx, whoosh(.5), W('Oft', bs('georgia')) - .1, .25); put(fx, stamp(), W('Gurt'), .35); put(fx, stamp(), W('Helm'), .35)
put(fx, creak(.7, 100), wAeste - .1, .35); put(fx, riser(.4), wBrech - .4, .25); put(fx, snapwood(), wBrech, .6); put(fx, crack(), wBrech + .05, .4); put(fx, boom(1.2), wBrech + .1, .35)
put(fx, heart(), W('Immer'), .3); put(fx, heart(), W('Immer') + .7, .3)
# journey
put(fx, whoosh(.7), bs('journey') - .1, .3); put(fx, engine_(4.2), bs('journey'), .22); put(fx, pop(), W('Westen'), .2); put(fx, stamp(), W('Dänemark'), .4)
put(fx, whoosh(.5), W('Dort') - .1, .25); pops(W('springen'), 6, .12); shimmer(W('Samen', bs('journey')), .2)
put(fx, whoosh(.5), W('Bis', bs('journey')) - .1, .25); put(fx, riser(1.4), W('sieben') - 1.4, .22); put(fx, stamp(), W('sieben'), .45); put(fx, ding(), W('Jahre') + .2, .2)
# fair
put(fx, whoosh(.6), bs('fair') - .1, .3); put(fx, ding(), W('Försterin'), .2); put(fx, stamp(), W('ändern'), .35)
put(fx, pop(), W('Gurte'), .3); put(fx, pop(), W('Helme'), .3); put(fx, pop(), W('Training'), .3)
put(fx, riser(.5), W('viermal') - .5, .25); put(fx, stamp(), W('viermal'), .5); coins(W('viermal') + .05, 14); shimmer(W('Lohn'), .2)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, stamp(), W('33'), .45); coins(W('33') + .1, 6); put(fx, stamp(), W('Meter', bs('payoff')), .35)
put(fx, whoosh(.5), W('Und', bs('payoff')) - .1, .25); put(fx, creak(.5, 160), W('Leiter'), .25); put(fx, boing(.5, 320), W('fluchst'), .25)
put(fx, whoosh(.5, 800, 4000), wHaelt, .3); put(fx, clink(2400), wHaelt + .55, .4); put(fx, thud(.4), wHaelt + .58, .3)
put(fx, whoosh(.7, 200, 2500), W('Denk') - .1, .3); put(fx, wind(3), W('Denk'), .18); put(fx, riser(.8), W('vierzig', bs('payoff')) - .8, .25)
put(fx, stamp(), W('vierzig', bs('payoff')), .45); put(fx, glassbell(nf(33), 1.6), W('geklettert', bs('payoff')), .3); shimmer(W('geklettert', bs('payoff')) + .3, .22)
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

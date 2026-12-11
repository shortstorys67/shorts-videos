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
# ---------------- Musik: eigene Abenteuer-Miniatur in d-Moll (selbst komponiert), Pizzicato-Ostinato + Streicher, Finale in D-Dur – alles synthetisiert ----------------
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .4, .5) * .12
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def beep(d=.12, f=780):
    t = t_(d); return np.sin(2*np.pi*f*t) * env(len(t), .004, .02)
mus = np.zeros(N)
E = .2  # Achtel (~150 bpm)
# 4 Takte Ostinato: Akkorde Dm, Bb, F, A (Grundtöne)
PROG = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (5, [5, 9, 12]), (4, [4, 9, 13])]
PROG_MAJ = [(2, [2, 6, 9]), (7, [7, 11, 14]), (9, [9, 13, 16]), (2, [2, 6, 9])]
ARP = [0, 1, 2, 1, 2, 1, 0, 2]
tEndStorm = bs('why'); tMaj = bs('proof')
quiet = [(bs('hear') - .1, W('auch', bs('hear')) - .05)]   # Stille beim Lauschen
def g(t):
    for a, b in quiet:
        if a <= t < b: return 0.12
    return 1.0
t0 = .0; END = DUR - 2.2
while t0 < END:
    prog = PROG_MAJ if t0 >= tMaj else PROG
    for root, ch in prog:
        bt = t0
        if bt >= END: break
        for k in range(8):
            tt = bt + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[ARP[k]] + 12), .35, .6), tt, .35 * g(tt))
        put(mus, bass(nf(root - 24), .9), bt, .7 * g(bt)); put(mus, bass(nf(root - 24), .5), bt + 4 * E, .5 * g(bt))
        put(mus, strings([nf(c) for c in ch], 8 * E + .3), bt, (1.1 if bs('storm') <= bt < tEndStorm else .7) * g(bt))
        if bs('storm') <= bt < tEndStorm or bs('signal') <= bt < bs('hear'):
            for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .35)
            put(mus, snare(), bt + 2 * E, .2); put(mus, snare(), bt + 6 * E, .2)
        t0 += 8 * E
for a, b in quiet: put(mus, drone(b - a, 73.4), a, .35)
for c in (2, 6, 9, 14): put(mus, celesta(nf(c + 12), 2.4), DUR - 2.0, .7)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def thunder(d=2.2):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 300) * (np.exp(-t * 2) + .5 * np.exp(-((t - .4) ** 2) * 30)) * 2
def rainnoise(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2000, 9000) * env(len(t), .4, .6) * .5
def cheer(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 3500) * env(len(t), .1, .5) * (.7 + .3 * np.sin(2*np.pi*7*t))
def laugh(d=1.0):
    sig = np.zeros(int(SR*d))
    for k in range(int(d / .16)):
        t = t_(.12); put(sig, np.sin(2*np.pi*(220 + 40*(k%2))*t) * np.sin(np.pi*t/.12) * (1 + .3*np.sin(2*np.pi*30*t)), k * .16, .5)
    return lpf(sig, 2000)
def ticker(d):
    sig = np.zeros(int(SR*d))
    for k in range(int(d / .09)): put(sig, shutter(), k * .09, .5)
    return sig
def snap():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 1500, 8000) * np.exp(-t * 35) * 1.5
def fanfare(t):
    for i, (s, d) in enumerate([(14, .15), (14, .15), (14, .15), (21, .6)]):
        tt = t + sum(x[1] for x in [(14, .15), (14, .15), (14, .15), (21, .6)][:i]); put(fx, tuba(nf(s), d + .1) * 1.0, tt, .5); put(fx, tuba(nf(s + 4), d + .1), tt, .3)
# Wetter-Atmosphäre
for a, b, gg in [(0, bs('hook') + 5, .5), (bs('storm') + 1.5, bs('why'), .6), (bs('signal'), bs('hear') + 5, .45), (bs('doubt') + 1.5, bs('proof'), .35)]:
    put(fx, rainnoise(b - a), a, gg); put(fx, wind(b - a), a, gg * .8)
# hook
put(fx, thunder(), .4, .45); put(fx, riser(.7), W('Buchstabe') - .7, .25)
for i in range(3): put(fx, beep(), W('Buchstabe') + i * .2, .4)
put(fx, stamp(), W('Buchstabe'), .45); put(fx, whoosh(.5), W('Und') - .1, .3); put(fx, stamp(), W('zwei'), .5)
# kabel
put(fx, whoosh(.6), bs('kabel') - .1, .3); put(fx, stamp(), W('1901'), .35); put(fx, ticker(2.0), W('Nachrichten'), .25); put(fx, stamp(), W('Kabel', bs('kabel')), .45)
# marconi
put(fx, whoosh(.6), bs('marconi') - .1, .3); put(fx, ding(), W('Guglielmo'), .25); put(fx, stamp(), W('ohne'), .5); put(fx, snap(), W('ohne') + .3, .4)
# experts
put(fx, whoosh(.6), bs('experts') - .1, .3); put(fx, laugh(1.4), W('lachen'), .45); put(fx, stamp(), W('lachen'), .35)
put(fx, whoosh(.5), W('Erde', bs('experts')) - .1, .3); put(fx, whoosh(.8, 600, 5000), W('Wellen', bs('experts')), .35); put(fx, boing(.6, 300), W('davon'), .35); put(fx, stamp(), W('davon'), .45)
# storm
put(fx, whoosh(.6), bs('storm') - .1, .3); for_ = [put(fx, clank(), W('20') + i * .12, .12) for i in range(5)]; put(fx, stamp(), W('60'), .4)
put(fx, thunder(2.5), W('Sturm', bs('storm')) - .1, .6); put(fx, creak(1.2, 90), W('Sturm', bs('storm')) + .3, .35); put(fx, boom(1.6), W('um', bs('storm')), .55); put(fx, stamp(), W('um', bs('storm')), .5)
put(fx, whoosh(.5), W('Station') - .1, .3); put(fx, creak(1.0, 80), W('Amerika') - .2, .3); put(fx, boom(1.4), W('weggeweht'), .5); put(fx, stamp(), W('weggeweht'), .5)
# why
put(fx, whoosh(.6), bs('why') - .1, .3); put(fx, boing(.5, 260), W('Weißt'), .3); put(fx, stamp(), W('Neufundland'), .45)
put(fx, whoosh(.5), W('Antenne') - .1, .3); put(fx, whoosh(1.4, 400, 4000), W('Draht'), .3); put(fx, stamp(), W('150'), .5)
put(fx, whoosh(.5), W('Drache', bs('why')) - .1, .3); put(fx, snap(), W('los'), .6); put(fx, whoosh(1.0, 300, 3000), W('los') + .05, .4); put(fx, pop(), W('versagt'), .6); put(fx, stamp(), W('versagt'), .45)
# signal
put(fx, thunder(2.4), bs('signal'), .55); put(fx, stamp(), W('12'), .35); put(fx, stamp(), W('hält'), .5); put(fx, ding(), W('hält') + .1, .25)
put(fx, whoosh(.5), W('Verabredet') - .1, .3)
for i in range(6): put(fx, beep(.08, 700), W('morst') + i * .22, .25)
put(fx, stamp(), W('S', bs('signal')), .45)
for i in range(3): put(fx, beep(.12, 700), W('Drei', bs('signal')) + i * .18, .4)
# hear
put(fx, whoosh(.6), bs('hear') - .1, .25); put(fx, heart(), bs('hear') + .3, .4); put(fx, heart(), bs('hear') + 1.0, .4)
tp = W('piep', bs('hear'))
for i, d in enumerate([0, None, None]):
    tt = tp if i == 0 else W('piep', tt + .15)
    put(fx, beep(.16, 760), tt, .35)
put(fx, whoosh(.5), W('Hören') - .1, .25); put(fx, stamp(), W('auch', bs('hear')), .5); put(fx, cheer(1.0), W('auch', bs('hear')), .3); put(fx, ding(), W('auch', bs('hear')), .3)
# iono
put(fx, whoosh(.6), bs('iono') - .1, .3); put(fx, riser(1.2), bs('iono') + .2, .3); put(fx, stamp(), W('3000'), .5); put(fx, stamp(), W('Erdkrümmung'), .4)
put(fx, whoosh(.5), W('Grund') - .1, .3); put(fx, drone(2.0, 110), W('geladene'), .3); put(fx, boing(.6, 400), W('zurück', bs('iono')), .3); put(fx, stamp(), W('Ionosphäre'), .55); put(fx, ding(), W('Ionosphäre'), .35)
# doubt
put(fx, whoosh(.6), bs('doubt') - .1, .3); put(fx, ticker(1.6), bs('doubt') + .2, .2); put(fx, stamp(), W('schwach'), .45)
put(fx, whoosh(.5), W('Kabelgesellschaft') - .3, .3); put(fx, riser(.7), W('Klage') - .7, .3); put(fx, boom(1.4), W('Klage'), .55); put(fx, stamp(), W('Klage'), .55)
# proof
put(fx, whoosh(.6), bs('proof') - .1, .3); put(fx, ticker(2.2), W('Gerät'), .3); put(fx, stamp(), W('Zeugen', bs('proof')), .5); put(fx, cheer(1.2), W('Zeugen', bs('proof')), .3)
put(fx, whoosh(.5), W('1909') - .1, .3); fanfare(W('1909')); put(fx, stamp(), W('Nobelpreis'), .5); put(fx, cheer(1.6), W('Nobelpreis'), .4)
# payoff
put(fx, whoosh(.6), bs('payoff') - .1, .3)
for i in range(3): put(fx, beep(.1, 760), W('drei', bs('payoff')) + i * .16, .3)
put(fx, pop(), W('zwei', bs('payoff')), .4); put(fx, stamp(), W('Drachen', bs('payoff')), .45)
put(fx, whoosh(.5), W('An', bs('payoff')) - .1, .3); put(fx, riser(.6), W('Schnur') - .6, .3); put(fx, boing(.9, 160), W('Schnur') - .05, .5); put(fx, stamp(), W('Schnur'), .55); put(fx, boom(1.2), W('Schnur'), .3)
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

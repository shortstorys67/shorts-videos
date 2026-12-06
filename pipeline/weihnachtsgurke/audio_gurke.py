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
B = lambda n: beats[n]
def wts(word, a, b):
    return [w['s'] for w in tl['words'] if a <= w['s'] < b and w['w'].strip('.,:?!… ') == word]
# ---------------- music: original playful polka (selbst komponiert/synthetisiert) ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1600) * env(len(t), .35, .6)
fx_m = np.zeros(N)
bs = lambda n: B(n)['s']; be = lambda n: B(n)['e']
Q = .3  # eighth note
# 4-bar loops of (root, chord) and melody in scale degrees (semitones from C)
PROG_MAJ = [(0, [0, 4, 7]), (7, [7, 11, 14]), (9, [9, 12, 16]), (5, [5, 9, 12])]
PROG_MIN = [(9, [9, 12, 16]), (5, [5, 9, 12]), (4, [4, 8, 11]), (9, [9, 12, 16])]
MEL_MAJ = [[7, None, 9, 7, 4, None, 0, None], [2, None, 4, 5, 7, None, None, None], [9, 7, 9, 12, 11, None, 9, None], [7, 5, 4, 2, 0, None, None, None]]
MEL_MIN = [[9, None, None, 12, 11, None, 9, None], [5, None, None, 9, 7, None, None, None], [8, None, 11, None, 4, None, None, None], [9, None, None, None, None, None, None, None]]
def mood(t):
    if bs('legend') + 1.0 <= t < bs('shop'): return 'min'
    return 'maj'
def gain(t):
    if t < bs('rule'): return .75
    if bs('legend') <= t < bs('shop'): return .7
    if bs('payoff') + .2 <= t < bs('payoff') + 3.6: return .35
    return 1.0
t = 0.15; bar = 0; END = DUR - 2.4
while t < END:
    m = mood(t); prog = PROG_MAJ if m == 'maj' else PROG_MIN; mel = MEL_MAJ if m == 'maj' else MEL_MIN
    root, ch = prog[bar % 4]; g = gain(t)
    for k in range(8):
        tt = t + k * Q
        if tt > END: break
        if m == 'maj':
            if k % 2 == 0: put(mus, tuba(nf(C4 + root - 24 + (7 if k % 4 == 2 else 0)), .28), tt, .5 * g)
            else:
                for c in ch: put(mus, pluck(nf(C4 + c), .25, .6), tt, .12 * g)
                put(mus, tamb(), tt, .1 * g)
        else:
            if k == 0: put(mus, pad(nf(C4 + root - 24), 8 * Q + .5), tt, .3 * g)
            if k % 4 == 0: put(mus, bass(nf(C4 + root - 24), .5), tt, .4 * g)
        nt = mel[bar % 4][k]
        if nt is not None:
            if m == 'maj': put(mus, musicbox(nf(C4 + nt + 12), Q * 2 + .3), tt, .4 * g)
            else: put(mus, glassbell(nf(C4 + nt + 12), 1.2), tt, .3 * g)
    t += 8 * Q; bar += 1
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.4), DUR - 2.3, .35)
put(mus, glassbell(nf(C4 + 24), 2.2), DUR - 2.3, .3)
# ---------------- sfx ----------------
fx = np.zeros(N)
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def stamp():
    return thud(.35) * .8 + bpf(rng.normal(0, 1, int(SR*.35)), 300, 2000) * np.exp(-t_(.35)*30) * .5
def crowd(d):
    t = t_(d); s = np.zeros(len(t))
    for k in range(10): s += bpf(rng.normal(0, 1, len(t)), 300 + k*90, 900 + k*150) * (.5 + .5*np.sin(2*np.pi*(1.5+k*.3)*t + k))
    return s * env(len(t), .4, .8) / 5
def fwork():
    t = t_(1.2); return (lpf(rng.normal(0, 1, len(t)), 400) * 2 * np.exp(-t*5) + bpf(rng.normal(0,1,len(t)), 3000, 9000) * (rng.random(len(t)) > .97) * np.exp(-t*2))
def jingle(t0, n=14, span=1.2):
    for i in range(n):
        tt = t_(.5); f = 2200 + rng.uniform(0, 1800); put(fx, sum(np.sin(2*np.pi*f*m*tt)*np.exp(-tt*d) for m, d in [(1, 14), (1.5, 18), (2.7, 24)]) / 2, t0 + rng.uniform(0, span), .2)
def crunch():
    t = t_(.25); return bpf(rng.normal(0, 1, len(t)), 800, 6000) * (rng.random(len(t)) > .6) * np.exp(-t * 14)
def clink(f=2600):
    t = t_(.6); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*d) for m, d in [(1, 9), (2.76, 14), (5.4, 20)]) / 2
def coin_s():
    t = t_(.3); return sum(np.sin(2*np.pi*f*t) * np.exp(-t*12) for f in (3100, 4200)) / 2
def sadhorn():
    out = np.zeros(int(SR * 1.6))
    for i, f in enumerate([196, 185, 175, 147]): put(out, tuba(f, .45 if i < 3 else .8), i * .32, 1)
    return out
def fire(d):
    t = t_(d); return lpf(rng.normal(0, 1, len(t)), 900) * .5 * env(len(t), .3, .5) + bpf(rng.normal(0, 1, len(t)), 2000, 6000) * (rng.random(len(t)) > .995) * 2
# hook
put(fx, whoosh(.5), wt('Gurke') - .7, .3); put(fx, boing(.6, 220), wt('Gurke'), .5); jingle(wt('Gurke'), 8, .6)
put(fx, ding() * .6, wt('deutscher'), .4); put(fx, stamp(), wt('deutscher'), .5)
put(fx, riser(.9), wt('nichts') - .9, .3); put(fx, boom(1.2), wt('nichts'), .5); put(fx, stamp(), wt('nichts'), .6)
# rule
put(fx, whoosh(.6, 600, 5000), wt('versteckt') - .7, .3); put(fx, clink(), wt('versteckt'), .4)
for i in range(5): put(fx, step(), wt('Wer', bs('rule')) + i * .2, .3)
put(fx, ding(), wt('findet'), .5); put(fx, pop(), wt('Extra-Geschenk'), .5); jingle(wt('Extra-Geschenk'), 12, 1.0)
put(fx, paper(.4) if 'paper' in dir() else whoosh(.4), wt('auspacken'), .3)
# why
put(fx, boing(.5, 260), wt('Weißt'), .3); put(fx, riser(.8), wt('Grün') - .8, .2)
put(fx, clink(3200), wt('perfekte'), .4); put(fx, ding() * .7, wt('Versteck'), .45)
# legend (night)
put(fx, wind(bs('shop') - bs('legend')), bs('legend'), .2); put(fx, fire(bs('shop') - bs('legend') - .5), bs('legend') + .3, .15)
put(fx, drone(4.5, 55), wt('Gefangenschaft') - .5, .35)
put(fx, clank(), wt('Gefangenschaft'), .5); put(fx, stamp(), wt('Gefangenschaft'), .5)
put(fx, heart(), wt('krank') - .1, .6); put(fx, heart(), wt('krank') + .5, .5)
put(fx, crunch(), wt('Und', wt('saure')) + .2, .7); put(fx, crunch(), wt('Und', wt('saure')) + .45, .6)
put(fx, ding(), wt('gesund'), .5); jingle(wt('gesund'), 10, .8)
put(fx, riser(.8), wt('Beweise') - .8, .3); put(fx, boom(1.2), wt('Beweise'), .5); put(fx, stamp(), wt('keine', wt('Beweise')), .6)
# shop
put(fx, whoosh(.5), bs('shop'), .3); put(fx, stamp(), wt('1880'), .6)
for i in range(3): put(fx, thud(.3), wt('Deutschland', bs('shop')) + i * .18, .3)
for w_, f in [('Früchte', 2400), ('Nüsse', 2900), ('Gemüse', 3400)]: put(fx, clink(f), wt(w_), .45); put(fx, pop(), wt(w_), .25)
for i in range(14): put(fx, coin_s(), wt('besser') + i * .09, .25)
put(fx, ding(), wt('besser'), .4)
# hit
put(fx, stamp(), wt('Hit'), .5); put(fx, crowd(4.0), wt('Hit') - .2, .45)
put(fx, boom(1.0), wt('Welthauptstadt'), .4)
for i in range(4): put(fx, fwork(), wt('Gurkenfest') + i * .25, .35)
# survey
put(fx, whoosh(.5), bs('survey'), .3); put(fx, stamp(), wt('2016'), .5)
put(fx, riser(.9), wt('91') - .9, .3); put(fx, boom(1.4), wt('91'), .6)
for i in range(5): put(fx, boing(.4, 300 + i * 40), wt('91') + .2 + i * .1, .12)
put(fx, ding(), wt('2', wt('Nur', bs('survey'))), .5)
# payoff
put(fx, ding() * .5, wt('deutscheste'), .3)
put(fx, riser(1.0), wt('amerikanisch') - 1.0, .3); put(fx, boom(1.4), wt('amerikanisch'), .6); put(fx, stamp(), wt('amerikanisch'), .6); put(fx, sadhorn(), wt('amerikanisch') + .3, .45)
put(fx, fire(be('payoff') - wt('Nur', bs('payoff'))), wt('Nur', bs('payoff')), .25)
put(fx, wind(1.8) , wt('geblasen') - .2, .35)
for i in range(6): put(fx, clink(2600 + i * 150), wt('Für', bs('payoff')) + i * .18, .25)
put(fx, stamp(), wt('Amerikaner', bs('payoff')), .6); jingle(wt('Amerikaner', bs('payoff')) + .2, 10, .8)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .75 * duck + fx * .4 * (1 - .3 * np.clip(envv / (envv.max() * .12), 0, 1))
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

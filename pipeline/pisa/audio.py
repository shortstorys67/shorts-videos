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

# ---------------- music ----------------
mus = np.zeros(N)
BPM = 132; beat = 60 / BPM; bar = beat * 2  # 6/8 feel: 2 dotted beats per bar
eighth = beat / 3
A4 = 440
def nf(semi): return A4 * 2 ** (semi / 12)
# chord roots (semitones from A4): Am  E  Am  G  C  G  Am E
prog = [(-12, [0, 3, 7]), (-17, [0, 4, 7]), (-12, [0, 3, 7]), (-14, [0, 4, 7]), (-21, [0, 4, 7]), (-14, [0, 4, 7]), (-12, [0, 3, 7]), (-17, [0, 4, 7])]
mel = [0, 3, 7, 5, 3, 2, 3, -1, 0, 3, 7, 8, 7, 5, 3, 2, -2, 2, 5, 7, 5, 3, 2, 0, -5, -1, 2, 3, 2, -1, -5, -1]
STOPS = [(wt('Läuten') - .3, wt('einstürzen') + .9), (wt('umgefallen') - .2, wt('hätte') + .1), (wt('kippt') - .25, wt('kippt') + .7), (wt('Ergebnis') + .15, wt('schiefer', wt('Ergebnis')) + .55), (wt('Bloß') - .1, wt('Bloß') + .5)]
def stopped(t): return any(a <= t < b for a, b in STOPS)
t = 0.0; k = 0
march = (wt('Krieg', 10) - .2, wt('Leider') - .05)
oompah = (wt('1934') - .1, wt('Stell') - .1)
while t < DUR - 1.2:
    root, ch = prog[(k // 2) % 8]
    for e in range(6):
        te = t + e * eighth
        if stopped(te) or te > DUR - 1.2: continue
        if e in (0, 3):
            if oompah[0] <= te < oompah[1]: put(mus, tuba(nf(root - 12 + (0 if e == 0 else 7)), .3), te, .55)
            else: put(mus, bass(nf(root - 12 + (0 if e == 0 else 7))), te, .55)
        if e in (1, 2, 4, 5):
            for c in ch: put(mus, pluck(nf(root + c), .25, .3), te, .05)
        if march[0] <= te < march[1]:
            put(mus, snare(), te, .28 if e in (0, 3) else .12)
            if e == 0: put(mus, kick(), te, .5)
        elif e in (1, 4): put(mus, tamb(), te, .12)
    # melody: one note per dotted beat (tremolo), two per bar
    for h in range(2):
        th = t + h * beat
        if stopped(th) or th > DUR - 1.2: continue
        put(mus, mando(nf(mel[(k * 2 + h) % len(mel)] + 12), beat * .95), th, .16)
    t += bar; k += 1
# final chord
tf = DUR - 1.9
for c in [0, 3, 7, 12]: put(mus, mando(nf(-12 + c + 12), 1.6), tf, .12)
put(mus, bass(nf(-24), 1.6), tf, .6)
mus *= np.concatenate([np.ones(N - SR), np.linspace(1, 0, SR)])

# ---------------- sfx ----------------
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

beats = {b['scene']: b for b in tl['beats'][::-1]}
put(fx, wind(4.0), 0, .25)
put(fx, creak(.8, 90), wt('umgefallen') + .1, .35)
put(fx, kick(), wt('Krieg'), .7); put(fx, snare(), wt('Krieg'), .35)
put(fx, whoosh(.5, 600, 6000), tl['beats'][1]['s'] - .25, .5)
for w in ('Erstes', 'Zweites', 'Drittes'): put(fx, thud(), wt(w), .9); put(fx, pop(), wt(w), .25)
put(fx, creak(1.4, 70), wt('kippt') - .05, .7); put(fx, thud(.6), wt('kippt') + .4, .5)
put(fx, whoosh(.8, 150, 1500), beats['soil']['s'] + .1, .45)
for dt in (1.0, 2.3, 2.7): put(fx, squelch(), beats['soil']['s'] + dt, .45)
ws = 0
tt = beats['war']['s'] + .1
while tt < beats['settle']['s']: put(fx, step(), tt, .55); tt += .39
put(fx, rumble(2.6), beats['settle']['s'] + .6, .35)
for i in range(6): put(fx, step() * .6, beats['settle']['s'] + 1 + i * .35, .25)
tt = beats['deadpan']['s']
while tt < wt('Leider') - .1: put(fx, step(), tt, .4); tt += .42
put(fx, boing(.5, 260), wt('Leider') - .05, .45); put(fx, clank(), wt('Baumeister'), .45)
a0 = beats['banana']['s'] + .2; span = wt('Banane') - .6 - a0
for i in range(5): put(fx, pop(), a0 + span * i / 5 + .05, .35); put(fx, thud(.3), a0 + span * i / 5 + .05, .35)
put(fx, boing(.7, 150), wt('Banane'), .55)
put(fx, whoosh(.4), beats['cement']['s'] - .15, .3)
mixer_t = wt('Fast', beats['cement']['s']) - .05
put(fx, rumble(wt('Ergebnis') - mixer_t, 60), mixer_t, .4)
for i in range(9): put(fx, glug(), mixer_t + .3 + i * .24, .4)
ts = wt('schiefer', wt('Ergebnis'))
put(fx, creak(1.0, 60), ts - .1, .8); put(fx, thud(.8), ts + .15, .9); put(fx, whoosh(.35, 1000, 5000), ts + .05, .35)
put(fx, squeak(), wt('schwerer') - .05, .5); put(fx, squeak(), wt('sinkst'), .4)
put(fx, clank(), wt('geschlossen') + .02, .55)
tg = wt('graben')
put(fx, drill(wt('Löffel') - .3 - tg), tg - .1, .35)
tl0 = wt('Löffel') - .25
for i in range(4): put(fx, scrape(), tl0 + .1 + i / 2.2, .5); put(fx, thud(.2), tl0 + .35 + i / 2.2, .3)
put(fx, creak(2.2, 55), beats['rise']['s'] + .3, .45); put(fx, rumble(2.4, 40), beats['rise']['s'] + .2, .3)
put(fx, ding(), wt('Zentimeter') + .3, .35)
put(fx, whoosh(.3, 800, 5000), wt('Bloß') - .02, .5); put(fx, boing(.7, 120), wt('Bloß') + .05, .45)
put(fx, shutter(), wt('sehen') + .5, .6); put(fx, shutter(), wt('sehen') + .75, .5)
put(fx, wind(3.5), DUR - 5.7, .18)
# kicks get a low thump
for tt in (wt('Banane'),): pass

# ---- tension layer ----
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
def bigbell(d=3.5):
    t = t_(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * dc) * g for f, dc, g in [(98, .9, 1), (196, 1.3, .6), (233, 1.6, .4), (294, 2, .3), (392, 2.6, .2)])
put(fx, bigbell(), wt('Läuten') + .05, .7)
for i in range(7): put(fx, step() * .4, wt('Zuerst') + .4 + i * .32, .5); put(fx, thud(.25), wt('Zuerst') + .4 + i * .32, .35)
for hit in (wt('einstürzen'), wt('umgefallen'), wt('kippt'), wt('schiefer', wt('Ergebnis')), wt('Bloß')):
    put(fx, riser(1.1), hit - 1.1, .55); put(fx, boom(), hit, 1.0)
tg0 = wt('1990'); tr0 = wt('Rettung')
k = 0
while tg0 + k * .75 < tr0 - .3: put(fx, heart(), tg0 + k * .75, .9); k += 1
for sc, f0 in (('soil', 49), ('settle', 44), ('drill', 41)):
    b = beats[sc]; put(mus, drone(b['e'] - b['s'], f0) * .5, b['s'], 1.0)

def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
# ducking: music drops ~11 dB while the voice speaks
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .72 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .62 * duck + fx * .42
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

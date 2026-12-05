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
# ---------------- music: "Morgen kommt der Weihnachtsmann" (Melodie 18. Jh., gemeinfrei) – music box + glass bells ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
n = lambda s: C4 + {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]] + 12 * (int(s[1]) - 4)
P1 = [('C4',1),('C4',1),('G4',1),('G4',1),('A4',1),('A4',1),('G4',2),('F4',1),('F4',1),('E4',1),('E4',1),('D4',1),('D4',1),('C4',2)]
P2 = [('G4',1),('G4',1),('F4',1),('F4',1),('E4',1),('E4',1),('D4',2)]
MEL = P1 + P2 + P2 + P1
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1600) * env(len(t), .35, .6)
def chord_for(note):
    c = note[0]; return [7, 11, 14] if c in 'DGB' and note != 'G4' else ([5, 9, 12] if c in 'FA' else [0, 4, 7])
def sleighbell(t0, k=6):
    for i in range(k): put(fx_m, bpf(rng.normal(0, 1, int(SR*.07)), 6000, 12000) * np.exp(-t_(.07)*50), t0 + i*.03, .25)
fx_m = np.zeros(N)
Q = .42
bs = lambda n: B(n)['s']
def gain(t):
    if bs('choice') + 4.2 <= t < bs('choice') + 6.5: return .35   # Empfänger unbekannt
    if bs('wende') <= t < bs('wende') + 2.4: return .4
    if t < bs('setting'): return .7
    return 1.0
t = 0.2; END = DUR - 2.6; loop = 0
while t < END:
    pos = 0
    for note, d in MEL:
        tt = t + pos * Q
        if tt > END: break
        f = nf(n(note) + 12)
        put(mus, musicbox(f, d * Q + .5), tt, .45 * gain(tt))
        if loop % 2 == 1: put(mus, glassbell(f * 2, .9), tt, .07 * gain(tt))
        if pos % 2 == 0:
            for c in chord_for(note): put(mus, pad(nf(C4 + c - 12), 2 * Q + .4), tt, .09 * gain(tt))
            put(mus, pad(nf(C4 + chord_for(note)[0] - 24), 2 * Q + .4), tt, .14 * gain(tt))
            if tt > bs('today'): sleighbell(tt, 4)
        pos += d
    t += pos * Q; loop += 1
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.5), DUR - 2.4, .35)
put(mus, glassbell(nf(C4 + 24), 2.4), DUR - 2.4, .35)
mus += fx_m
# ---------------- sfx ----------------
fx = np.zeros(N)
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def paper(d=.25):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * np.sin(np.pi * t / d) ** 2 * (.6 + .4 * np.sin(2*np.pi*23*t))
def stamp():
    return thud(.35) * .8 + bpf(rng.normal(0, 1, int(SR*.35)), 300, 2000) * np.exp(-t_(.35)*30) * .5
def crowd(d):
    t = t_(d); s = np.zeros(len(t))
    for k in range(10): s += bpf(rng.normal(0, 1, len(t)), 300 + k*90, 900 + k*150) * (.5 + .5*np.sin(2*np.pi*(1.5+k*.3)*t + k))
    return s * env(len(t), .4, .8) / 5
def fwork():
    t = t_(1.2); return (lpf(rng.normal(0, 1, len(t)), 400) * 2 * np.exp(-t*5) + bpf(rng.normal(0,1,len(t)), 3000, 9000) * (rng.random(len(t)) > .97) * np.exp(-t*2))
def scribble(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 6000) * (.4 + .6*np.abs(np.sin(2*np.pi*4*t))) * env(len(t), .03, .1)
def poof():
    t = t_(.4); return bpf(rng.normal(0, 1, len(t)), 400, 3000) * np.exp(-t*9)
def jingle(t0, n=14, span=1.2):
    for i in range(n):
        tt = t_(.5); f = 2200 + rng.uniform(0, 1800); put(fx, sum(np.sin(2*np.pi*f*m*tt)*np.exp(-tt*d) for m, d in [(1, 14), (1.5, 18), (2.7, 24)]) / 2, t0 + rng.uniform(0, span), .2)
# hook
put(fx, paper(), wt('Kinderbriefe') - .1, .4); put(fx, paper(), wt('Kinderbriefe') + .1, .35)
put(fx, riser(.7), wt('zurückgehen') - .7, .25); put(fx, stamp(), wt('zurückgehen'), .7)
put(fx, ding(), wt('Idee'), .5)
for i in range(16): put(fx, paper(.2), wt('Und') + i * .12, .18)
put(fx, boom(1.2), wt('Postleitzahl'), .45); jingle(wt('Postleitzahl'), 10, .8)
# setting
put(fx, stamp(), wt('1984'), .6); put(fx, wind(4), bs('setting'), .25)
put(fx, whoosh(.5), wt('landen') - .4, .35); put(fx, thud(.3), wt('landen') + .25, .35); put(fx, thud(.3), wt('landen') + .45, .3)
put(fx, scribble(1.0), wt('Adresse', bs('setting')), .25)
# why
put(fx, boing(.5, 260), wt('Weißt'), .3)
put(fx, riser(.9), wt('Himmel') - .9, .25)
for i, c in enumerate([0, 4, 7, 12, 16]): put(fx, glassbell(nf(C4 + 24 + c), 1.4), wt('Himmelspforte') + i * .08, .25)
for i in range(6): put(fx, tick(), wt('suchten') + i * .2, .2)
# choice
put(fx, paper(), wt('Postangestellte'), .3)
put(fx, whoosh(.5), wt('zurückschicken'), .3)
put(fx, heart(), wt('Empfänger') - .3, .5); put(fx, stamp(), wt('Empfänger'), .8); put(fx, boom(1.0), wt('Empfänger'), .35)
put(fx, glassbell(nf(C4 + 28), 1.4), wt('Herz'), .3)
put(fx, ding() * .7, wt('Erlaubnis'), .4)
put(fx, scribble(1.6), wt('schreibt'), .35)
jingle(wt('Weihnachtsmanns'), 12, 1.0)
# grow
put(fx, pop(), wt('herum'), .3)
for i in range(6): put(fx, paper(.18), wt('mehr') - .2 + i * .15, .2)
put(fx, scribble(2.0), wt('Kolleginnen'), .2); put(fx, pop(), wt('75'), .35)
# wende
put(fx, boom(1.8), wt('Mauer'), .7); put(fx, crowd(2.4), wt('Mauer') - .2, .5)
for i in range(6): put(fx, fwork(), wt('Mauer') - .3 + i * .35 + .3, .25)
put(fx, rumble(1.5), wt('tausend') - .2, .4)
for i in range(30): put(fx, paper(.15), wt('tausend') - .2 + i * .04, .15)
put(fx, stamp(), wt('1995'), .6)
for i in range(8): put(fx, step(), wt('Post', bs('wende') + 3) + i * .25, .3)
put(fx, ding() * .6, wt('Helfer'), .35)
# today
put(fx, whoosh(.6), bs('today') - .2, .3); put(fx, boom(.9), wt('größte'), .35)
for i in range(10): put(fx, glassbell(nf(C4 + 24 + [0, 4, 7, 12][i % 4]), 1.0), wt('300.000') + i * .08, .1)
for i in range(12): put(fx, paper(.15), wt('300.000') - .3 + i * .08, .12)
put(fx, whoosh(.6, 400, 4000), wt('60') - .3, .3)
put(fx, glassbell(nf(C4 + 31), 1.4), wt('dritten'), .25)
put(fx, whoosh(.4), wt('Antwort') - .2, .3); jingle(wt('Antwort') + .2, 10, .8)
# payoff
put(fx, glassbell(nf(C4 + 24), 2.0), bs('payoff') + .1, .3)
put(fx, sadhorn() if 'sadhorn' in dir() else boing(.6, 120), wt('spart') + .1, .4)
for i in range(2): put(fx, poof(), wt('spart') + .25 + i * .15, .45)
put(fx, riser(.8), wt('Engeln') - .8, .3); put(fx, boom(1.4), wt('Engeln'), .55); put(fx, stamp(), wt('Engeln'), .5)
for i in range(30): put(fx, paper(.15), wt('Engeln') + .1 + i * .05, .12)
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

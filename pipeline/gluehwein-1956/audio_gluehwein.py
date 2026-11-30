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
beats = {b['scene']: b for b in tl['beats'][::-1]}
B = lambda n: beats[n]
bs = lambda n: B(n)['s']
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
n = lambda s: C4 + {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]] + 12 * (int(s[1]) - 4)
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1600) * env(len(t), .35, .6)
def chord_for(note):
    c = note[0]; return [7, 11, 14] if c in 'DFB' else ([5, 9, 12] if c == 'A' else [0, 4, 7])
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def crunch():
    out = np.zeros(int(SR * .5))
    for i in range(5): put(out, bpf(rng.normal(0, 1, int(SR * .06)), 800, 5000) * np.exp(-t_(.06) * 50), i * .09, 1)
    return out
def sadhorn():
    out = np.zeros(int(SR * 1.6))
    for i, f in enumerate([233, 220, 208, 196]): put(out, tuba(f, .45 if i < 3 else .9), i * .32, 1)
    return out
def play_melody(MEL, Q, inst, gain, t0=.25, END=None, octave=12, pad_g=.1, bell_alt=True):
    END = END or DUR - 2.6; t = t0; loop = 0
    while t < END:
        pos = 0
        for note, d in MEL:
            tt = t + pos * Q
            if tt > END: break
            f = nf(n(note) + octave); g = gain(tt)
            if note != 'R':
                put(mus, inst(f, d * Q + .5), tt, .45 * g)
                if bell_alt and loop % 2 == 1: put(mus, glassbell(f * 2, .9), tt, .07 * g)
                if d >= 1:
                    for c in chord_for(note): put(mus, pad(nf(C4 + c - 12), d * Q + .4), tt, pad_g * g)
                    put(mus, pad(nf(C4 + chord_for(note)[0] - 24), d * Q + .4), tt, pad_g * 1.5 * g)
            pos += d
        t += pos * Q; loop += 1
    for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.5), DUR - 2.4, .35)
    put(mus, glassbell(nf(C4 + 24), 2.4), DUR - 2.4, .35)
put(np.zeros(1), np.zeros(1), 0)
def scratch(d=.6):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 2500, 7000) * (.5 + .5 * np.sin(2 * np.pi * 9 * t)) * env(len(t), .02, .1)
def lute(f, d):
    a = musicbox(f, d) * .35; p = pluck(f, min(d, 1.2), .6) * 1.3; a[:len(p)] += p[:len(a)]; return a
# ---------------- music: "O Tannenbaum" (Volksweise, 19. Jh., gemeinfrei) als Spieluhr ----------------
L1 = [('G3',1),('C4',.75),('C4',.25),('C4',1.5),('D4',.5),('E4',.75),('E4',.25),('E4',1.5),('E4',.5),('D4',.5),('E4',.5),('F4',1),('B3',1),('D4',1),('C4',2)]
L2 = [('G4',.5),('G4',.5),('E4',.5),('A4',1.5),('G4',.5),('G4',.5),('F4',.5),('F4',1.5),('F4',.5),('F4',.5),('D4',.5),('G4',1.5),('F4',.5),('F4',.5),('E4',.5),('E4',2)]
OT = L1 + L2 + L1
f0, f1 = wt('Bußgeldbescheid') - .3, bs('pay')
def gain(t):
    if t < bs('setting'): return .35
    if f0 <= t < f1: return .12
    return 1.0
play_melody(OT, .36, musicbox, gain, pad_g=.08)
put(mus, drone(f1 - f0 + .6, 46), f0, .4)
# ---------------- sfx ----------------
fx = np.zeros(N)
def crackle(d):
    out = np.zeros(int(SR * d))
    for i in range(int(d * 40)): put(out, bpf(rng.normal(0, 1, int(SR * .02)), 1500, 7000) * np.exp(-t_(.02) * 200), rng.uniform(0, d - .03), rng.uniform(.3, 1))
    return out + lpf(rng.normal(0, 1, len(out)), 300) * .6 * env(len(out), .3, .4)
def click():
    t = t_(.04); return bpf(rng.normal(0, 1, len(t)), 1500, 6000) * np.exp(-t * 150)
def bubble(d):
    out = np.zeros(int(SR * d))
    for i in range(int(d * 14)): put(out, glug() * .5, rng.uniform(0, d - .25), rng.uniform(.3, 1))
    return out
def stampfx():
    return thud(.4) * .8 + np.pad(snare(), (0, int(SR*.4) - int(SR*.18)))[:int(SR*.4)] * .6
def chatter(d):  # unintelligible crowd murmur
    t = t_(d); s = bpf(rng.normal(0, 1, len(t)), 300, 1800) * (.6 + .4 * np.sin(2*np.pi*3.1*t) * np.sin(2*np.pi*.7*t)); return s * env(len(t), .4, .6)
put(fx, wind(DUR), 0, .04)
put(fx, chatter(bs('setting') + .5), 0, .12); put(fx, chatter(bs('romans') - bs('setting')), bs('setting'), .08)
put(fx, riser(.8), wt('Bußgeld') - .8, .3); put(fx, stampfx(), wt('Bußgeld'), .7); put(fx, boom(1.2), wt('Bußgeld'), .45)
put(fx, whoosh(.6), wt('Heute') - .3, .4)
for i, c in enumerate([0, 4, 7, 12]): put(fx, glassbell(nf(C4 + 24 + c), 1.2), wt('Weihnachtsmarkt') + i * .08, .2)
put(fx, whoosh(.5), bs('setting') - .2, .35); put(fx, bubble(3.0), bs('setting'), .25)
for wd in ('Zimt', 'Gewürzen', 'Zucker'): put(fx, pop(), wt(wd, bs('setting')), .35)
put(fx, whoosh(.7), bs('romans') - .3, .4); put(fx, pop(), wt('Honig'), .35)
for i in range(3): put(fx, pop(), wt('Gewürzen', bs('romans')) + i * .15, .25)
put(fx, boing(.6, 140), wt('sauer'), .4); put(fx, ding() * .6, wt('überdecken'), .35)
put(fx, whoosh(.7), bs('middle') - .3, .4); 
for i in range(18): put(fx, clink(1800 + rng.uniform(0, 1500)), wt('Gewürze', bs('middle')) + i * .1, .2)
put(fx, boing(.6, 180), wt('teuer'), .4)
put(fx, whoosh(.6), bs('saxony') - .2, .35)
for i in range(14): put(fx, scratch(.18), wt('Graf') + i * .19, .12)
for wd in ('Zimt', 'Ingwer', 'Muskat', 'Safran'): put(fx, pop(), wt(wd, bs('saxony')), .35)
put(fx, ding() * .5, wt('Safran'), .3)
put(fx, whoosh(.6), bs('augsburg') - .2, .35); put(fx, thud(.5), wt('1956'), .5)
for i in range(6): put(fx, step(), bs('augsburg') + .1 + i * .28, .25)
put(fx, ding(), wt('Idee'), .55)
for i in range(5): put(fx, clink(2200 + i * 200), wt('Flaschen') - .4 + i * .18, .3)
for i in range(5): put(fx, step(), bs('fine') + .1 + i * .25, .25)
put(fx, riser(.9), wt('Bußgeldbescheid') - .9, .35); put(fx, stampfx(), wt('Bußgeldbescheid'), .8); put(fx, boom(1.6), wt('Bußgeldbescheid'), .55)
put(fx, heart(), wt('Grund') - .1, .5); put(fx, heart(), wt('Grund') + .45, .5)
put(fx, thud(.5), wt('verboten'), .5); put(fx, snare(), wt('verboten'), .3)
put(fx, whoosh(.4, 1500, 6000), wt('Weingesetz') - .3, .3); put(fx, boing(.5, 220), wt('Weingesetz') + .2, .3)
for i in range(8): put(fx, clink(1600 + rng.uniform(0, 1500)), wt('zahlen', bs('pay')) + i * .12, .25)
put(fx, riser(.6), wt('weiter') - .6, .25)
for i in range(6): put(fx, clink(2200 + i * 150), wt('weiter') + i * .15, .25)
put(fx, whoosh(.6), wt('Heute', bs('pay')) - .2, .3)
for i, c in enumerate([0, 4, 7, 12]): put(fx, glassbell(nf(C4 + 24 + c), 1.2), wt('älteste') + i * .08, .25)
put(fx, boing(.5, 260), wt('Weißt'), .3); put(fx, bubble(bs('today') - bs('why')), bs('why'), .2)
put(fx, riser(1.4), wt('verdampft'), .25); put(fx, ding() * .6, wt('78'), .35)
put(fx, whoosh(1.4, 1500, 6000), wt('heiß', bs('why')), .35); put(fx, boing(.6, 160), wt('leidet'), .3)
put(fx, whoosh(.7), bs('today') - .2, .35); put(fx, chatter(bs('payoff') - bs('today')), bs('today'), .12)
for i in range(16): put(fx, glassbell(nf(C4 + 24 + [0, 4, 7, 12][i % 4]), 1.0), bs('today') + .2 + i * .2, .07)
put(fx, riser(.8), wt('Liter') - .8, .25); put(fx, boom(1.2), wt('Liter'), .45)
put(fx, boing(.5, 250), wt('Ironische'), .3)
for i in range(6): put(fx, clink(1700 + rng.uniform(0, 1200)), wt('Damals', bs('payoff')) + i * .2, .22)
put(fx, whoosh(.5), wt('Heute', bs('payoff')) - .2, .3)
for i in range(10): put(fx, clink(1800 + rng.uniform(0, 1500)), wt('alle') + i * .18, .22)
put(fx, pop(), wt('Tasse'), .35); put(fx, stampfx(), wt('Pfand'), .7); put(fx, sadhorn(), wt('Pfand') + .25, .45)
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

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
bs = lambda n: B(n)['s']
# ---------------- music: original music-box winter waltz (Am-F-C-G), own composition ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .15*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.4) * env(len(t), .003, .15)
def glassbell(f, d=1.6):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 3), (2.32, 4.5), (4.25, 7), (6.8, 10)]) * env(len(t), .002, .2) / 2.2
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1500) * env(len(t), .4, .6)
CH = [[-3, 0, 4], [-7, -3, 0], [0, 4, 7], [-5, -1, 2]]
MEL = [[9, 12, 16, 12, 9, 7, 9, 12], [5, 9, 12, 9, 5, 4, 5, 9], [7, 12, 16, 19, 16, 12, 7, 4], [7, 11, 14, 11, 7, 9, 11, 14]]
Q = .26
dark0, dark1 = wt('schmelzen') - .3, B('camera')['s']
dark2, dark3 = wt('Wenige') - .2, B('payoff')['s']
def gain(t):
    if dark0 <= t < dark1 or dark2 <= t < dark3: return .25
    return 1.0
t = .2; END = DUR - 2.6; bar = 0
while t < END:
    ch = CH[bar % 4]; mel = MEL[bar % 4]
    for c in ch: put(mus, pad(nf(C4 + c), 8 * Q + .5), t, .1 * gain(t))
    put(mus, pad(nf(C4 + ch[0] - 12), 8 * Q + .5), t, .14 * gain(t))
    for i, m in enumerate(mel):
        tt = t + i * Q
        if tt > END: break
        put(mus, musicbox(nf(C4 + m + 12), Q + .6), tt, .42 * gain(tt))
        if bar % 8 >= 4 and i % 2 == 0: put(mus, glassbell(nf(C4 + m + 24), .9), tt, .07 * gain(tt))
    t += 8 * Q; bar += 1
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.5), DUR - 2.4, .35)
put(mus, glassbell(nf(C4 + 24), 2.4), DUR - 2.4, .35)
put(mus, drone(dark1 - dark0 + .5, 46), dark0, .35)
put(mus, drone(dark3 - dark2 + .3, 52), dark2, .22)
# ---------------- sfx ----------------
fx = np.zeros(N)
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def clink(f=2600):
    t = t_(.5); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 14), (1.5, 18), (2.7, 24)]) / 2
def chime(t0, n=14, span=1.2, g=.22):
    for i in range(n): put(fx, clink(2200 + rng.uniform(0, 1800)), t0 + rng.uniform(0, span), g)
def bloom(t0):
    for i in range(10): put(fx, pop() * .6, t0 + i * .1, .18); 
    chime(t0, 12, 1.1)
def snip():
    t = t_(.12); return hpf(rng.normal(0, 1, len(t)), 3000) * np.exp(-t * 60) + np.sin(2*np.pi*3200*t) * np.exp(-t*80) * .5
def sadhorn():
    out = np.zeros(int(SR * 1.6))
    for i, f in enumerate([233, 220, 208, 196]): put(out, tuba(f, .45 if i < 3 else .9), i * .32, 1)
    return out
def rainsfx(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 1500, 9000) * env(len(t), .5, .5)
def doorhum(d):
    t = t_(d); return (np.sin(2*np.pi*100*t) + .4*np.sin(2*np.pi*200*t)) * env(len(t), .1, .2) * .3
put(fx, wind(DUR), 0, .05)
def shimmer(t0, g=.25): chime(t0, 10, .8, g)
shimmer(wt('Schneeflocken')); put(fx, riser(.9), wt('5000') - .9, .3); put(fx, boom(1.0), wt('5000'), .4)
for i in range(9): put(fx, shutter(), wt('5000') + i * .13, .25)
put(fx, glassbell(nf(C4 + 19), 1.2), wt('keine'), .35)
put(fx, whoosh(.6, 200, 2000), bs('mom') - .1, .3); put(fx, ding(), wt('fünfzehn'), .3); put(fx, pop(), wt('Mikroskop'), .35); shimmer(wt('Mikroskop'), .2)
put(fx, whoosh(.5, 300, 2500), wt('richtet') - .1, .25); put(fx, glassbell(nf(C4 + 24), 1.5), wt('Schnee', bs('mom')), .35)
for i in range(5): put(fx, scrape() * .4, wt('abzuzeichnen') + i * .25, .15)
put(fx, riser(.7), wt('schmelzen') - .7, .25); put(fx, glug(), wt('schmelzen'), .4); put(fx, sadhorn(), wt('fertig'), .3)
put(fx, whoosh(.6), bs('camera') - .1, .3)
for i in range(4): put(fx, clank(), wt('Balgenkamera') - .4 + i * .22, .22)
shimmer(wt('Balgenkamera'), .15)
put(fx, riser(1.2), wt('gelingt') - 1.2, .4); put(fx, shutter(), wt('gelingt'), .6); put(fx, boom(1.4), wt('gelingt'), .5); shimmer(wt('gelingt') + .2, .3)
put(fx, ding(), wt('Welt'), .35); put(fx, boing(.5, 420), wt('neunzehn'), .25)
put(fx, whoosh(.5), bs('method') - .1, .25); put(fx, pop(), wt('Brett'), .3)
put(fx, wind(1.6), wt('Kälte') - .3, .35); put(fx, clink(3400), wt('Kälte'), .25)
put(fx, boing(.4, 300), wt('anhauchen'), .3); put(fx, ding(), wt('46'), .3)
put(fx, pop(), wt('Leute'), .25); put(fx, glassbell(nf(C4 + 28), 1.2), wt('Snowflake'), .35); shimmer(wt('Snowflake'), .2)
put(fx, boing(.5, 300), wt('Weißt'), .3); shimmer(wt('sechs'), .3)
put(fx, whoosh(1.2, 200, 1800), wt('Auf', bs('why')), .25); put(fx, wind(1.5), wt('Temperatur') - .2, .3)
put(fx, riser(.7), wt('Darum') - .7, .25); put(fx, glassbell(nf(C4 + 24), 1.5), wt('Darum'), .35)
put(fx, whoosh(.5), bs('book') - .1, .25); put(fx, ding(), wt('1931'), .3)
for i in range(8): put(fx, shutter(), wt('2000') - .2 + i * .12, .2)
put(fx, wind(bs('payoff') - wt('Wenige') + .5), wt('Wenige') - .2, .8); put(fx, heart(), wt('Lungenentzündung'), .5); put(fx, rumble(1.2), wt('Lungenentzündung') - .1, .3)
put(fx, whoosh(.6), bs('payoff') - .1, .3); put(fx, ding(), wt('1988'), .35)
put(fx, riser(.8), wt('Verwechseln') - .8, .3); put(fx, boom(1.0), wt('Fast', bs('payoff')), .45); put(fx, boing(.5, 260), wt('Fast', bs('payoff')) + .1, .3)
put(fx, riser(.8), wt('recht') - .8, .3); shimmer(wt('recht'), .35); put(fx, pop(), wt('recht'), .3)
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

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
# ---------------- music: "O Tannenbaum" (Volksweise, gemeinfrei) as music box ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
C4 = -9
n = lambda s: C4 + {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]] + 12 * (int(s[1]) - 4)
A1 = [('C5',1.5),('C5',.5),('C5',2),('D5',2), ('E5',1.5),('E5',.5),('E5',3),('E5',1), ('D5',1),('E5',1),('F5',2),('B4',2), ('D5',2),('C5',2),('G4',2)]
A2 = [('G5',1),('G5',1),('E5',2),('A5',2), ('G5',2),('G5',1),('F5',1),('F5',2), ('F5',1),('F5',1),('D5',2),('G5',2), ('F5',2),('F5',1),('E5',1),('E5',1),('G4',1)]
MEL = [('G4',2)] + A1 + A2 + A1
CHORDS = ['C','C','G','C','A','G','G','C','C','C','G','C']
CHN = {'C':[0,4,7],'F':[5,9,12],'G':[7,11,14],'A':[9,12,16]}
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.2) * env(len(t), .003, .15)
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1800) * env(len(t), .35, .6)
def bell(f, d=2.0):
    t = t_(d); return sum(np.sin(2*np.pi*f*m*t) * np.exp(-t*dd) for m, dd in [(1, 2.5), (2.76, 4), (5.4, 7)]) * env(len(t), .002, .3) / 2
E8 = .3
tq0, tq1 = B('question')['s'] + .3, B('idea')['s']           # hectic part: music drops, ticking clock
def gain(t):
    if tq0 <= t < tq1: return .15
    if t < B('setting')['s']: return .6
    return 1.0
t = 0.4; DUR_END = DUR - 2.5
while t < DUR_END:
    pos = 0
    for note, d in MEL:
        tt = t + pos * E8
        if tt > DUR_END: break
        put(mus, musicbox(nf(n(note) + 12), d * E8 + .6), tt, .5 * gain(tt))
        pos += d
    bars = int((pos - 2) // 6)
    for bi in range(bars):
        tt = t + (2 + bi * 6) * E8
        if tt > DUR_END: break
        ch = CHORDS[bi % len(CHORDS)]
        for c in CHN[ch]: put(mus, pad(nf(C4 + c - 12), 6 * E8 + .4), tt, .14 * gain(tt))
        put(mus, pad(nf(C4 + CHN[ch][0] - 24), 6 * E8 + .4), tt, .2 * gain(tt))
    t += pos * E8
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.5), DUR - 2.3, .35)
put(mus, bell(nf(C4 + 24), 2.2), DUR - 2.3, .3)
# ---------------- sfx ----------------
fx = np.zeros(N)
def strike():  # match strike + flame
    t = t_(.35); return bpf(rng.normal(0, 1, len(t)), 1500, 7000) * np.exp(-t * 14) * .8 + lpf(rng.normal(0, 1, len(t)), 600) * np.exp(-t * 5) * .3
def tick():
    t = t_(.05); return bpf(rng.normal(0, 1, len(t)), 2500, 8000) * np.exp(-t * 120)
def crash():
    t = t_(1.0); return (lpf(rng.normal(0, 1, len(t)), 1800) * np.exp(-t * 5) + np.sin(2*np.pi*(80*np.exp(-t*4)+40)*t) * np.exp(-t*6)) * .9
put(fx, wind(DUR), 0, .08)
put(fx, riser(1.1), wt('zwanzig') - 1.1, .35); put(fx, boom(1.2), wt('zwanzig'), .5)
for i in range(20): put(fx, strike(), wt('zwanzig') + i * 1.1 / 20, .12)
for i in range(5): put(fx, boing(.4, 260 + i * 30), wt('Kinder') - .1 + i * .12, .18)
put(fx, whoosh(.6), B('setting')['s'] - .3, .4)
for i in range(8): put(fx, step() * .8, wt('Wichern') - .5 + i * .38, .3)
# question: ticking clock + boings on each Wann
tt = tq0
while tt < tq1: put(fx, tick(), tt, .45); tt += .5
for k, w in enumerate(wts('Wann', B('question')['s'], B('question')['e'])): put(fx, boing(.45, 220 + k * 60), w, .35 + k * .1)
put(fx, snare(), wts('Wann', B('question')['s'], B('question')['e'])[-1], .6)
put(fx, ding(), wt('Idee'), .5)
for i in range(12): put(fx, creak(.25, 90), wt('Wagenrad') - .3 + i * .1, .15)
put(fx, rumble(1.2), wt('Wagenrad') - .3, .25)
put(fx, creak(1.0, 120), wt('hängt'), .4); put(fx, thud(.4), wt('Decke'), .7)
for i in range(24): put(fx, pop(), wt('Kerzen', B('candles')['s']) - .1 + i * .08, .18)
# lighting: one strike per new candle (same curve as story.js)
t0, t1 = wt('angezündet') - .6, B('why')['s'] - .2; prev = 1; put(fx, strike(), t0, .3)
for k in range(int((t1 - t0) * 30)):
    tt = t0 + k / 30; lit = int(min(24, max(1, np.floor(1 + 23 * ((tt - t0) / (t1 - t0)) ** 1.4))))
    if lit != prev: put(fx, strike(), tt, .22); prev = lit
put(fx, boing(.5, 300), wt('Weißt'), .3)
for i in range(9): put(fx, pop(), wt('zählen') - .2 + i * .12, .2)
put(fx, strike(), wt('weniger'), .4); put(fx, ding() * .5, wt('weniger') + .05, .3)
for i in range(4): put(fx, scrape(), wt('nebenbei') + i * .35, .2)
put(fx, whoosh(.8, 300, 2500), wt('Tannengrün') - .2, .35); put(fx, ding(), wt('Kranz', B('green')['s']), .4)
for i in range(5): put(fx, pop(), wt('jeder', B('spread')['s']) - .3 + i * .1, .25)
put(fx, whoosh(.5), wt('Aber', B('spread')['s']) - .1, .35); put(fx, crash(), wt('groß', B('spread')['s']), .9); put(fx, boom(.9), wt('groß', B('spread')['s']), .5)
put(fx, pop(), wt('vier', B('spread')['s']), .4)
for i in range(4): put(fx, ding() * .4, wt('Adventssonntag') - .4 + i * .15, .2)
for i in range(4): put(fx, bell(nf(C4 + 12 + [0, 4, 7, 12][i]), 1.5), B('church')['s'] + .2 + i * .25, .25)
put(fx, whoosh(.6), wt('Heute') - .2, .3)
put(fx, boing(.5, 250), wts('Wann', B('payoff')['s'], DUR)[0], .3)
put(fx, strike(), wt('Kerze', B('payoff')['s']) - .2, .7); put(fx, bell(nf(C4 + 31), 2.5), wt('Kerze', B('payoff')['s']), .35)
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

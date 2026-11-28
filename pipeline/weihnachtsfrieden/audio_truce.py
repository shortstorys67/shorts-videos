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
# ---------------- music: Stille Nacht (Franz Gruber, 1818, gemeinfrei) ----------------
mus = np.zeros(N)
def nf(semi): return 440 * 2 ** (semi / 12)
# C4 = -9 ; melody in C major, eighth-note units (6/8)
C4 = -9
n = lambda s: C4 + {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]] + 12 * (int(s[1]) - 4)
MEL = [('G4',3),('A4',1),('G4',2),('E4',6),('G4',3),('A4',1),('G4',2),('E4',6),('D5',4),('D5',2),('B4',6),('C5',4),('C5',2),('G4',6),
       ('A4',4),('A4',2),('C5',3),('B4',1),('A4',2),('G4',3),('A4',1),('G4',2),('E4',6),('A4',4),('A4',2),('C5',3),('B4',1),('A4',2),('G4',3),('A4',1),('G4',2),('E4',6),
       ('D5',4),('D5',2),('F5',3),('D5',1),('B4',2),('C5',6),('E5',6),('C5',2),('G4',2),('E4',2),('G4',3),('F4',1),('D4',2),('C4',12)]
CH = {0:'C',12:'C',24:'G',36:'C',48:'F',60:'C',72:'F',84:'C',96:'G',108:'C',120:'C',132:'G'}  # chord per bar (12 eighths)
CHN = {'C':[0,4,7],'F':[5,9,12],'G':[7,11,14]}
def musicbox(f, d):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*8)
    return s * np.exp(-t*2.2) * env(len(t), .003, .15)
def pad(f, d):
    t = t_(d); s = sum(np.sin(2*np.pi*f*k*t + k) / k**1.5 for k in range(1, 6)); return lpf(s, 1800) * env(len(t), .35, .6)
t0 = B('trees')['s'] + 1.0
E8 = (DUR - 2.6 - t0) / 144
tq0, tq1 = B('generals')['s'] - .2, B('payoff')['s'] + .3      # quiet window (generals): music ducked
def song_gain(t):
    g = 1.0
    if tq0 <= t < tq1: g = .12
    return g
pos = 0
for note, dur in MEL:
    tt = t0 + pos * E8
    if tt > DUR - 1: break
    g = song_gain(tt)
    put(mus, musicbox(nf(n(note) + 12), dur * E8 + .6), tt, .55 * g)
    if pos % 12 == 0 and pos in CH:
        for c in CHN[CH[pos]]: put(mus, pad(nf(C4 + c - 12), 12 * E8 + .4), tt, .16 * g * (1.6 if tt > B('morning')['s'] else 1))
        put(mus, pad(nf(C4 + CHN[CH[pos]][0] - 24), 12 * E8 + .4), tt, .22 * g)
    pos += dur
# war drone before the song + military snare in generals
put(mus, lpf(rng.normal(0, 1, int(SR * (t0 + 1))), 120) * 2.5 * env(int(SR * (t0 + 1)), .5, 1.5), 0, .5)
tt = tq0
while tt < tq1 - .2: put(mus, snare(), tt, .3); tt += .45
# final soft chord
for c in (0, 4, 7, 12): put(mus, musicbox(nf(C4 + c + 12), 2.5), DUR - 2.4, .35)
# ---------------- sfx ----------------
put(fx, wind(DUR), 0, .12)
for k in range(6): put(fx, boom(1.2), .5 + k * 2.2, .25)              # distant artillery under hook/setting
for k in range(5): put(fx, boom(1.2), B('setting')['s'] + .4 + k * 1.9, .2)
put(fx, kick(), wt('Fußball'), .3)
for i in range(4): put(fx, thud(.15), .1 + i * 1.25, .5)              # ball kicks in hook
put(fx, whoosh(.5, 600, 6000), wt('beschossen') - .12, .6); put(fx, snare(), wt('beschossen') - .05, .9); put(fx, boom(.8), wt('beschossen'), .6)
put(fx, riser(1.0), wt('beschossen') - 1.0, .4)
for i in range(4): put(fx, ding() * .3, wt('Lichter') + i * .35, .25)     # candles lighting
tf = wt('Falle')
for k in range(3): put(fx, heart(), tf - .4 + k * .6, .9)
tk = wt('klettern')
for i in range(10): put(fx, step(), tk + i * .4, .45)
put(fx, pop(), wt('schütteln'), .3)
tb = wt('Fußball', B('football')['s'])
for i in range(4): put(fx, thud(.18), tb + i * 1.1, .7); put(fx, whoosh(.3, 400, 3000), tb + i * 1.1 + .05, .25)
for w in ('Briten', 'Deutsche', 'Franzosen'): put(fx, pop(), wt(w, B('scale')['s']), .4)
put(fx, boing(.5, 300), wt('Weißt') , .3)
put(fx, whoosh(.6, 300, 3000), wt('Manche') - .1, .35)
tw = wt('wütend'); put(fx, thud(.6), tw + .2, 1.0); put(fx, thud(.6), tw + .55, .9)
put(fx, thud(.5), wt('Befehle') + .3, .9); put(fx, clank(), wt('Nie') - .05, .5); put(fx, boom(), wt('Nie'), .8)
put(fx, shutter() * 0, 0, 0)
# ---------------- mix ----------------
def norm(x, peak): return x / (np.abs(x).max() + 1e-9) * peak
mus = norm(mus, .55); fx = norm(fx, .8)
with wave.open('voice.wav') as w: vo = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
envv = np.abs(vo); k = int(.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = 1 - .62 * np.clip(envv / (envv.max() * .12), 0, 1)
mix = vo * 1.0 + mus * .75 * duck + fx * .4
mix = np.tanh(mix * 1.05) * .92
st = np.stack([mix, mix], 1)
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', np.abs(mix).max())

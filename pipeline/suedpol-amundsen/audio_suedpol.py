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
def nf(semi): return 440 * 2 ** ((semi - 9) / 12)   # 0 = C4
def strings(fs, d):
    t = t_(d); s = sum(sum(np.sin(2*np.pi*f*(1+dt)*t + rng.uniform(0,6)) for dt in (-.003, 0, .003)) for f in fs)
    return lpf(s, 1800) * env(len(t), .6, .7) * .12
def celesta(f, d=1.2):
    t = t_(d); s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*f*4.0*t)*np.exp(-t*9) + .15*np.sin(2*np.pi*f*2*t)
    return s * np.exp(-t * 3.2) * env(len(t), .002, .1) * .5
def beep(d=.12, f=780):
    t = t_(d); return np.sin(2*np.pi*f*t) * env(len(t), .004, .02)

# ---------------- Musik: eigene Polar-Abenteuer-Miniatur (selbst komponiert, synthetisiert): d-Moll, Streicher + Zupf-Ostinato + Celesta,
# Trommeln im Rennen, ruhig im Sturm, Dur am Ende ----------------
mus = np.zeros(N)
E = .24
PROG = [(2, [2, 5, 9]), (-2, [-2, 2, 5]), (0, [0, 4, 7]), (-3, [-3, 1, 4])]      # Dm Bb C A
PROG_END = [(-2, [-2, 2, 5]), (0, [0, 4, 7]), (5, [5, 9, 12]), (5, [5, 9, 12])]   # Bb C F F
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
tStorm0 = W('Rückweg') - .2; tStorm1 = bs('news')
tRace0 = bs('race'); tRace1 = bs('pole')
def g(t):
    if tStorm0 <= t < tStorm1: return .3
    return 1.0
t0 = .0; END = DUR - 2.4
while t0 < END:
    prog = PROG_END if t0 >= bs('payoff') + 2 else PROG
    for root, ch in prog:
        bt = t0
        if bt >= END: break
        for k in range(8):
            tt = bt + k * E
            if tt >= END: break
            put(mus, pluck(nf(ch[ARP[k]] + 12), .35, .6), tt, .32 * g(tt))
            if k % 4 == 0 and tt > bs('plan'): put(mus, celesta(nf(ch[ARP[(k + 3) % 8]] + 24), .8), tt, .12 * g(tt))
        put(mus, bass(nf(root - 12), 1.6), bt, .55 * g(bt))
        put(mus, strings([nf(c) for c in ch], 8 * E + .5), bt, .8 * g(bt))
        if tRace0 <= bt < tRace1 or bs('telegram') <= bt < bs('why') or bs('payoff') <= bt:
            for k in range(0, 8, 2): put(mus, kick(), bt + k * E, .32)
            put(mus, snare(), bt + 2 * E, .14); put(mus, snare(), bt + 6 * E, .14)
            for k in range(8): put(mus, tamb(), bt + k * E + E / 2, .05)
        t0 += 8 * E
for c in (5, 9, 12, 17): put(mus, celesta(nf(c + 12), 2.6), DUR - 2.2, .6)
fx = np.zeros(N)
def stamp():
    t = t_(.3); return (lpf(rng.normal(0, 1, len(t)), 900) * 1.2 + np.sin(2*np.pi*90*t)) * np.exp(-t * 25)
def cheer(d=1.2):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 500, 3500) * env(len(t), .1, .5) * (.7 + .3 * np.sin(2*np.pi*7*t))
def chirp():  # Funk-Quittung (Quindar-artig)
    t = t_(.25); return np.sin(2*np.pi*2525*t) * env(len(t), .005, .03)
def staticn(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 800, 5000) * env(len(t), .05, .1) * .4
def snap():
    t = t_(.15); return bpf(rng.normal(0, 1, len(t)), 1500, 8000) * np.exp(-t * 35) * 1.5
def hiss(d):
    t = t_(d); return bpf(rng.normal(0, 1, len(t)), 300, 2500) * env(len(t), .2, .4)

def bark():
    t = t_(.16); f = 520 * np.exp(-t * 6) + 200; return lpf(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .4 + rng.normal(0, .2, len(t)), 2500) * np.exp(-t * 18)
def morse(t0, pat):
    tt = t0
    for c in pat:
        d = .06 if c == '.' else .18
        put(fx, beep(d, 820), tt, .25); tt += d + .06
def wh(t, g=.3): put(fx, whoosh(.55), t - .1, g)
put(fx, wind(DUR), 0, .05)
# hook
put(fx, drone(4.5, 55), 0, .2); put(fx, ding(), W('Südpol'), .3); put(fx, boing(.6, 170), W('Nordpol'), .4); put(fx, stamp(), W('Nordpol'), .5)
wh(W('Und')); put(fx, boing(.5, 260), W('wohin'), .3); put(fx, stamp(), W('wohin'), .4)
# plan
wh(bs('plan')); put(fx, stamp(), W('1909'), .35); put(fx, ding(), W('Fram'), .2); put(fx, stamp(), W('Nordpol', bs('plan')), .45)
wh(W('Dann')); put(fx, scrape(), W('Dann') + .1, .3); put(fx, boom(1.0), W('dort', bs('plan')), .4); put(fx, stamp(), W('dort', bs('plan')), .45)
wh(W('Geldgeber')); [put(fx, step(), W('Geldgeber') + i * .25, .2) for i in range(5)]; put(fx, boing(.7, 140), W('ab', bs('plan')), .35); put(fx, stamp(), W('ab', bs('plan')), .45)
# secret
wh(bs('secret')); put(fx, hiss(.8), W('heimlich'), .15); put(fx, creak(1.0, 120), W('Kurs') - .3, .3); put(fx, stamp(), W('Kurs'), .45)
wh(W('Erst')); put(fx, riser(.8), W('Südpol', bs('secret')) - .8, .3); put(fx, boom(1.2), W('Südpol', bs('secret')), .45); put(fx, cheer(1.4), W('Südpol', bs('secret')), .35); put(fx, stamp(), W('Südpol', bs('secret')), .45)
# telegram
wh(bs('telegram')); morse(W('Telegramm') - .1, '-.-.--'); put(fx, pop(), W('Scott', bs('telegram')), .3)
morse(W('Fram', bs('telegram')), '..-..'); put(fx, riser(.7), W('Rennen') - .7, .3); put(fx, boom(1.4), W('Rennen'), .5); put(fx, stamp(), W('Rennen'), .45)
# why
wh(bs('why')); put(fx, boing(.5, 260), W('Weißt'), .3); put(fx, ding(), W('Inuit'), .25); put(fx, stamp(), W('Inuit'), .35)
put(fx, pop(), W('Pelze'), .4); put(fx, pop(), W('Skier'), .4); put(fx, bark(), W('Schlittenhunde'), .45); put(fx, bark(), W('Schlittenhunde') + .25, .35); put(fx, stamp(), W('Schlittenhunde'), .35)
put(fx, pop(), W('Ponys', bs('why')), .3); put(fx, drill(.8), W('Motorschlitten', bs('why')), .2); put(fx, stamp(), W('Motorschlitten', bs('why')), .4)
# race
wh(bs('race')); put(fx, stamp(), W('1911'), .3)
for i in range(10): put(fx, bark(), bs('race') + .6 + i * .37 + rng.uniform(0, .1), .22)
for i in range(14): put(fx, step(), bs('race') + .3 + i * .2, .12)
put(fx, ding(), W('52'), .3); put(fx, stamp(), W('52') + .7, .4)
wh(W('Bei')); put(fx, drill(.6), W('Bei'), .25); put(fx, clank(), W('streiken'), .4); put(fx, boom(1.0), W('streiken'), .4); put(fx, stamp(), W('streiken'), .45)
put(fx, wind(3.0), W('Ponys', bs('race')) - .3, .3); put(fx, stamp(), W('Kälte'), .4)
wh(W('Seine')); [put(fx, step(), W('Seine') + i * .4, .2) for i in range(4)]; put(fx, stamp(), W('ziehen'), .4)
# pole
wh(bs('pole')); put(fx, stamp(), W('14'), .3); put(fx, riser(1.0), W('Südpol', bs('pole')) - 1.0, .35); put(fx, boom(1.6), W('Südpol', bs('pole')), .5); put(fx, cheer(1.6), W('Südpol', bs('pole')), .4); put(fx, stamp(), W('Südpol', bs('pole')), .5)
for c in (12, 16, 19, 24): put(fx, celesta(nf(c + 12), 1.4), W('Südpol', bs('pole')) + (c - 12) * .02, .3)
wh(W('Zelt')); put(fx, scrape(), W('Brief') - .1, .3); put(fx, stamp(), W('Brief'), .35)
# scott
wh(bs('scott')); put(fx, heart(), W('sieht'), .45); put(fx, heart(), W('sieht') + .7, .45); put(fx, boom(1.4), W('Flagge'), .5); put(fx, stamp(), W('Flagge'), .45)
put(fx, wind(bs('news') - W('Rückweg') + .4), W('Rückweg') - .3, .55)
# news
wh(bs('news'), .25); put(fx, ding(), W('Tasmanien'), .2); put(fx, whoosh(.4, 1000, 6000), W('Zeitungen'), .3); put(fx, stamp(), W('erfolgreich'), .3)
put(fx, boing(.7, 150), W('Falsch'), .4); put(fx, stamp(), W('Falsch'), .55)
# twist
wh(bs('twist')); put(fx, drone(2.5, 49), bs('twist'), .25); put(fx, boing(.5, 240), W('Nordpol', bs('twist')), .3)
put(fx, heart(), W('Keiner'), .35); put(fx, boom(1.2), W('wirklich'), .4); put(fx, stamp(), W('wirklich'), .45)
# payoff
wh(bs('payoff')); put(fx, stamp(), W('1926'), .35); put(fx, drone(3.0, 70), W('überfliegt'), .25); put(fx, stamp(), W('Luftschiff'), .4); put(fx, whoosh(.6, 800, 4000), W('Norge'), .3)
wh(W('Vielleicht')); put(fx, riser(.6), W('Erster') - .6, .3); put(fx, ding(), W('Erster'), .35); put(fx, stamp(), W('Erster'), .45)
wh(W('gab', bs('payoff')), .25); put(fx, stamp(), W('Rekord'), .3); put(fx, boing(.9, 160), W('nie'), .45); put(fx, stamp(), W('nie'), .5)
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

"""Erzeugt voice.wav (48 kHz) + timeline.json mit echten Satzdauern aus Piper (Stimme: Thorsten).
Wortzeiten innerhalb eines Satzes: verteilt nach Phonemanzahl, Pausen an Satzzeichen."""
import re, json, wave, numpy as np
from piper import PiperVoice, SynthesisConfig
from timing import BEATS

SPOKEN = {"1173.": "Elfhundertdreiundsiebzig.", "1934": "Neunzehnhundertvierunddreißig", "1990": "Neunzehnhundertneunzig"}
LS = float(__import__('os').environ.get('LS', '0.84'))
SR_OUT = 48000; FPS = 30
START, GAP_S, GAP_B, TAIL = 0.15, 0.14, 0.26, 2.2

voice = PiperVoice.load('voices/de_DE-thorsten-high.onnx')
cfg = SynthesisConfig(length_scale=LS, noise_scale=0.55, noise_w_scale=0.7)

def sentences(text):
    toks = [t for t in text.split(' ') if t]
    out, cur = [], []
    for t in toks:
        cur.append(t)
        if t.endswith(('.', '?', '!')) and not (t == '1173.' and False): out.append(cur); cur = []
    if cur: out.append(cur)
    return out

def trim(a, thr=0.01):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0: return a, 0
    s = max(0, idx[0] - 200); e = min(len(a), idx[-1] + 600)
    return a[s:e], s

pieces = []  # (audio22k, start_time)
words, beats = [], []
t = START
for bi, (scene, text) in enumerate(BEATS):
    b0 = t
    for si, toks in enumerate(sentences(text)):
        disp = [w for w in toks if w not in ('–', '…')]
        spoken = ' '.join(SPOKEN.get(w, w) for w in toks).replace(' – ', ', ').replace(' …', ',').replace('…', '')
        chunks = list(voice.synthesize(spoken, cfg))
        sr = chunks[0].sample_rate
        audio = np.concatenate([c.audio_float_array for c in chunks])
        phon = sum([c.phonemes for c in chunks], [])
        audio, off = trim(audio)
        dur = len(audio) / sr
        # phoneme weights per word
        groups, cur = [], []
        for p in phon:
            if p == ' ':
                groups.append(cur); cur = []
            else: cur.append(p)
        if cur: groups.append(cur)
        groups = [g for g in groups if any(ch not in ',.:?!;—–…' for ch in g)]
        if len(groups) != len(disp):
            print('fallback', disp, len(groups))
            weights = [len(re.sub(r'[^\wäöüß]', '', SPOKEN.get(w, w))) for w in disp]
        else:
            weights = [sum(1 for ch in g if ch not in 'ˈˌː') + (3 if g[-1] in ',:' else 0) for g in groups]
        tot = sum(weights); acc = 0
        for w, wg in zip(disp, weights):
            s = t + dur * acc / tot; acc += wg; e = t + dur * acc / tot
            words.append({"w": w, "s": round(s, 3), "e": round(e, 3), "beat": bi})
        pieces.append((audio, t, sr))
        t += dur + GAP_S
    t += GAP_B - GAP_S
    beats.append({"scene": scene, "s": round(max(0, b0 - 0.12), 3)})
beats[0]["s"] = 0.0
END = round(words[-1]["e"] + TAIL, 2)
END = round(np.ceil(END * FPS) / FPS, 3)
for i, b in enumerate(beats): b["e"] = beats[i + 1]["s"] if i + 1 < len(beats) else END
json.dump({"fps": FPS, "dur": END, "words": words, "beats": beats}, open('timeline.json', 'w'), ensure_ascii=False, indent=0)

# render voice track at 48k
N = int(END * SR_OUT); v = np.zeros(N)
for a, st, sr in pieces:
    x = np.interp(np.arange(int(len(a) * SR_OUT / sr)) * sr / SR_OUT, np.arange(len(a)), a)
    i = int(st * SR_OUT); v[i:i + len(x)] += x[:N - i]
v = v / (np.abs(v).max() + 1e-9) * 0.9
with wave.open('voice.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR_OUT); w.writeframes((v * 32767).astype(np.int16).tobytes())
print('dur', END, 'words', len(words))
for b in beats: print(b['scene'], b['s'], b['e'])

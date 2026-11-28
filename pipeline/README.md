# Shorts-Pipeline (Claude)

Jedes Video = eigener Ordner mit:
- `script.py` – Sprechtext je Szene (BEATS) + SPOKEN (Zahlen ausgeschrieben)
- `tts.py` – Piper-Stimme „de_DE-thorsten-high“ (length_scale 0.84) -> voice.wav + timeline.json
- `engine.js` – gemeinsamer 2.5D-Canvas-Renderer (Kamera, Licht Tag/Gold/Nacht, Figuren, Effekte, Ein-Wort-Untertitel, Überblendungen, Grading)
- `story.js` – Welt + Szenen (SHOTS) des jeweiligen Videos, überschreibt farWorld()/build()
- `audio_*.py` – Musik + SFX + Stimme mit Ducking -> mix.wav
- `render.mjs` – Chrome/Playwright: `node render.mjs video 0-<frames> video_raw.mp4`

Ablauf: tts.py -> tl.js (window.TL=…) -> audio -> render -> ffmpeg mux (loudnorm -14 LUFS) -> Video nach `videos/` pushen -> öffentlicher raw-Link -> Instagram via Windsor.ai (TikTok/YouTube derzeit manuell).
Regeln: Videos immer > 60 s; Themen nach aktueller Trend-Recherche; Fakten mit Quellen in SCRIPT.md.
Setup: `pip install piper-tts`, Stimme von huggingface.co/rhasspy/piper-voices (de/de_DE/thorsten/high).

import re, json
# (scene, text); {spoken syllables} overrides via dict
BEATS = [
 ("hook",    "Dieser Turm wäre umgefallen – hätte Pisa nicht Krieg geführt."),
 ("build",   "1173. Pisa ist reich und baut seinem Dom den schönsten Glockenturm Italiens."),
 ("build",   "Erstes Stockwerk. Zweites. Drittes."),
 ("tilt",    "Und dann … kippt er."),
 ("soil",    "Aber warum? Das Fundament ist nur drei Meter tief – auf weichem Schlamm."),
 ("war",     "Dann kommt der Krieg. Fast hundert Jahre ruht die Baustelle."),
 ("settle",  "Und genau das rettet ihn: Der Boden setzt sich und wird fest."),
 ("deadpan", "Zum Glück gab es Krieg. Leider gab es danach wieder Baumeister."),
 ("banana",  "Sie bauen oben auf einer Seite höher. Jetzt ist der Turm schief – und krumm wie eine Banane."),
 ("cement",  "1934 will Mussolini ihn gerade haben. Fast zweihundert Tonnen Zement ins Fundament. Ergebnis: noch schiefer."),
 ("bells",   "In den Fünfzigern verstummen sogar die sieben Glocken. Die größte wiegt dreieinhalb Tonnen. Ein einziges Läuten – und alles könnte einstürzen."),
 ("mattress","Stell dir eine Matratze vor: Wo du schwerer bist, sinkst du ein."),
 ("drill",   "1990 wird der Turm geschlossen. Zuerst stapeln sie hunderte Tonnen Blei auf die hohe Seite. Hilft ein bisschen. Die echte Rettung: nicht drücken – graben. Auf der hohen Seite holen sie Erde raus, Löffel für Löffel."),
 ("rise",    "Und der Turm richtet sich auf: vierundvierzig Zentimeter."),
 ("tourists","Ganz gerade? Bloß nicht. Einen geraden Turm in Pisa … will niemand sehen."),
]
OVR = {"1173.":7, "1934":8, "1990":7}
def syl(w):
    if w in OVR: return OVR[w]
    return max(1, len(re.findall(r"[aeiouyäöü]+", w.lower())))
SYL=0.205; FPS=30; START=0.35; END=60.0
words=[]; beats=[]; t=START
for bi,(scene,text) in enumerate(BEATS):
    toks=[x for x in text.split(" ") if x]
    b0=t; wi0=len(words)
    i=0
    while i<len(toks):
        w=toks[i]
        if w in ("–","…"):
            if words: words[-1]["w"]+= " "+w if w=="…" else ""
            t+=0.42; i+=1; continue
        d=syl(w)*SYL+0.06
        words.append({"w":w,"s":round(t,3),"e":round(t+d,3),"beat":bi})
        t+=d
        if w.endswith((".","?")): t+=0.42
        elif w.endswith((":",",")): t+=0.26
        i+=1
    t+=0.18
    beats.append({"scene":scene,"s":b0,"w0":wi0,"w1":len(words)})
speech_end=t
print("raw speech end",speech_end)
k=(END-2.3-START)/(speech_end-START)
for w in words: w["s"]=round(START+(w["s"]-START)*k,3); w["e"]=round(START+(w["e"]-START)*k,3)
for i,b in enumerate(beats):
    b["s"]=round(START+(b["s"]-START)*k,3) if i else 0.0
    b["e"]=beats[i+1]["s"] if i+1<len(beats) else END
for i,b in enumerate(beats):
    if i+1<len(beats): b["e"]=round(START+(beats[i+1]["s"]-START)*1,3)
beats[-1]["e"]=END
print("scale",k)
for b in beats: print(b["scene"],b["s"],b["e"])
json.dump({"fps":FPS,"dur":END,"words":words,"beats":beats},open("timeline.json","w"),ensure_ascii=False,indent=0)
print(len(words),"words")

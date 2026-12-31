# Warum heißt Silvester Silvester? Papst Silvester I. (Bischof von Rom 314–335), Gedenktag 31.12. = letzter Tag des Jahres.
# Berühmt durch Legende: heilt Kaiser Konstantin vom Aussatz und tauft ihn; Konstantinische Schenkung (Rom + Westen) = Fälschung um 750.
# Lorenzo Valla 1440: Wörter wie "Satrap" passen nicht in Konstantins Zeit. Konstantin wurde erst 337 auf dem Sterbebett getauft,
# von Eusebius von Nikomedia. Pointe: Wir feiern jedes Jahr einen Mann, dessen berühmteste Geschichte nie passiert ist.
_S = {"314.": "dreihundertvierzehn.", "335": "dreihundertfünfunddreißig", "31.": "einunddreißigsten", "750": "siebenhundertfünfzig",
      "400": "vierhundert", "1440": "vierzehnhundertvierzig", "337": "dreihundertsiebenunddreißig", "Satrap": "Sattrap",
      "Valla": "Walla", "Lorenzo": "Lorenzo"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "Heute Nacht feierst du Silvester. Der Name gehört einem Papst. Und seine berühmteste Geschichte ist gefälscht."),
 ("rome",    "Rom, im Jahr 314. Silvester wird Bischof von Rom. Über ihn selbst weiß man erstaunlich wenig."),
 ("death",   "Im Jahr 335 stirbt er. Sein Gedenktag ist der 31. Dezember, der letzte Tag des Jahres. Daher der Name."),
 ("why",     "Weißt du, warum ausgerechnet er so berühmt wurde? Wegen einer Legende: Kaiser Konstantin ist krank, voller Aussatz. Silvester heilt ihn und tauft ihn."),
 ("gift",    "Aus Dank, so heißt es, schenkt der Kaiser dem Papst die Stadt Rom und den ganzen Westen des Reiches. Mit Brief und Siegel."),
 ("forge",   "Nur: Diese Urkunde schrieb jemand rund 400 Jahre später, um das Jahr 750. Trotzdem berufen sich Päpste jahrhundertelang darauf."),
 ("valla",   "Erst 1440 nimmt der Gelehrte Lorenzo Valla den Text auseinander. Darin stehen Wörter wie Satrap, die zu Konstantins Zeit kein Römer benutzt hätte. Eine Fälschung!"),
 ("truth",   "Und die Taufe? Konstantin lässt sich erst 337 taufen, auf dem Sterbebett, von einem anderen Bischof. Silvester ist da schon zwei Jahre tot."),
 ("payoff",  "Heute Nacht feiern wir also einen Mann, dessen berühmteste Geschichte nie passiert ist. Prost Neujahr!"),
]

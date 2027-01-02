# Quadrantiden: Sternschnuppen aus einem Sternbild, das es nicht mehr gibt (Peak Nacht 3./4.1.2027).
# Lalande 1795 Paris, Mauerquadrant (Wandinstrument) -> Sternbild "Quadrans Muralis" zwischen Drache und Bärenhüter.
# Jan. 1825 Brucalassi (Italien) meldet den Schwarm; IAU Rom 1922: 88 Sternbilder, Mauerquadrant gestrichen.
# Komet C/1490 Y1 (China/Japan/Korea), 2003 EH1 (LONEOS, März 2003), 41 km/s, Peak nur wenige Stunden.
_S = {"1795": "siebzehnhundertfünfundneunzig", "1825": "achtzehnhundertfünfundzwanzig", "1922": "neunzehnhundertzweiundzwanzig",
      "88": "achtundachtzig", "1490": "vierzehnhundertneunzig", "2003": "zweitausenddrei", "41": "einundvierzig",
      "Quadrantiden": "Kwadrantiden", "Mauerquadrant": "Mauer-Kwadrant", "Mauerquadranten.": "Mauer-Kwadranten.", "Bärenhüter": "Bären-Hüter"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "Diese Sternschnuppen kommen aus einem Sternbild, das es nicht mehr gibt. Und in der Nacht auf Montag regnen sie wieder."),
 ("paris",   "Paris, 1795. Ein Astronom vermisst zehntausende Sterne, mit einem riesigen Viertelkreis an der Wand: dem Mauerquadranten."),
 ("sky",     "Aus Dankbarkeit setzt er ihn an den Himmel, zwischen Drache und Bärenhüter. Ein neues Sternbild ist geboren: der Mauerquadrant."),
 ("italy",   "Im Januar 1825 sieht ein Italiener plötzlich einen Schwarm Sternschnuppen, genau aus dieser Ecke. Nach dem Sternbild heißen sie: Quadrantiden."),
 ("rome",    "Doch 1922 räumen Astronomen in Rom den Himmel auf. Nur 88 Sternbilder dürfen bleiben. Der Mauerquadrant fliegt raus."),
 ("why",     "Weißt du, woher die Sternschnuppen wirklich kommen? 1490 sehen Sterngucker in China, Japan und Korea einen Kometen. Danach ist er verschwunden."),
 ("rock",    "2003 entdeckt ein Teleskop einen dunklen Brocken, der fast genauso kreist wie der Schwarm. Vermutlich ein Überrest des Kometen. Seine Staubspur kreuzt die Erde jedes Jahr Anfang Januar."),
 ("glow",    "Die Körnchen rasen mit 41 Kilometern pro Sekunde in die Luft und verglühen."),
 ("tonight", "Der Höhepunkt dauert nur wenige Stunden: am Montag gegen halb fünf Uhr früh. Also warm anziehen und nach oben schauen!"),
 ("payoff",  "Das Sternbild wurde gelöscht, der Komet ist verschwunden. Nur den Sternschnuppen hat das keiner gesagt."),
]

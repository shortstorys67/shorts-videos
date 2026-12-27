# Times-Square-Silvesterkugel: Feuerwerk 1904 (Times Tower-Einweihung, Ochs), Feuerwerksverbot zwei Jahre später, Idee: Zeitball
# (Greenwich 1833, täglich 13 Uhr, Schiffe stellen Uhren), Chefelektriker Walter Palmer, Metallbauer Jacob Starr: Eisen/Holz, 1,5 m,
# ~320 kg, 100 Glühbirnen; 31.12.1907 erster Fall, "Hurra für 1908"; 1942/43 dunkel (Verdunkelung); heute fast 6 t; Greenwich fällt noch täglich.
_S = {"1904": "neunzehnhundertvier", "1833": "achtzehnhundertdreiunddreißig", "13": "dreizehn", "1907": "neunzehnhundertsieben",
      "1908": "neunzehnhundertacht", "1942": "neunzehnhundertzweiundvierzig", "1943": "neunzehnhundertdreiundvierzig", "320": "dreihundertzwanzig",
      "Times": "Taims", "Square": "Skwär", "Greenwich": "Grinitsch", "Ochs": "Ocks", "Adolph": "Adolf"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Die berühmteste Silvester-Kugel der Welt gibt es nur, weil Feuerwerk verboten wurde."),
 ("ochs",   "New York, 1904. Zeitungsverleger Adolph Ochs zieht in einen neuen Turm. Der Platz davor heißt ab jetzt Times Square. An Silvester: ein großes Feuerwerk."),
 ("ban",    "Nur zwei Jahre später verbietet die Stadt das Feuerwerk. Ochs braucht etwas, das leuchtet, aber nicht knallt."),
 ("why",    "Und weißt du, woher die Idee mit der Kugel kommt? Von der Seefahrt! Seit 1833 fällt in Greenwich jeden Tag um 13 Uhr eine rote Kugel einen Mast hinunter. Seeleute auf der Themse stellen danach ihre Uhren."),
 ("palmer", "Der Chefelektriker der Zeitung kennt so eine Zeitkugel. Sein Plan: eine Kugel auf dem Turm. Nur nicht mittags, sondern um Mitternacht."),
 ("build",  "Ein junger Metallbauer baut sie. Aus Eisen und Holz, eineinhalb Meter dick, rund 320 Kilo schwer, mit hundert Glühbirnen."),
 ("drop",   "Silvester 1907 rutscht sie zum ersten Mal den Mast hinunter. Die Menge jubelt: Hurra für 1908!"),
 ("war",    "Nur 1942 und 1943 bleibt der Turm dunkel. Verdunkelung im Krieg."),
 ("today",  "Heute wiegt die Kugel fast sechs Tonnen und funkelt voller Kristalle. Und das Original in Greenwich? Fällt immer noch jeden Tag."),
 ("payoff", "Wenn bei uns also wieder über ein Böllerverbot gestritten wird: Einfach eine Kugel fallen lassen. Hat schon mal geklappt."),
]

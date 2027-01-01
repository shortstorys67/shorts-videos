# 25 Jahre Euro-Bargeld (1.1.2002 -> 1.1.2027). Die Brücken auf den Scheinen sind erfunden, damit kein Land bevorzugt wird.
# Kalina (Wien) gewinnt 1996 gegen rund 40 Entwürfe, Idee wenige Wochen vor Abgabeschluss; echte Bauwerke aus Büchern verfremdet.
# Fenster/Tore = Offenheit, Brücken = Verbindung, 7 Epochen. 2011 Robin Stam: baut alle 7 in Spijkenisse (gefärbter Beton, Farben der Scheine),
# EZB-Erlaubnis "mit Humor". Kalina: "kleines Disneyland". Neue Scheine Anfang 2030er mit Vögeln. Pointe: keinem Land – jetzt alle in einem.
_S = {"25": "fünfundzwanzig", "1.": "ersten", "2002,": "zweitausendzwei,", "1996": "neunzehnhundertsechsundneunzig", "40": "vierzig",
      "2011": "zweitausendelf", "2030er-Jahre": "zweitausenddreißiger Jahre", "Spijkenisse": "Speikenisse", "Euroscheinen": "Euro-Scheinen",
      "Zentralbank": "Zentral-Bank", "EZB": "E Zett Be"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "Die Brücken auf deinen Euroscheinen gibt es nicht. Absichtlich. Und trotzdem kannst du heute über alle sieben laufen."),
 ("start",   "Heute vor 25 Jahren, am 1. Januar 2002, bekommen zwölf Länder neues Geld. Entworfen hat die Scheine ein Grafiker aus Wien."),
 ("contest", "1996 gewinnt er den Wettbewerb gegen rund 40 andere Entwürfe. Statt Gesichtern zeigt er Bauwerke."),
 ("design",  "Vorne Fenster und Tore, für Offenheit. Hinten Brücken, für Verbindung. Sieben Scheine, sieben Epochen, von der Antike bis zur Moderne."),
 ("why",     "Weißt du, warum keine echte Brücke drauf ist? Jedes Land hätte seine eigene gewollt. Also zeichnet er echte Bauwerke ab und verändert sie, bis sie keiner mehr erkennt. So fühlt sich niemand benachteiligt."),
 ("stam",    "2011 findet ein Designer aus den Niederlanden das ziemlich lustig. Brücken, die es nicht gibt? Dann baut man sie eben!"),
 ("build",   "Die Stadt Spijkenisse sagt ja, die Zentralbank gibt mit Humor ihr Okay. Aus gefärbtem Beton entstehen sieben Brücken, in Form und Farbe genau wie auf den Scheinen."),
 ("react",   "Manche Anwohner finden sie hässlich, bis sie die Geschichte hören. Und der Erfinder der Scheine? Nennt das Ganze ein kleines Disneyland."),
 ("future",  "Bald verschwinden sie sogar vom Geld: Anfang der 2030er-Jahre kommen neue Scheine, mit Vögeln statt Brücken."),
 ("payoff",  "Die Brücken sollten keinem Land gehören. Jetzt stehen alle sieben in einem. Glückwunsch, Niederlande!"),
]

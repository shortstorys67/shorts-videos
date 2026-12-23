# Warum Weihnachten am 25. Dezember? Bibel nennt kein Datum; frühe Christen feierten keine Geburtstage (Origenes: Pharao/Herodes);
# Berechnungshypothese: Tod/Empfängnis am 25. März + 9 Monate = 25.12.; Sol Invictus (Aurelian, Tempel 274);
# erster Beleg Rom 336 (Chronograph 354); Osten 6. Januar; Gregor 1582 -> orthodoxe Kirchen mit julian. Kalender feiern am 7. Januar.
# Pointe: Der 7. Januar ist für sie der 25. Dezember – und den echten Geburtstag kennt bis heute niemand.
_S = {"25.": "fünfundzwanzigsten", "274": "zweihundertvierundsiebzig", "336": "dreihundertsechsunddreißig",
      "1582": "fünfzehnhundertzweiundachtzig", "6.": "sechsten", "7.": "siebten"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "In der ganzen Bibel steht kein Wort über Jesu Geburtstag. Trotzdem feiert die halbe Welt am 25. Dezember."),
 ("why",     "Weißt du, warum ausgerechnet an diesem Tag? Die ersten Christen feierten überhaupt keine Geburtstage. Der Gelehrte Origenes spottete sogar: Geburtstage feiern Leute wie Pharao und Herodes."),
 ("death",   "Wichtiger war ihnen der Todestag von Jesus. Manche glaubten, er sei an einem 25. März gestorben. Und an genau diesem Tag sei er auch empfangen worden."),
 ("calc",    "Also rechneten sie: 25. März plus neun Monate. Ergebnis: der 25. Dezember."),
 ("sun",     "Dazu kam die Sonne. Im Jahr 274 weihte Kaiser Aurelian in Rom einen Tempel für den unbesiegten Sonnengott. Und dessen Geburtstag feierten die Römer ebenfalls am 25. Dezember."),
 ("rome",    "Welche Idee den Ausschlag gab, darüber streiten Forscher bis heute. Sicher ist: Um das Jahr 336 feierte Rom zum ersten Mal Weihnachten am 25. Dezember."),
 ("east",    "Doch der Osten feierte lange am 6. Januar. Und als der Papst 1582 den Kalender reformierte, machten viele orthodoxe Kirchen nicht mit."),
 ("payoff",  "Deshalb feiern sie heute am 7. Januar. Für sie ist das aber genau der 25. Dezember, nur im alten Kalender. Und den echten Geburtstag? Kennt bis heute niemand. Frohe Weihnachten!"),
]

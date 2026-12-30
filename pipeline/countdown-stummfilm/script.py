# Der Countdown kommt aus einem Stummfilm: Fritz Langs "Frau im Mond" (Berlin 1929). Stummfilm -> kein Ton für Spannung,
# Lang: vorwärts zählen = keiner weiß, wann es losgeht; rückwärts = jeder wartet auf die Null. Texttafeln "Noch 10 Sekunden" ... "JETZT".
# Berater Hermann Oberth sollte zur Premiere echte Rakete starten -> nicht fertig. Premiere 15.10.1929, ~2000 Zuschauer.
# 1933-45 verboten (Rakete zu ähnlich der geheimen V2). 1961: 45 Mio. sehen Countdown im TV. Silvester: 1957 Radiosprecher Times Square,
# Menge macht nicht mit; erst 1979 zählt die Menge gemeinsam. Pointe: lautestes Silvester-Ritual stammt aus einem Film ohne Ton.
_S = {"1929": "neunzehnhundertneunundzwanzig", "1933": "neunzehnhundertdreiunddreißig", "1961": "neunzehnhunderteinundsechzig",
      "1957": "neunzehnhundertsiebenundfünfzig", "1979": "neunzehnhundertneunundsiebzig", "15.": "fünfzehnten", "10": "zehn",
      "6": "sechs", "2000": "zweitausend", "45": "fünfundvierzig", "V2": "Vau zwei", "Times": "Teims", "Square": "Skwär",
      "Countdown": "Kauntdaun", "JETZT!": "Jetzt!", "Oberth": "Oberth"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "Heute Nacht zählst du laut rückwärts von zehn. Und das verdankst du einem Film ganz ohne Ton."),
 ("berlin",  "Berlin, 1929. Regisseur Fritz Lang dreht „Frau im Mond“. Eine Rakete soll zum Mond fliegen."),
 ("problem", "Nur: Es ist ein Stummfilm. Kein Donnern, kein Dröhnen. Wie macht man den Start spannend?"),
 ("why",     "Weißt du, warum wir rückwärts zählen? Lang meinte: Zählt man eins, zwei, drei, weiß keiner, wann es losgeht. Zählt man rückwärts, wartet jeder auf die Null."),
 ("cards",   "Also blendet er Texttafeln ein: Noch 10 Sekunden. Noch 6 Sekunden. Und dann: JETZT!"),
 ("oberth",  "Berater ist der Raketenpionier Hermann Oberth. Zur Premiere soll er sogar eine echte Rakete starten. Sie wird nicht rechtzeitig fertig."),
 ("premiere","Am 15. Oktober 1929 ist Premiere in Berlin. Ab 1933 verbieten die Nazis den Film: Die Filmrakete sieht ihrer geheimen V2 zu ähnlich."),
 ("space",   "Doch der Countdown bleibt. Er wird zum Ritual der Raumfahrt: 1961 sehen 45 Millionen Amerikaner einen Start live im Fernsehen."),
 ("nye",     "Und Silvester? 1957 zählt ein Radiosprecher am Times Square runter. Die Menge macht nicht mit. Erst 1979 zählen dort alle gemeinsam."),
 ("payoff",  "Das lauteste Ritual der Silvesternacht stammt also aus einem Stummfilm. Drei, zwei, eins: JETZT!"),
]

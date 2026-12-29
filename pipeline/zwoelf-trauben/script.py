# Die 12 Glückstrauben: Madrid Ende 19. Jh., Reiche feiern mit Champagner + Trauben (aus Frankreich);
# Version 1882: Madrilenen verspotten das an der Puerta del Sol; 1890er Zeitungsberichte; 1909 Rekordernte bei Alicante
# -> "Glückstrauben" im Zwölferpack; Vinalopó: Trauben in Papiertüten am Rebstock; Regel 12 Schläge / ca. 3 s;
# TV seit 1962; TikTok-Trend (unterm Tisch). Pointe: Aus Spott wurde ein Glücksritual.
_S = {"1882": "achtzehnhundertzweiundachtzig", "1909": "neunzehnhundertneun", "1962": "neunzehnhundertzweiundsechzig",
      "12": "zwölf", "3": "drei", "19.": "neunzehnten", "1890er": "achtzehnhundertneunziger", "TikTok": "Tiktock",
      "Puerta": "Puerta", "Sol": "Sol", "Vinalopó-Tal": "Winalopo-Tal", "Alicante": "Alikante", "Champagner": "Schampanjer"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "An Silvester stopfen sich Millionen Menschen zwölf Trauben in den Mund. Und angefangen hat das wohl, um die Reichen auszulachen."),
 ("rich",   "Madrid, Ende des 19. Jahrhunderts. Reiche Familien feiern wie in Frankreich: An Silvester gibt es Champagner und Trauben."),
 ("mock",   "Die einfachen Leute finden das ziemlich albern. Eine Version erzählt: 1882 ziehen sie zur Puerta del Sol. Und essen dort zur Mitternachtsglocke Trauben. Aus Spott."),
 ("press",  "In den 1890er Jahren berichten Zeitungen schon von Familien, die beim Glockenschlag Trauben essen."),
 ("why",    "Aber weißt du, warum es heute ganz Spanien macht? Wegen zu vieler Trauben! 1909 haben Winzer rund um Alicante eine riesige Ernte. Viel zu viel zum Verkaufen."),
 ("sell",   "Also preisen sie ihre Trauben als Glückstrauben für Silvester an. Zwölf Stück. Eine für jeden Monat."),
 ("bags",   "Später stecken Bauern im Vinalopó-Tal die Trauben am Rebstock in Papiertüten. So halten sie bis Silvester."),
 ("rules",  "Die Regel: Bei jedem der 12 Glockenschläge eine Traube. Etwa alle 3 Sekunden. Wer es schafft, hat ein Jahr lang Glück."),
 ("tv",     "Seit 1962 überträgt das Fernsehen die Glocke live. Und jetzt ist der Brauch auf TikTok gelandet. Manche essen die Trauben sogar unter dem Tisch."),
 ("payoff", "Ein Brauch, der als Spott über die Reichen begann. Heute sitzt die halbe Welt um Mitternacht da: mit vollen Backen und Tränen in den Augen. Und nennt das Glück."),
]

# Drei Haselnüsse für Aschenbrödel: als Sommerfilm geplant, DEFA-Studio hatte im Winter 1972/73 Kapazität, Drehbuch in wenigen Tagen umgeschrieben,
# Böhmerwald tiefer Schnee/-17 Grad/Sommerkostüme, Moritzburg ohne Schnee -> Kunststoffflocken weggeweht -> Fischmehl (stank), Kinostart März 1974,
# Weihnachten kommt nicht vor, trotzdem Weihnachtsklassiker. Pointe: verschobener Sommerfilm mit Schnee, den man besser nicht riecht.
_S = {"1972": "neunzehnhundertzweiundsiebzig", "1974": "neunzehnhundertvierundsiebzig", "17": "siebzehn"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Der Märchenschnee in Drei Haselnüsse für Aschenbrödel war zum Teil Fischmehl. Und er stank gewaltig."),
 ("why",    "Weißt du, warum? Eigentlich sollte der Film im Sommer spielen. Mit blühenden Wiesen statt Schnee."),
 ("studio", "Doch das große Filmstudio der DDR hatte erst im Winter 1972 Platz. Also wurde das Drehbuch in wenigen Tagen umgeschrieben. Aus Sommer wurde Winter."),
 ("cold",   "Im Böhmerwald klappte das fast zu gut. Tiefer Schnee und minus 17 Grad. Nur waren die Kostüme noch für den Sommer gemacht. Der Prinz fror in dünnen Strumpfhosen."),
 ("castle", "Ganz anders in Sachsen, am Schloss Moritzburg. Dort fehlte plötzlich der Schnee. Der See war gefroren, aber pechschwarz."),
 ("flakes", "Erst streute man Flocken aus Kunststoff. Doch der Wind wehte sie einfach davon."),
 ("fish",   "Dann kam die Rettung: Fischmehl. Es blieb liegen und sah aus wie echter Schnee. Aber es roch wie ein ganzer Fischmarkt. Genau vor diesem Schloss verliert Aschenbrödel ihren Schuh."),
 ("cinema", "1974 kam der Film in die Kinos der DDR. Im März. Und Weihnachten kommt darin gar nicht vor."),
 ("today",  "Trotzdem gehört er heute zum Fest wie der Baum. Allein in dieser Saison läuft er über zehnmal im Fernsehen. Natürlich auch an Heiligabend."),
 ("payoff", "Unser romantischstes Wintermärchen ist also ein verschobener Sommerfilm. Mit Schnee, den man zum Glück nur sieht. Frohe Weihnachten!"),
]

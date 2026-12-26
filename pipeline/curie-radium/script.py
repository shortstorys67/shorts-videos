# Marie & Pierre Curie: Radium am 26.12.1898 der Akademie gemeldet, Schuppen, Erz aus dem Erzgebirge, 900x stärker als Uran,
# Leuchten (Zerfall -> Energie), "Feenlichter", Tonne Erz -> 0,1 g, 3 Jahre, Fläschchen in der Tasche, Radium-Hype (Wasser/Seife/
# Schokolade/Zahnpasta), Marie stirbt 1934, Notizbücher strahlen bis heute (Bleikisten, Schutzkleidung, Haftungsverzicht), HWZ 1600 J.
_S = {"128": "hundertachtundzwanzig", "1898": "achtzehnhundertachtundneunzig", "26.": "sechsundzwanzigsten", "1934": "neunzehnhundertvierunddreißig",
      "900-mal": "neunhundertmal", "1600": "sechzehnhundert"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Heute vor 128 Jahren verkündete ein Ehepaar in Paris ein Weihnachtsgeschenk, das bis heute strahlt. Wortwörtlich."),
 ("shed",   "Marie und Pierre Curie forschen in einem kalten Schuppen. An einem Erz aus dem Erzgebirge, das viel stärker strahlt, als es dürfte."),
 ("found",  "Am 26. Dezember 1898 melden sie der Akademie: ein neues Element. 900-mal stärker als Uran. Sein Name: Radium."),
 ("why",    "Aber weißt du, warum es im Dunkeln leuchtet? Radium-Atome zerfallen von allein und schleudern dabei Energie heraus. Das bringt das Salz und die Luft drumherum zum Leuchten. Marie nennt ihre Röhrchen: Feenlichter."),
 ("work",   "Für ein Zehntel Gramm Radium braucht sie eine Tonne Erz. Drei Jahre lang. Die Fläschchen trägt sie in der Kitteltasche."),
 ("craze",  "Bald gibt es Radium in Wasser, Seife, Schokolade, sogar Zahnpasta. Als Wundermittel! Dass es krank macht, ahnt kaum jemand. Marie stirbt 1934, wohl durch die Strahlung."),
 ("notes",  "Und ihre Notizbücher? Strahlen bis heute. Sie liegen in Paris in Bleikisten. Wer sie öffnen will, braucht Schutzkleidung und muss unterschreiben: Lesen auf eigene Gefahr."),
 ("payoff", "Bis die Hälfte des Radiums zerfallen ist, dauert es 1600 Jahre. Also, wenn deine Lichterkette jetzt wieder in den Keller wandert: Maries Feenlichter leuchten einfach weiter."),
]

# Bleigießen: uraltes Silvester-Orakel (Molybdomantie, wohl schon bei den Römern), Blei schmilzt bei ~327 °C, Formen deuten,
# Stiftung Warentest 2012: 71 % Blei, ~25 % Antimon, Arsen; Dämpfe, Finger, Kinder stecken Figuren in den Mund;
# 2018 EU-Chemikalienverordnung: max. 0,3 % Blei -> Sets verschwinden; heute Wachs/Zinn, alte Figuren = Sondermüll.
# Pointe: Das Orakel konnte nie die Zukunft vorhersagen – nur, dass Blei krank macht.
_S = {"330": "dreihundertdreißig", "2012": "zweitausendzwölf", "71": "einundsiebzig", "2018": "zweitausendachtzehn",
      "0,3": "null Komma drei"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",    "Jahrhundertelang haben die Deutschen an Silvester Gift geschmolzen. Um ihre Zukunft vorherzusagen."),
 ("why",     "Weißt du, warum Bleigießen heute verboten ist? Der Brauch ist uralt. Schon die Römer sollen aus Blei die Zukunft gelesen haben. Sein Fachname: Molybdomantie. Nach dem griechischen Wort für Blei."),
 ("how",     "Das Prinzip ist einfach. Blei schmilzt schon bei rund 330 Grad. Ein Löffel über der Kerze reicht. Dann zischt das flüssige Metall ins kalte Wasser und erstarrt zu wilden Formen."),
 ("meaning", "Und die wurden gedeutet. Eine Blume hieß: neue Freunde. Ein Herz: Liebe. Ganze Familien saßen um Mitternacht über der Wasserschüssel."),
 ("test",    "Doch 2012 schaute die Stiftung Warentest genauer hin. Die Figuren bestanden zu 71 Prozent aus Blei. Dazu Antimon und sogar etwas Arsen."),
 ("danger",  "Beim Erhitzen steigen giftige Dämpfe auf. Blei bleibt an den Fingern hängen. Und Kinder stecken die glänzenden Figuren gern in den Mund. Dabei schädigt Blei das Nervensystem."),
 ("ban",     "2018 zog die EU den Stecker. Seitdem sind nur noch 0,3 Prozent Blei erlaubt. Die Sets verschwanden aus den Regalen."),
 ("today",   "Heute gießt man Wachs oder Zinn. Und die alten Bleifiguren? Die gehören in den Sondermüll."),
 ("payoff",  "Jahrhundertelang wollten wir aus Blei lesen, was das neue Jahr bringt. Dabei war die einzig sichere Vorhersage: Blei macht krank. Guten Rutsch!"),
]

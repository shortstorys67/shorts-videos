# Sektsteuer & Kaiserflotte: Schaumweinsteuer 1902 zur Finanzierung der Flotte, deckte nur winzigen Bruchteil, Hochseeflotte im Krieg meist im Hafen,
# Internierung Scapa Flow, Selbstversenkung 21.06.1919 (52 Schiffe), Steuer bleibt: 1933 abgeschafft, 1939 Kriegszuschlag, 1952 neues Gesetz,
# heute 1,02 EUR/0,75 l, >300 Mio. EUR/Jahr, 2026 geplante Erhöhung um 20 % im Bundestag gestrichen. Pointe: Schiffe am Meeresgrund – Steuer schwimmt oben.
_S = {"1902": "neunzehnhundertzwei", "1914": "neunzehnhundertvierzehn", "1919": "neunzehnhundertneunzehn", "1933": "neunzehnhundertdreiunddreißig",
      "1939": "neunzehnhundertneununddreißig", "1952": "neunzehnhundertzweiundfünfzig", "21.": "einundzwanzigsten", "52": "zweiundfünfzig",
      "20": "zwanzig", "300": "dreihundert"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Mit jedem Sekt an Silvester zahlst du eine Steuer für Kriegsschiffe, die seit über hundert Jahren auf dem Meeresgrund liegen."),
 ("why",    "Weißt du, warum? Deutschland, 1902. Der Kaiser will eine riesige Kriegsflotte. Schlachtschiffe kosten Unsummen."),
 ("tax",    "Also sucht das Reich neues Geld und findet es im Sektglas. Sekt trinken damals vor allem die Reichen. Ab 1902 kommt auf jede Flasche eine Steuer."),
 ("fleet",  "Das Geld soll die Flotte mitbezahlen. Doch es reicht nur für einen winzigen Bruchteil."),
 ("war",    "1914 beginnt der Erste Weltkrieg. Die große Flotte liegt meist im Hafen. Nach der Niederlage wird sie in Schottland festgehalten, in Scapa Flow."),
 ("sink",   "Am 21. Juni 1919 öffnen die deutschen Matrosen die Ventile. 52 Schiffe versinken."),
 ("stays",  "Die Flotte ist weg. Die Steuer bleibt. 1933 wird sie zwar abgeschafft. Doch 1939 kehrt sie zurück, als Kriegszuschlag."),
 ("today",  "Und nach dem Krieg? Bleibt sie einfach. Seit 1952 mit neuem Gesetz. Heute zahlst du einen Euro und zwei Cent pro Flasche. Zusammen über 300 Millionen Euro im Jahr."),
 ("now",    "Dieses Jahr wollte die Regierung sie sogar um 20 Prozent erhöhen. Der Bundestag hat das wieder gestrichen."),
 ("payoff", "Die Schlachtschiffe liegen also seit über hundert Jahren auf dem Meeresgrund. Ihre Steuer schwimmt immer noch oben. Prost Neujahr!"),
]

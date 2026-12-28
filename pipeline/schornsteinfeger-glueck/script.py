# Schornsteinfeger als Glücksbringer: dichte Holzstädte im Mittelalter, Ruß im Schlot brennt -> ganze Viertel in Flammen;
# erste Schornsteinfeger aus Norditalien, um 1500 sesshaft in deutschen Städten; Kaminfegerkinder (8-12 J.) aus dem Tessin;
# schwarz -> mit dem Teufel im Bunde / vertreibt Geister; Lohn zum Jahreswechsel + Neujahrswunsch; goldene Knöpfe;
# Pointe: Glücksklee = Sauerklee (Oxalis tetraphylla) aus Mexiko.
_S = {"1500": "fünfzehnhundert", "8": "acht", "12": "zwölf", "Tessin": "Tessihn"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Warum bringt ausgerechnet der schmutzigste Mann der Stadt Glück? Weil er früher ganze Städte vor dem Feuer bewahrt hat."),
 ("city",   "Im Mittelalter stehen die Häuser dicht an dicht. Viele sind aus Holz. Gekocht und geheizt wird mit offenem Feuer."),
 ("soot",   "Im Schornstein setzt sich Ruß ab. Schicht um Schicht. Und Ruß kann brennen."),
 ("fire",   "Fängt er Feuer, schlagen Flammen aus dem Kamin. Funken fliegen aufs Nachbardach. Und dann brennt nicht ein Haus, sondern ein ganzes Viertel."),
 ("why",    "Und weißt du, wer das verhindert? Der Mann mit dem Besen! Die ersten Schornsteinfeger kommen aus Norditalien und ziehen von Stadt zu Stadt. Um 1500 werden sie in deutschen Städten sesshaft."),
 ("kids",   "In die engsten Schlote klettern oft Kinder. Jungen von 8 bis 12 Jahren, aus armen Bergtälern im Tessin."),
 ("devil",  "Schwarz vom Ruß, hoch oben auf den Dächern: Manche halten ihn für einen Verbündeten des Teufels. Andere glauben, er vertreibt Geister und Unglück."),
 ("newyear","Und warum gerade an Neujahr? Eine Erklärung: Zum Jahreswechsel holt er sich seinen Lohn ab. Und wünscht dabei gleich ein gutes neues Jahr."),
 ("touch",  "Bis heute fassen ihn Leute an oder drehen an seinen goldenen Knöpfen. Damit ein bisschen Glück abfärbt."),
 ("payoff", "Und der Glücksklee, den wir dazu verschenken? Ist gar kein Klee. Sondern Sauerklee aus Mexiko. Unser Silvesterglück: ein Mann voller Ruß und ein Klee, der keiner ist."),
]

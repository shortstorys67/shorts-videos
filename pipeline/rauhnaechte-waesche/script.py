# Rauhnächte: früher keine Wäsche aufhängen – Wilde Jagd (Wotan), Laken als Leichentuch, Räuchern (Wacholder/Weihrauch, Name evtl. "Rauch"),
# Mondjahr 354 Tage vs. Sonnenjahr (11 Tage/12 Nächte "zwischen den Jahren"), Lostage = Monate, Comeback (DNB: 357 Titel seit 2007, Suchanfragen x10).
# Pointe: Die Wäsche-Regel hat überlebt – nur heißt der Geist heute Faulheit.
_S = {"354": "dreihundertvierundfünfzig", "2007": "zweitausendsieben", "350": "dreihundertfünfzig"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Jetzt beginnen die Rauhnächte. Und früher galt da eine strenge Regel: Bloß keine Wäsche aufhängen!"),
 ("why",    "Weißt du, warum? In diesen zwölf Nächten, so glaubte man, rast die Wilde Jagd durch die Luft. Ein Geisterheer aus Toten und Dämonen, angeführt von Wotan. Wer klug war, blieb drinnen und schaute nicht aus dem Fenster."),
 ("sheet",  "Flatterte draußen ein weißes Laken, könnte sich ein Geist darin verfangen. Schlimmer noch: Er nimmt es mit. Als Leichentuch für jemanden aus dem Haus."),
 ("smoke",  "Also blieb die Leine leer. Stattdessen räucherten die Leute ihr Haus aus, mit Wacholder und später mit Weihrauch. Vielleicht kommt daher sogar der Name: Rauchnächte."),
 ("gap",    "Aber warum genau zwölf Nächte? Eine Erklärung: Zwölf Mondmonate ergeben nur 354 Tage. Das Sonnenjahr ist elf Tage länger. Diese Lücke, elf Tage und zwölf Nächte, lag zwischen den Jahren."),
 ("los",    "Und jede dieser Nächte stand für einen Monat im neuen Jahr. Schien die Sonne, sollte auch dieser Monat gut werden."),
 ("today",  "Heute feiern die Rauhnächte ein riesiges Comeback. Seit 2007 sind über 350 Bücher dazu erschienen, die Suchanfragen haben sich verzehnfacht. Dazu Räuchersets, Orakelkarten und Rituale auf TikTok."),
 ("payoff", "Ob schon die Germanen so dachten, ist zwar unsicher. Aber eine Regel hat garantiert überlebt: Zwischen den Jahren keine Wäsche. Nur heißt der Geist heute: Faulheit."),
]

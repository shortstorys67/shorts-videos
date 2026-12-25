# Isaac Newton: Weihnachtsbaby 1642 (zu früh, "passte in einen Krug"), eigentlich 4.1.1643 (gregorianisch),
# Pest 1665 -> Cambridge zu -> Woolsthorpe: neue Mathematik, Prisma, Apfel (senkrecht, Mond), Apfel nie auf den Kopf,
# Geschichte erst ~60 J. später erzählt, Principia 1687, Baum steht noch. Pointe: Faul unterm Baum = Forschung.
_S = {"384": "dreihundertvierundachtzig", "1643": "sechzehnhundertdreiundvierzig", "1665": "sechzehnhundertfünfundsechzig",
      "1687": "sechzehnhundertsiebenundachtzig", "4.": "vierte", "hat's": "hat es"}
SPOKEN = {}
for k, v in _S.items():
    SPOKEN[k] = v
    for p in '.,:?!': SPOKEN[k + p] = v + p
BEATS = [
 ("hook",   "Heute vor 384 Jahren kam ein Baby zur Welt, so winzig, dass es in einen Krug gepasst hätte. Niemand glaubte, dass es überlebt. Sein Name: Isaac Newton."),
 ("cal",    "Geboren an Weihnachten. Fast jedenfalls. England zählte noch nach dem alten Kalender. Nach unserem war es der 4. Januar 1643."),
 ("why",    "Aber weißt du, warum eine Seuche uns die Schwerkraft geschenkt hat? 1665 bricht in England die Pest aus. Die Universität Cambridge macht dicht, und der junge Student Newton muss nach Hause, auf den Bauernhof seiner Mutter."),
 ("home",   "Keine Professoren, keine Vorlesungen. Nur Zeit. Und in dieser Zeit erfindet er eine ganz neue Mathematik. Mit einem Prisma zeigt er, dass weißes Licht aus allen Regenbogenfarben besteht."),
 ("apple",  "Und im Garten fällt ein Apfel vom Baum. Newton fragt sich: Warum fällt er immer senkrecht nach unten? Und zieht dieselbe Kraft vielleicht auch den Mond?"),
 ("myth",   "Aber: Auf den Kopf fiel ihm der Apfel nie. Das steht in keiner Quelle. Newton erzählte die Geschichte erst sechzig Jahre später als alter Mann beim Tee unter Apfelbäumen."),
 ("wait",   "Seine Gesetze der Schwerkraft veröffentlichte er erst 1687, über zwanzig Jahre nach dem Apfel. Und der Baum? Der steht bis heute."),
 ("payoff", "Also, falls dich heute jemand fragt, warum du nur faul unterm Weihnachtsbaum liegst: Sag einfach, du forschst. Bei Newton hat es ja auch geklappt."),
]

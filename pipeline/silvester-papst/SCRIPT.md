# Warum heißt Silvester Silvester? (63,0 s)

Trend-Anlass: Silvester 31.12.2026 – „Warum heißt Silvester so?“ ist zum Jahreswechsel ein Dauer-Suchthema (u. a. t-online, Sonntagsblatt, BRF erklären es zum 31.12.).

## Sprechtext
Siehe `script.py` (BEATS). Hook: „Heute Nacht feierst du Silvester. Der Name gehört einem Papst. Und seine berühmteste Geschichte ist gefälscht.“
Pointe: „Heute Nacht feiern wir also einen Mann, dessen berühmteste Geschichte nie passiert ist. Prost Neujahr!“

## Fakten & Quellen
- Silvester I. war ab 314 Bischof von Rom, starb 335; Gedenktag 31. Dezember → Name des letzten Tages im Jahr – t-online, Sonntagsblatt, BRF, firstlife.de (Tod 31.12.335; Sonntagsblatt: Beisetzung am 31.12., belegt im Liber Pontificalis). Text sagt deshalb vorsichtig „Im Jahr 335 stirbt er. Sein Gedenktag ist der 31. Dezember“.
- Über ihn ist historisch wenig bekannt (nahm nicht selbst am Konzil von Nicäa teil) – t-online.
- Legende: Silvester heilt Kaiser Konstantin vom Aussatz und tauft ihn; aus Dank Konstantinische Schenkung (Rom + Westreich, kaiserliche Insignien) – BRF, Sonntagsblatt, EBSCO Research Starter.
- Die Urkunde ist eine Fälschung, entstanden kurz nach 750 (wohl im Lateran) – EBSCO; Sonntagsblatt („Jahrhunderte später“). Im Mittelalter zur Stützung päpstlicher Macht benutzt – EBSCO.
- Lorenzo Valla wies 1440 die Fälschung nach, u. a. über den Begriff „Satrap“, den ein Römer zu Konstantins Zeit nicht benutzt hätte, und spätes Latein – Wikipedia (Lorenzo Valla), historyofinformation.com, EBSCO.
- Konstantin wurde erst kurz vor seinem Tod 337 (22. Mai) auf dem Sterbebett getauft, von Bischof Eusebius von Nikomedia – Wikipedia (Eusebius of Nicomedia), Sonntagsblatt. Silvester war seit 335 tot → „zwei Jahre“.
- Bewusst weggelassen: Behauptung, Gregor XIII. habe 1582 den 31.12. zum Jahresende gemacht (Quellen widersprüchlich; Sonntagsblatt: 1582 führte nicht den 1. Januar ein).

Links:
- https://www.t-online.de/nachrichten/panorama/wissen/geschichte/id_101025238/silvester-heisst-nicht-ohne-grund-silvester-die-geschichte-ueberrascht.html
- https://www.sonntagsblatt.de/artikel/kultur/warum-heisst-silvester-silvester-ursprung-und-geschichte
- https://brf.be/gesellschaft/landundleute/526622
- https://www.firstlife.de/heiliger-silvester-machtverteilung-kaiser-und-papst
- https://www.ebsco.com/research-starters/history/donation-constantine-exposed
- https://en.wikipedia.org/wiki/Lorenzo_Valla
- https://historyofinformation.com/detail.php?entryid=2172
- https://en.wikipedia.org/wiki/Eusebius_of_Nicomedia

## Gestaltung
Generische Bohnenkopf-Figuren (Bischof mit Mitra, Kaiser mit Lorbeer als Legendenfigur, Mönch, Kardinal, Fürst, Gelehrter, Römer, Partygäste) – keine Porträts realer Personen, keine Marken/Logos.
Welten: Silvester-Großstadt (Nacht), Rom (Tag), Kirche (Gold), Gruft (Kerzen), Palast (Tag/Nacht), Schreibstube (Nacht), Gelehrtenstube.
Musik/SFX selbst synthetisiert (`audio_silvester.py`): festliches Pizzicato + Glocken, Orgel-Akkorde, Spannungs-Drone, Feder-Kratzen, Siegel, Gong, Feuerwerk.
Build: `bash mk.sh` (story.js = story_base + helpers_fw + extras + lib + hats + worlds + story_main).

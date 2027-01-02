# Quadrantiden – Sternschnuppen aus einem Sternbild, das es nicht mehr gibt (70,2 s)

Trend-Anlass: Quadrantiden-Maximum in der Nacht 3./4. Januar 2027 (IMO: 4. Jan. ca. 4:25 MEZ, Mond stört kaum) – Berichte u. a. heidelberg24, Stuttgarter Zeitung, starwalk, sterngucker; erster großer Meteorstrom des Jahres.

## Sprechtext
Siehe `script.py` (BEATS). Hook: „Diese Sternschnuppen kommen aus einem Sternbild, das es nicht mehr gibt. Und in der Nacht auf Montag regnen sie wieder.“
Pointe: „Das Sternbild wurde gelöscht, der Komet ist verschwunden. Nur den Sternschnuppen hat das keiner gesagt.“

## Fakten & Quellen
- Sternbild Quadrans Muralis (Mauerquadrant) 1795 von Jérôme Lalande geschaffen, zu Ehren des Mauerquadranten, mit dem er in Paris (École Militaire) zehntausende Sterne katalogisierte – constellation-guide.com, Wikipedia „Quadrans Muralis“.
- Lage zwischen Bärenhüter (Bootes) und Drache (Draco) – Wikipedia, constellation-guide (Fortin 1795: zwischen Drache, Bärenhüter und Herkules).
- Mauerquadrant = an der Wand montierter Viertelkreis zur Messung von Sternhöhen am Meridian – constellation-guide.
- Januar 1825: Antonio Brucalassi (Italien) meldet den Schwarm – EarthSky, Wikipedia „Quadrantids“.
- Name des Stroms nach dem Sternbild – EarthSky, Wikipedia, sterngucker.de.
- IAU 1922 (Generalversammlung Rom): 88 Sternbilder, Mauerquadrant nicht mehr dabei – constellation-guide, EarthSky, sterngucker.de (88 Sternbilder seit 1922).
- Komet C/1490 Y1 von Astronomen in China, Japan und Korea beobachtet, seitdem nicht mehr gesehen – Wikipedia, EarthSky, The Register (2008), sterngucker.de.
- 2003 EH1 im März 2003 von LONEOS (Lowell Observatory) entdeckt, Jenniskens: Mutterkörper; möglicherweise Fragment/Rest des Kometen von 1490 – EarthSky, Wikipedia, sterngucker.de („könnte ein Fragment des Kometen sein“ → im Text „vermutlich“).
- Schmale Staubspur, Erde kreuzt sie Anfang Januar; Maximum nur wenige Stunden – sterngucker.de, heidelberg24 (ca. 6 h), Wikipedia (~8 h über halber Maximalrate).
- 41 km/s – Wikipedia „Quadrantids“.
- Maximum 2027: 4. Januar gegen 4:25 MEZ (IMO, ±2,5 h) / 3:30 UTC (AMS/IMO laut EarthSky) → „Montag gegen halb fünf Uhr früh“; 4.1.2027 ist ein Montag.
- Bewusst weggelassen: konkrete Meteorzahl pro Stunde (ZHR-Werte sind Idealwerte).

Links:
- https://www.heidelberg24.de/wetter/quadrantiden-sternschnuppen-2027-hier-sieht-man-sie-himmelsphaenomene-94653732.html
- https://earthsky.org/astronomy-essentials/everything-you-need-to-know-quadrantid-meteor-shower/
- https://www.sterngucker.de/sternschnuppen/quadrantiden/
- https://en.wikipedia.org/wiki/Quadrans_Muralis
- https://www.constellation-guide.com/constellations/former-constellations/quadrans-muralis
- https://en.wikipedia.org/wiki/Quadrantid
- https://www.theregister.com/2008/01/08/quadrantid_meteors/
- https://www.stuttgarter-zeitung.de/panorama/sternenhimmel-ueber-deutschland-sonne-mond-und-sterne-im-januar-sternschnuppen-zu-jahresanfang-79880069.html

## Gestaltung
Generische Bohnenkopf-Figuren (Astronom mit Dreispitz 1795, Gehilfe, Italiener 1825, Astronomen 1922, Sterngucker 1490, Forscherin 2003, Familie) – keine Porträts realer Personen. Sternbilder stilisiert.
Welten: verschneite Winternacht mit Sternschnuppen (Radiant im alten Mauerquadranten), Pariser Sternwarte mit Mauerquadrant, Saal in Rom, ostasiatische Dächer mit Komet, Kontrollraum mit Bahn-Monitor.
Musik/SFX selbst synthetisiert (`audio_quad.py`): Nacht-Celesta, Spannungs-Drone, Sternschnuppen-Zischen, Gong, Piepen, Stempel.
Build: `bash mk.sh` (story.js = story_base + helpers_fw + extras + lib + hats + worlds_q + story_main), dann `python3 tts.py`, `python3 audio_quad.py`, `node render.mjs video 0-2107 video_raw.mp4`.

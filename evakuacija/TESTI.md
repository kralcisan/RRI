# Preverjanje kampanje · 15. 12. 2026

Zaženi python zagon.py. Na izpisanem naslovu odpri [preizkus pravil](tests/check.html) in [preizkus poti](tests/campaign.html). Uporabljata samostojno igro v okvirju, nadzorovane časovne korake in ločen ključ rekorda. Zavihek pusti v ospredju.

## Rezultati predhodnega preizkusa v Qt WebEngine

Spodaj so rezultati, zapisani za kampanjo pred uskladitvijo dokumentacije. Uskladitev ne spreminja igralne kode ali testov; rezultatov ne predstavljamo kot novo izvedbo testov.

| Sklop | Stanje | Kaj je bilo preverjeno |
|---|---|---|
| Pravila | PASS | 70 preverjanj in DONE, vključno s premorom, poškodbo, časom, 20 ponovitvami in začetnim paketom |
| Prehodi | PASS | Po tretji bateriji igra ostane aktivna, prehod zahteva izhod. Štirikrat po tri različne možnosti. Izbira s tipko in klikom. |
| Cilji | PASS | Kartice, prekinjen zagon, trije generatorji, zavrnjen napačen rele, vsi štirje releji |
| Finale | PASS | Pojav Varuha, krog, umik, zavrnjen izhod ob živem šefu, zadetek, izhod in rekord v localStorage |
| Nadgradnje | PASS | Vseh sedem učinkov, ločeni tarči, oklep, obnova in ponastavitev |
| Kampanja | PASS | Avtomatski igralec je prešel pet sektorjev z dogodki tipkovnice in miške. Hiter uspešen poskus traja približno 183 s simulacije. |
| Predvajanje | PASS | Ločen preizkus na virtualnem izhodu je prejel dogodek playing za vseh pet skladb, alarm, strel, zadetek in poraz zombija |
| Poslušanje | BLOCKED | Okolje nima uporabnikovih zvočnikov |
| Windows in osebni občutek | NOT RUN | Študent mora osebno preizkusiti zaganjalnik, glasnost in trajanje svojih poskusov na predstavitvenem računalniku |

Preizkus pravil za posamezne robne primere nastavlja položaje, čas in HP. Test poti uporablja igralne vhode brez dodeljevanja zdravja, točk ali prehodov. Izbira nadgradenj in lega paketov sta naključni, zato avtomatski igralec lahko tudi izgubi. Ob neuspehu preveri izpis sektorja, preostalo zdravje in vzrok.

Prva pot na ploščadi se je končala s porazom po 42 s, ker sta se sprožala dva sistema za ustvarjanje nasprotnikov. Po spremembi na časovne okrepitve so uspeli trije zaporedni poskusi. Rezultat avtomatske poti ni meritev trajanja človeške igre.

## Regresijski pregled 16. 12. 2026

Pregledana je bila dejanska JavaScript koda vseh 14 modulov. Izolirano izvajanje z nadomestnimi objekti DOM, Canvas, Audio, dogodki in localStorage; generator naključij je ponovljiv (semena 1–10 za pravila, 1–20 za kampanjo). To ni nov test v pravem brskalniku niti meritev grafike, zvoka ali FPS. Dostop do oddaljenega repozitorija iz lokalnega okolja Chromium ni bil na voljo.

| Preizkus | Rezultat |
|---|---|
| Prvotna pravila pred popravki | 5 × 70 PASS, DONE |
| Ločene regresije pred popravki | 11/11 neuspešnih |
| Ločene regresije po popravkih | 11/11 uspešnih |
| Razširjeni tests/check.js | 10 × 81 PASS, DONE |
| Celotna kampanja pred popravki | 19/20 WON |
| Celotna kampanja po popravkih | 19/20 WON; enaki izidi pri istih semenih |

Pri semenu 20 se je tako pred kot po popravkih avtomatski igralec končal s porazom zaradi izgube zdravja na ploščadi po 48,9 s, brez izjeme JavaScript. To je odprto vprašanje uravnoteženja, ne nov regresijski izid. Težavnosti nismo umetno zmanjšali. Izidi avtomatske strategije niso napoved uspešnosti človeka.

Pokrite napake: prečkanje vogalov zidov in tarč, najbližja tarča, preboj v istem koraku, tarča pred zidom, natančno odpiranje vrat in regeneracija, izgubljen spust leve miškine tipke, prenos napredka med napravami, izčrpane možnosti nadgradenj in neveljaven shranjeni rekord. Novi preizkusi so vključeni v tests/check.js. Prava izvedba obeh strani testov v brskalniku in osebni preizkus na Windows ostajata odprta.

## Osebni preizkus na Windows — odprto

Razširi aktualni projektni ZIP, dvoklikni `ZAZENI.bat` ali izvedi `python zagon.py`, odpri igro ter obe strani testov. Pri aktualnem preizkusu pravil pričakuj 81 PASS in DONE, pri preizkusu poti pa WON in DONE; če pot zaradi naključnosti ne uspe, zabeleži tudi neuspeh in vzrok. Osebno preizkusi kontrolo sprinta, priklop, prehod, glasbo in učinke ter zabeleži dejansko trajanje igranja.

| Podatek | Dejanski rezultat (izpolni študent) |
|---|---|
| Datum, Windows in brskalnik | ___ |
| Zagon in obe strani testov (izpis) | ___ |
| Osebno igranje, sektor in trajanje | ___ |
| Zvok, glasnost in opažene težave | ___ |
| Lastna sprememba, preverjanje in commit | ___ |

Prazna polja pomenijo, da osebni preizkus ni potrjen; niso oznaka PASS.

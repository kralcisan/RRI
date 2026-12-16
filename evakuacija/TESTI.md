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

## Uravnoteženje in optimizacija 16. 12. 2026

Primerjava dejanske igralne logike v izoliranem JS okolju z nadomestnimi DOM, Canvas, Audio in localStorage. Za vsako nastavitev štiri prioritete nadgradenj, semena 1–12, skupaj 48 kampanj. Avtomatski igralec uporablja enake poti in igralne vhode; ne dodeljuje si zdravja ali prehodov. Rezultati niso meritev človeške igre.

| Strategija | Pred spremembami | Po spremembah |
|---|---:|---:|
| Uravnotežena (balanced) | 12/12 | 12/12 |
| Obrambna (defense) | 7/12 | 12/12 |
| Gibanje in streljanje (mobility) | 0/12 | 8/12 |
| Regeneracija (recovery) | 0/12 | 12/12 |
| Skupaj | 19/48 | 44/48 |

| Sektor | Dokončani pred / po | Povprečen čas po (s) | Povprečen HP po |
|---|---:|---:|---:|
| Skladišče | 48 / 48 | 24,4 | 15,0 |
| Laboratorij | 48 / 48 | 5,7 | 28,1 |
| Garaža | 48 / 48 | 23,7 | 30,8 |
| Elektrarna | 26 / 48 | 31,4 | 27,2 |
| Ploščad | 19 / 44 | 92,1 | 19,7 |

Povprečja vključujejo le dokončane sektorje. Preizkušeni so bili blažji in močnejši posegi v šefa, število okrepitev, trajanje relejev ter začetne položaje nasprotnikov. Izbrani poseg ohrani 60 HP Varuha, 8 začetnih nasprotnikov na ploščadi, do 3 okrepitve na 14 s pri meji 12, 6 začetnih nasprotnikov v elektrarni z zamaknjenim prvim valom, 5-sekundne releje in 2 HP regeneracije na 10 s. Preostale 4 kampanje (mobility, semena 4, 6, 8, 10) se končajo s porazom na ploščadi; zmaga ni zagotovljena.

Ponovljiv preizkus v brskalniku: `tests/campaign.html?seed=1&strategy=balanced` (strategije balanced, defense, mobility, recovery). Brez parametrov ostane običajna naključna kampanja.

- Razširjeni preizkus pravil: 10 × 87 PASS in DONE.
- Optimizacija trkov: med 20.000 naključnimi primeri sta prejšnji in optimizirani sweepAabb vrnila enak rezultat.
- V 48 kampanjah je široki preizkus pred natančnim izračunom izločil 8.239.566 od 8.271.935 klicev sweepAabb (99,61 %). To meri izločene klice, ne pospeška FPS.
- Priklop se izriše nad temo; zdravje in barva ure se v DOM zapišeta le ob spremembi. Dejanski izris, FPS, glasnost in brskalniška združljivost po spremembah še niso izmerjeni.

## Pregled skladnosti 16. 12. 2026

Izhodiščni ZIP pri commitu 618f134df0b1f9e254991b508d7f9d5eef3a6224: razširjenih 42 datotek, vseh 42 se ujema s pripadajočim Git blob SHA-1 in CRC32, brez manjkajočih datotek ali napačnih relativnih JS uvozov. HTML nima zunanjih skriptnih virov. To je preverjanje celovitosti paketa, ne ponoven zagon v brskalniku. V tem koraku je bila dopolnjena dokumentacija, igralna koda in testna logika sta nespremenjeni. Rezultati prejšnjih simulacij zato ostanejo zgodovinski rezultati iste kode. Lokalni dostop do GitHuba iz okolja Chromium ni bil mogoč (DNS); novo dejansko testiranje brskalnika in zvoka ostaja odprto. Podrobno poročilo: [SKLADNOST.md](SKLADNOST.md).

## Osebni preizkus – razpoložljiva evidenca

Uporabnik je zagnal lokalni strežnik, odprl igro na telefonu, poslal posnetke zaslona, poročal o zatikanju, premajhni areni, praznem zaslonu in napaki 404. Po popravku je potrdil, da mu je mobilni prikaz všeč. Ločeni rezultati Windows testnih strani, trajanje celotne osebne kampanje, izmerjen FPS/zvočna zakasnitev in samostojni programski posegi niso zabeleženi. Zagovori so zaključeni po potrditvi študenta. Naslednji odseki so kronološki tehnični zapisi, ne nove meritve.


## Fullscreen in dotik – 16. 12. 2026

Po zahtevani prilagoditvi sta ostali logična arena 960 × 540 in osnovna pravila nespremenjeni. Ponovljena obstoječa preverjanja v izoliranem JS okolju: **87/87 × 10 = 870 PASS** (semena 1–10). Štiri kampanje (seme 1, balanced, defense, mobility, recovery): vse WON/DONE. To so simulirani preizkusi z nadomestnim DOM, Canvas in medijskim predvajalnikom, ne pravi mobilni brskalnik.

Dodan je [mobilni test](tests/mobile.html) s 22 preverjanji: vklop dotika, razmerje 16:9, mrtva cona, začetek, leva in desna palica hkrati, spust in preklic, sprint, prevzem in odlaganje, prepoved sprinta med nošenjem, premor/nadaljevanje, rotacija, kratek dotik med frejmoma, izbira nadgradnje, poraz, ponovni začetek in izklop dotika. V izoliranem okolju: 22/22 PASS in DONE. Za fizični preizkus odpri /tests/mobile.html na lokalnem strežniku. Preveri še dejansko celozaslonsko funkcijo, varne robove, obe orientaciji, dva prsta in gumba, zvok, Wi-Fi ter odhod v ozadje na iOS/Android. Teh fizičnih preizkusov ne označujemo kot opravljenih.

## Mobilna optimizacija – naslednja revizija

Odziv uporabnika: zagon prek lokalnega omrežja deluje; prvotni mobilni način je počasen. Izris zmanjšan na 640 × 360 (55,6 % manj pikslov) in ciljno 30 FPS, simulacija uporablja korake 1/60 s; možen preklop na 960 × 540/60 FPS. To so nastavitve, ne izmerjene sličice na telefonu. Statična arena in meni se predizrišeta, dinamična maska teme je predpomnjena. Dodana analogna palica in izbirna pomoč AUTO. Dejanski fizični mobilni test po spremembah ostaja odprt.

Ponovitev po optimizaciji: 870/870 obstoječih preverjanj (10 semen), 34/34 mobilnih preverjanj, štiri od štirih kampanj na semenu 1 z izidom WON. Dodatno nadzorovan klic mobilne zanke pri 30 FPS potrdi eno simulacijsko sekundo po 30 intervalih. Preizkusi uporabljajo nadomestne dogodke, DOM, Canvas in zvok; niso meritev realnega FPS, temperature, baterije ali uporabnosti fizičnega telefona. Na telefonu ostane odprt preizkus izrisa in odzivnosti v obeh orientacijah.

## Kompaktna ležeča postavitev

Uporabnik je s posnetkom potrdil zagon z začetnega zaslona. Zaradi dveh zgornjih vrstic in opozorila je bila arena še vedno premajhna. Dopolnjena je mobilna CSS mreža z eno vrstico HUD/premor, skritim opozorilom med igranjem in zaznavo samostojnega prikaza. Osnovna logika, ločljivosti in merjenje na dotik ostanejo enaki. Dejanski prikaz te dopolnitve na fizičnem iPhonu še ni potrjen.

## Aktualna celovita mobilna prenova

Preverjeno v izoliranem JS okolju: 87 pravil × 10 semen = 870 PASS; 46 mobilnih preverjanj (kamera štirih razmerij, robovi, indikator cilja, AUTO, analogno gibanje, dva prsta, preklic, prehodi, ponovni začetek), 4 kampanje na semenu 1 z izidom WON in en nadzorovan časovni preizkus (60 intervalov = 1 s simulacije). Zvočni modul je dodatno preizkušen z nadomestnim AudioContext, fetch in HTMLAudio: 8/8 preverjanj (8 dekodiranj, omejitev ponavljanja, ponovni strel, meja 8 glasov, ustavitev, mute, fallback, desktop). To ni fizična meritev FPS ali zakasnitve; pravi iOS/Android, postavitev, zvok in odzivnost ostajajo za osebni preizkus. Starejši opisi 30 FPS so zgodovinski. Spremembe dokumentacije in testnega načina ne spreminjajo osnovnih igralnih pravil.

## Poročilo uporabnika: prazen zaslon

Po objavi mobilne prenove je uporabnik poročal, da se nič ne prikaže. Natančen vzrok na napravi še ni potrjen. Odstranjene so prekrivajoče se stare mobilne postavitve, dodan je ločen lokalni URL za svež predpomnilnik, rezervna velikost viewporta in vidna diagnostika zagona ter prvega izrisa. Popravek ne spreminja igralnih pravil. Fizični preizkus na uporabnikovi napravi ostaja odprt.

Ponovitev po popravku: preverjeni vsi imenovani uvozi/izvozi JS, 5/5 simulacij zagona in prvih igralnih sličic (390×844, 844×390, 320×568, začetna velikost 0×0, desktop 1366×768), 870/870 regresijskih, 46/46 mobilnih preverjanj in 4/4 kampanje WON. Uporabljen nadomestni DOM in strožji nadomestni Canvas, ne fizični Safari. Natančen vzrok praznega zaslona še ni potrjen.

## Sprotni napotki na računalniku

Uporabnik je potrdil, da mu je aktualni mobilni prikaz všeč, in zahteval samo enake sprotne napotke na računalniku. V namizni veji izrisa je dodan prosojen pas na dnu arene z obstoječo funkcijo mobileHint(). Prikazan je le v PLAYING. Mobilna veja izrisa in vse druge igralne datoteke so nespremenjene. Ciljno preverjanje z nadomestnim Canvasom: 12 kontekstov napotkov, 6 neigralnih stanj brez napotka, 1 preverjanje mobilne veje (19/19 PASS). To ni fizični preizkus brskalnika.

## Administrativni zaključek

Uporabnikova potrditev sprejemljivega mobilnega prikaza dopolni starejše statuse odprtega fizičnega preizkusa, vendar ni dokaz izmerjenega FPS ali zvočne zakasnitve oziroma preizkusa vseh naprav in sektorjev. V tem koraku se igralna koda in testi ne spreminjajo; preverja se vsebina in integriteta arhivov, ne izvaja novih igralnih simulacij.

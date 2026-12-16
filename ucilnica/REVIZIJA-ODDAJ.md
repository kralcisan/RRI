# RRI — končna revizija vseh oddaj

16. 12. 2026 · Veja oddaje-rri-2026 · izhodišče f3ed23e717f5838bd23484fce1d815e3eb70258a.
Izvirni profesorjev repo: [rpritr/RRI pri 76c0971](https://github.com/rpritr/RRI/tree/76c09719a856bc741ef0cddfcb5aaf1b3561ced0). Vseh osem labXX/README.md ima isti Git blob kot v študentskem repozitoriju. Projektna merila so obravnavana v [SKLADNOST.md](../evakuacija/SKLADNOST.md).

## Celovitost in zagon

Vseh 9 prvotnih ZIP-ov je bilo razširjenih z validacijo CRC32 in varnih relativnih poti, njihov SHA256 se ujema s prvotnim manifestom. Vsak osvežen laboratorijski ZIP je ponovno razširjen in primerjan z vsemi izvirnimi ali popravljenimi datotekami. Preverjeni so relativni JS uvozi ter lokalni HTML src/href in dinamični poti testov v igralnem iframe. Projektni ZIP ni spremenjen; vsebuje 43 datotek. Vsi paketi vsebujejo samostojen README in lokalne teste, brez JS knjižnic iz spleta. Laboratorijski zagon: razširi ZIP, v mapi LAB0X poženi python -m http.server 8080 --bind 127.0.0.1, odpri /starter/ in /tests/check.html. Projekt: python zagon.py iz evakuacija.

| Paket | Datotek | Kumulativne skupine testov (3 ponovitve) | SHA256 |
|---|---:|---:|---|
| RRI-LAB01.zip | 13 | 3/3 | `97c0fabe8680d26db23184af41d896222be0677c8994304caf2f2222f5eaf26b` |
| RRI-LAB02.zip | 17 | 6/6 | `62e54589ee212885daf5b89cfe00117b42b060493808803d20c4f3e412106074` |
| RRI-LAB03.zip | 15 | 9/9 | `7d90296ccef194a18a78ac393c98fcfa0a522074cd8e85493c06e9fcd09f7abc` |
| RRI-LAB04.zip | 17 | 12/12 | `43c4032d98e323fb16724d6cc85e80bae40db14b779c2d01e4b74fe25dfcea18` |
| RRI-LAB05.zip | 18 | 15/15 | `9463bb4ae4d029c853c627cfd08824f36b08a945b4d548a6076a1ae4e4cbbc3f` |
| RRI-LAB06.zip | 18 | 18/18 | `2024fba275bef3dac7396d85896cbe6ddc38a2d66b8a1807b611559cb25e21e4` |
| RRI-LAB07.zip | 18 | 21/21 | `6aaf7089c59ff365094a50ab46a015e82b27ab47f23ef96a0a7513accc16ce10` |
| RRI-LAB08.zip | 25 | 24/24 | `d3a498c980eb79b3084d6d69f223f616b452b1433c8061cd9a1d609c73ce6b86` |
| RRI-PROJEKT-Evakuacija.zip | 43 | 87 pravil × 10; 44/48 kampanj (prejšnja faza iste kode) | `b7d401f9a49d7398bbe8956e63c25bc9be7765912d92c9d24d789e59cb8163a5` |

Skupaj: 184 datotek v devetih paketih. Laboratoriji: 24 izvedbe paketnih testov, 108/108 kumulativnih skupin PASS. Pred posegi je vsak paket enkrat prestal isti simulirani test. Testi se izvajajo nad kodo iz ZIP-a v izoliranem JavaScript okolju z nadomestnimi DOM, dogodki, Canvas pravokotniki in requestAnimationFrame; semena 1–3. Ne dokazujejo dejanskega prikaza, merjenja FPS ali združljivosti Windows. Prejšnjih realnih Qt testov ne predstavljamo kot nove. Aktualni projektni paket je nespremenjen od pregleda skladnosti; v tem koraku njegovih igralnih testov nismo ponovno poganjali.

## Tedenska merila in dokaz

| Teden | Izpolnjena tehnična merila | Dokaz / osebne obveznosti |
|---|---|---|
| [LAB01](../lab01/README.md) | WASD, clamp, dt, zavestna sprememba barve in hitrosti, pitch in GDD ≥4 mehanike | starter/game.js, docs/moj-GDD.md, oddaje/teden_1; prvotna refleksija ostane, osebna potrditev potrebna |
| [LAB02](../lab02/README.md) | Šest modulov, normalizacija, puščice, sprint, meje, README, gitignore | starter/js; commiti 63a011d, 43f9b97, db5d0b8, ff4eedb; lokalni git status in osebni preizkus odprta |
| [LAB03](../lab03/README.md) | update/draw/rAF, dt v sekundah in meja 0,05, MENU/PLAYING/PAUSED | game.js, world.js, input.js, test 0/10000 in visibility; osebna korekcija in razlaga odprti |
| [LAB04](../lab04/README.md) | AABB, ovire, osi, dummy v enemies.js brez seek, meje in drsenje | collision.js, enemies.js, world.js, render.js, test štirih strani; osebna sprememba ovire odprta |
| [LAB05](../lab05/README.md) | Miška, pretvorba merila, smer, dt, despawn, cooldown | input.js, bullets.js, test ničelne smeri, kratek klik in rob; osebna sprememba parametra odprta |
| [LAB06](../lab06/README.md) | HP palica, 5 škode, hurtTimer, GAME_OVER, R in nov dummy | player.js, game.js, render.js, test škode, premora in reseta; osebna sprememba številk odprta |
| [LAB07](../lab07/README.md) | Score, val 1 → 2, rast, HUD, restart, GDD | bullets.js, enemies.js, 160 preizkusov spawna, 20 resetov v vsakem kumulativnem sklopu; osebna sprememba krivulje odprta |
| [LAB08](../lab08/README.md) | Seek, hitri od vala 2, trije tipi z različnimi points, HP in hitrostmi, palice, skupna baza, pot A | config.js, enemies.js, bullets.js, render.js, test pragov, score in poti do vala 7; osebna sprememba in realni 2–3-minutni preizkus odprta |

LAB08 sedaj uporablja nagrade 10/15/30, zato po šestih valovih pričakujemo 710 točk. Starejši dokumentirani rezultat 600 je iz prejšnje kode. Projekt Evakuacija ostaja pri lastnih pravilih in prej preverjenem ravnovesju. LAB04–06 imajo dummy v ločenem modulu, LAB06 ga ponastavi pri R. GDD vsakega tedna jasno loči izvedene funkcije od načrta. Dodani so .gitignore, prenosljiva navodila za zagon in zapisi revizije. LAB08 je usklajen s trenutno skupno kodo v starter/ in tests/. Izvirne refleksije prvih dveh tednov so ohranjene. Revizijski commit ni dokaz, da je študent vsa tedenska dela opravil pravočasno ali samostojno.

## Spremembe paketov

- RRI-LAB01.zip: README.md, docs/moj-GDD.md, oddaje/teden_1/lab01.md, .gitignore.
- RRI-LAB02.zip: README.md, docs/moj-GDD.md, oddaje/teden_2/lab02.md, .gitignore.
- RRI-LAB03.zip: README.md, docs/moj-GDD.md, oddaje/teden_3/lab03.md, .gitignore.
- RRI-LAB04.zip: README.md, docs/moj-GDD.md, oddaje/teden_4/lab04.md, starter/js/world.js, .gitignore, starter/js/enemies.js.
- RRI-LAB05.zip: README.md, docs/moj-GDD.md, oddaje/teden_5/lab05.md, starter/js/world.js, .gitignore, starter/js/enemies.js.
- RRI-LAB06.zip: README.md, docs/moj-GDD.md, oddaje/teden_6/lab06.md, starter/js/game.js, starter/js/world.js, tests/check.js, .gitignore, starter/js/enemies.js.
- RRI-LAB07.zip: README.md, docs/moj-GDD.md, oddaje/teden_7/lab07.md, .gitignore.
- RRI-LAB08.zip: PRIPRAVA-NA-PROJEKT.md, README.md, ZAGOVOR.md, docs/moj-GDD.md, oddaje/teden_8/lab08.md, starter/README.md, starter/js/bullets.js, starter/js/config.js, tests/check.js, .gitignore.
- Projekt: ZIP in kontrolna vsota sta ostala nespremenjena.

## Pred dejansko oddajo

Za vsak ZIP odpri lokalni README, preveri zagon v pravem brskalniku in konzolo, odigraj zahtevano vajo ter opravi lastno spremembo in razlago. Pri projektu potrdi še licenco, osebno refleksijo, preizkus sošolca in zagovor. Preveri roke ter dejanski način oddaje v Arnes učilnici. Dostopa do učilnice in potrdila oddaje nimamo. Tehnično pripravljeni paketi niso dokaz opravljenega predmeta. Ne izmišljaj osebnih rezultatov. Če osebno spremeniš kodo, osveži njen GDD/test in ponovno sestavi isti ZIP ter SHA256.


## Naknadna sprememba projekta – fullscreen in telefon (16. 12. 2026)

Prejšnja tabela je zgodovinski posnetek revizije commita 0545d6c. Aktualni projektni ZIP ima 46 datotek (50 vnosov z mapami), 630137 bajtov in SHA256 `4a630f40baa566e2326e903d41b8cbab1583d9b267fee83fd23bc1fce3d86b98`. Vključen je mobile.js in dva mobilna testa. Vsi spremenjeni vnosi se ujemajo z izvornimi datotekami in CRC32; 33 nespremenjenih vnosov je ohranjenih bajtno identično, vključno s stisnjenimi podatki. Osem laboratorijskih ZIP-ov ni spremenjenih. Skupaj je zdaj 187 datotek v devetih paketih. Po spremembi: 870/870 obstoječih preverjanj, 22/22 mobilnih preverjanj, štiri kampanje (seme 1) WON v izoliranem JS okolju. Pravi mobilni brskalnik, fullscreen, fizični dotik in zvok še niso preizkušeni. Zgodovinski rezultati 44/48 niso nova serija testov. Uporabnik potrjuje zaključene zagovore; oddaja Arnes še ni potrjena.


## Optimizacija mobilnega izrisa (po uporabnikovem preizkusu)

Aktualni projektni ZIP: 46 datotek, 50 vnosov z mapami, 648341 bajtov, SHA256 `2808a581f356c1d7420a5c5def7dc3a1ad48e97e353dd19727a45a84ba9ed501`. Štirinajst posodobljenih vnosov je primerjanih z izvornimi bajti in CRC32; 36 nespremenjenih vnosov je ohranjenih bajtno identično. Osem laboratorijskih ZIP-ov ostane nespremenjenih. Ponovljeni simulirani testi: 870/870 obstoječih, 34/34 mobilnih, 4/4 kampanje (seme 1), nadzorovana mobilna zanka s pravilnim simulacijskim časom. Zmanjšanje izrisnih pikslov ni meritev dejanskega FPS. Fizični preizkus optimizacije na telefonu ostaja odprt. Oddaja Arnes še ni potrjena.


## Kompaktna ležeča postavitev

Aktualni projektni ZIP: 46 datotek, 50 vnosov, 652830 bajtov, SHA256 `d1a9e6c298183c6c643f6741068ade7ef4132efffcd45ef40282b4015e3fbce8`. Šest spremenjenih vnosov preverjenih po bajtih in CRC32, 44 nespremenjenih vnosov ohranjenih bajtno identično. Mobilni HUD/premor v eni vrstici, prepoznava samostojnega prikaza, brez fullscreen opozorila med igro. Predhodni rezultati simulacij niso nova serija testov; fizični prikaz nove postavitve ni potrjen. Laboratorijski ZIP-i ostanejo nespremenjeni.


## Aktualna celovita mobilna prenova

Projektni ZIP: 46 datotek, 50 vnosov, 672099 bajtov, SHA256 `7aaf29b1eb2bee33973de259192523e5afd3a4fc2fdd35e24c442b8bd8c24777`. 17 posodobljenih vnosov je preverjenih po bajtih in CRC32, 33 ostalih vnosov je ohranjenih bajtno identično. Pred objavo: 870 regresijskih, 46 mobilnih preverjanj, štiri uspešne simulirane kampanje, en časovni preizkus; dodatno osem preverjanj Web Audio modula z nadomestnim AudioContext. Dejanski FPS, odzivnost, zvok in prikaz na fizičnem telefonu še niso izmerjeni. Vseh osem laboratorijskih ZIP-ov je nespremenjenih.


## Popravek zagona mobilnega prikaza

46 datotek, 50 vnosov, 668611 bajtov, SHA256 `eaa9bbdec37196d5ca599505aa3614acf6b1873833ff99726c2a32d426fa1e8c`. Osem spremenjenih vnosov preverjenih po bajtih in CRC32, 42 ohranjenih. 5/5 simulacij zagona, 870/870 regresijskih, 46/46 mobilnih preverjanj, 4/4 kampanje WON. Vse v nadomestnem JS okolju; fizični test iPhona še odprt. LAB ZIP-i nespremenjeni.


## Sprotni napotki samo na računalniku

Uporabnik je potrdil, da je z mobilnim prikazom zadovoljen. Dodan je zgolj namizni izris obstoječih kratkih napotkov na dnu arene. 19/19 ciljnih simuliranih preverjanj. Mobilna veja izrisa in vse druge igralne datoteke ostanejo nespremenjene. ZIP: 46 datotek, 50 vnosov, 669427 bajtov, SHA256 `a38cc26856ad024efa7b6f448c96ee994a94c77d8cf1e4e13eb76825db846e3d`; dva posodobljena vnosa preverjena po bajtih in CRC32, 48 nespremenjenih. LAB ZIP-i nespremenjeni.


## Končna administrativna priprava – 16. 12. 2026

Vsi zagovori laboratorijskih vaj in projekta so zaključeni po potrditvi študenta. Dejanska oddaja v Arnes ni potrjena. Igralna koda, testi, zaganjalnik in sredstva ostanejo na stanju pred administrativno revizijo (3ee7727); v tem koraku se spreminja zgolj dokumentacija in njeno pakiranje.

LAB01: dopolnjen odgovor za pripravo na teden 2; prvotna refleksija ostane. LAB02: prvotna odgovora in refleksija ostaneta. LAB03–08: ločeni odgovori in AI-refleksije iz predaje vključeni v repo in pakete, odprti predlagani poskusi ločeni od dejansko dokumentiranega dela. Vseh osem paketov ima povezave na zapise, odgovore in refleksije. LAB08 vsebuje usklajen zgodovinski načrt prehoda na projekt in status zagovorov. Projekt: usklajeni README, GDD, AI-refleksija, skladnost, testi, status zagovora in dodan NAPAKE-IN-PRISPEVEK.md. Uporabnikova potrditev mobilnega prikaza ni meritev FPS. Samostojnih programskih posegov ne pripisujemo brez potrditve; licenca, neodvisni preizkus sošolca in potrdilo Arnes ostajajo nepotrjeni.

| Paket | Datoteke | Bajti | SHA256 |
|---|---:|---:|---|
| RRI-LAB01.zip | 13 | 22961 | `c915ed6b37cecd4d4b5651f2c39072d64f87cee82584161fe8acd84b3f6b6bc7` |
| RRI-LAB02.zip | 17 | 19616 | `9677a06c377cdf277885756f0e3bbd197279753a01c28d78ee8dd9bde27ad75f` |
| RRI-LAB03.zip | 17 | 22235 | `3adf93dd240a1854c6b829a23e3f7af40fe727b23745b44eff648014612f1c3c` |
| RRI-LAB04.zip | 19 | 24941 | `8d7ab2e194faff256358d490fa63c94c85728764ccb81c57ba4c55746373a0f5` |
| RRI-LAB05.zip | 20 | 28958 | `9f86a9647dcc66c8b412d7fec1774090220e03b24070ea8aa763e65b574c53dc` |
| RRI-LAB06.zip | 20 | 32125 | `1b8725cac45f900fdb38cbd7659dbec234bfa6eb5af056fb57447c2efa03b0c8` |
| RRI-LAB07.zip | 20 | 35302 | `2fd7721e24be591b9a8b3a340045db371121cc60f9cf7905cad3258d800bdc9b` |
| RRI-LAB08.zip | 27 | 60976 | `a82c154b6eadcfd3c3e8260721e3175c68ee0ee70d599b7d2144f1d1de6f0f56` |
| RRI-PROJEKT-Evakuacija.zip | 47 | 672002 | `f6acf58f8f8fb135f91dacb54472dfac30a51c9b451ee01f2393dbf147e36a7e` |

Skupaj 200 datotek v devetih arhivih (brez štirih imeniških vnosov projekta). Pred obnovo je bila za vsak paket preverjena prejšnja SHA256. Vseh osem laboratorijskih paketov je ponovno prebranih v izoliranem JS okolju; CRC32 vseh vnosov in bajti nespremenjenih datotek se ujemajo. V projektu so novi oziroma spremenjeni Markdown vnosi preverjeni po bajtih in CRC32, vsi ostali lokalni zapisi (vključno s stisnjenimi podatki) pa so bajtno identični prejšnjemu paketu. Manifest vsebuje izračunane SHA256 obnovljenih arhivov. V tem koraku ne izvajamo nove serije igralnih simulacij; dosedanji tehnični testi ostajajo zgodovinska evidenca iste kode.

Za oddajo v učilnico uporabi devet aktualnih datotek iz ucilnica/, ne starega paketa v predaja/. Preveri dejansko predpisani format in pravice do sredstev. Ne oddajaj ponovno zagovorov na podlagi starejših kontrolnih seznamov.

### Zaključno preverjanje pred objavo

Ponovno prebranih vseh devet arhivov iz pripravljenega Git commita 329628c; SHA256 9/9 PASS, celoten CRC32 204/204 vnosov (200 datotek, štiri mape), vključno s 15 deflate vnosi projekta, varne relativne poti brez podvojitev, vsi zahtevani tedenski zapisi/odgovori/refleksije in projektni razvojni dnevnik prisotni. Primerjava celotnih Git dreves s 3ee7727 potrjuje brez izbrisov, samo dovoljene dokumentacijske spremembe in devet ZIP-ov; nobena igralna, testna, zagonska ali medijska datoteka ni spremenjena. Prvotni refleksiji LAB01/LAB02 in odgovori LAB02 so ohranjeni identično. Ni nove igralne simulacije ali osebnega preizkusa.


## Končna vsebinska revizija GDD – 16. 12. 2026

Na zahtevo študenta so LAB03–08 in projektni GDD izpolnjeni po vseh 14 poglavjih P16. Za LAB03 je datum commita 28. 10. 2026 (df5de41); za LAB04–08 je dokumentiran skupni izvoz 15. 12. 2026 (c7321c2), ne posamezni datum izvedbe. Datum revizije je 16. 12. 2026. Vsak tedenski GDD je samostojen in loči dejanske funkcije od načrta. Projektni GDD vsebuje aktualne sektorje, kamero, HUD, AUTO in Web Audio. Prvotna LAB01–02 sta nespremenjena. V vseh sedmih arhivih je zamenjan samo GDD, število vnosov ostane enako; novi dokumenti preverjeni po bajtih in CRC32, vsi ostali lokalni zapisi identični. Pred obnovo je bila preverjena SHA256 vseh sedmih izhodiščnih arhivov. Nove SHA256:

| Paket | Datoteke | Bajti | SHA256 |
|---|---:|---:|---|
| RRI-LAB03.zip | 17 | 22830 | `b39a020c726a0360c90c6c2024269f8e02e5d493cd12695fa3ec47699eb51464` |
| RRI-LAB04.zip | 19 | 26350 | `bdc0231799eaf1f422632bd85c82e00aab5141d0e1a7d1da64ccd74f2caf38d8` |
| RRI-LAB05.zip | 20 | 30766 | `92e5a10fd629bd7c937498f0d16deaee114ccf73642a12eb1367c186514bdf73` |
| RRI-LAB06.zip | 20 | 34306 | `4afd7d36c95472b74ca7f9a0d1ef1996e94abe90351190dd677da2113f3929ad` |
| RRI-LAB07.zip | 20 | 37948 | `4877a52a841205bdf96ebf7a88a728c047f1bb093bec848a865242a80ee4828b` |
| RRI-LAB08.zip | 27 | 65123 | `7228449daad8c6645ed2a1ca10cf8b2c35104980ad48b62e9f5bb3efeb0d5a0d` |
| RRI-PROJEKT-Evakuacija.zip | 47 | 674441 | `642f9adb1461384be614b029a11c044313e721adafc607fbf94c34cdf6cc505a` |

Ne gre za novo igralno testiranje ali osebne preizkuse. Devet ZIP-ov je pripravljenih, oddaja Arnes ni potrjena.

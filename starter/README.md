# Last One Alive · LAB08

Nik Kralj · RRI · skupna osnova

Preživi čim več valov. Začneš s 30 HP in petimi zombiji. Običajni zombi prinese 10, hitri 15 in močni 30 točk, naslednji val doda dva nasprotnika. Hiter rumeni zombi se pojavi od drugega vala, počasnejši vijolični od šestega. Če se sovražnik ustavi za zidom, se premakni v prehod.

## Zagon v PowerShellu

    python -m http.server 8080 --bind 127.0.0.1

Ukaz izvedi v korenu repozitorija ali razpakirani mapi LAB08, kjer so starter/, docs/ in tests/. Odpri [igro](http://127.0.0.1:8080/starter/). Pri razpakirani kopiji začni v mapi, kjer so starter, docs in tests. Če uporabljaš zaganjalnik Python, deluje tudi ukaz py namesto python. Strežnik ustaviš s Ctrl+C. Dvoklik HTML lahko blokira module.

| Vhod | Dejanje |
|---|---|
| Enter | Začni |
| WASD ali puščice | Gibanje z 320 px/s |
| Shift + smer | Neomejen sprint s 640 px/s |
| Levi klik ali držanje | Strel proti kazalcu, premor 0,2 s |
| Stik s paketom s križcem | +5 HP do 30, poln paket ostane na tleh pri polnem HP |
| P | Premor ali nadaljevanje, tudi po izgubi fokusa |
| R | Po porazu začni znova |

## Koda in preizkus

Uporabljam delta time v sekundah, max dt = 0,05 s. Aktivna zanka je v js/game.js. Stari game.js v tej mapi je ohranjen zapis prvega tedna. [GDD](../docs/moj-GDD.md) opisuje vseh devet modulov. [Hitri preizkus](http://127.0.0.1:8080/tests/check.html) izpiše LAB01–08 PASS in DONE ali prvo napako. [Triminutni preizkus](http://127.0.0.1:8080/tests/live.html) pusti v ospredju. Oba tečeta ločeno od tvoje igre.

Sledenje ne išče poti. Zombiji se lahko ustavijo ob zidu ali prekrijejo. Pri zelo velikem valu se izhodišča ponavljajo. Ni shranjevanja, zvoka ali upravljanja na dotik.

Izhodišče so predmetna gradiva in Nikova različica tretjega tedna. AI je povezal obstoječe module, dopolnil logiko in pripravil teste ter dokumentacijo. Osebne spremembe in razlage so označene v oddaje/teden_*/lab0*.md. Grafiko riše Canvas brez uvoženih datotek.

[Preizkus zavihka](http://127.0.0.1:8080/tests/visibility.html) zahteva, da za približno 10 s preklopiš na drug zavihek in se vrneš. Rezultat mora pokazati PAUSED in nespremenjen x. Hitri test uporablja nadzorovane časovne korake in vključuje tudi samodejno igro do sedmega vala. Triminutni test uporablja dejanski requestAnimationFrame.

# Last One Alive · priprava na štiri zagovore

**Status (16. 12. 2026): vsi zagovori zaključeni po potrditvi študenta.** Spodaj je ohranjeno učno gradivo, ne zapis dejanskega poteka ali ocene.

Najprej odgovori brez lista. Nato odpri povezavo in pokaži del kode. Številke vrstic veljajo za paket LAB08.

## 1 · LAB01 in LAB02 — GDD, gibanje in Git

| Vprašanje | Razlaga kode | Pokaži |
|---|---|---|
| Čemu služi GDD? | Poveže igralčev vhod s pravilom in vidno posledico. Primer je Shift, množilnik 2 in hitrejši premik. | [updatePlayer](starter/js/player.js#L5) |
| Kakšna je razlika med pravilom in odzivom? | Odvzem HP spremeni podatek. Bela barva igralca kaže posledico. | [drawPlayer](starter/js/render.js#L43) |
| Zakaj hranimo stanje tipk? | Dogodek nastavi vrednost, vsaka slika jo prebere. Gibanje ni vezano na ponavljanje tipkovnice. | [keydown](starter/js/input.js#L4) |
| Kaj naredita W in S skupaj? | Ena odšteje 1 od dy, druga prišteje 1. Rezultat je 0. | [updatePlayer](starter/js/player.js#L5) |
| Zakaj D in desna puščica ne podvojita hitrosti? | Pogoj z logičnim ALI se izvede samo enkrat. | [updatePlayer](starter/js/player.js#L5) |
| Kako hitra bi bila nepopravljena diagonala? | 320 × √2 je približno 453 px/s. Deljenje z Math.hypot vrne dolžino 1. | [updatePlayer](starter/js/player.js#L5) |
| Kaj pomeni izraz keys.shift ? SPRINT_MULTIPLIER : 1? | Izbere 2 ali 1. Smer ostane ista. | [updatePlayer](starter/js/player.js#L5) |
| Zakaj je skrajni x enak 928? | Koordinata označuje levi rob. Od 960 odštejemo širino 32. | [clampToCanvas](starter/js/collision.js#L24) |
| Zakaj počistimo vhod pri blur? | Brskalnik ob preklopu lahko zgreši keyup. Brez čiščenja bi se lik premikal sam. | [clearInput](starter/js/input.js#L21) |
| Kako preveriš spremembo hitrosti pred commitom? | git status pokaže datoteke, git diff vrstice, po git add uporabim git diff --staged. Commit shrani lokalni posnetek. | [PLAYER_SPEED](starter/js/config.js#L2) |

**Sprememba v živo** — V config.js začasno nastavi hitrost 250. Sprint mora dati 500 px/s.

**Pogosta napaka** — Ne zamenjaj px/s s premikom na sliko. Commit sam še ne objavi sprememb.

## 2 · LAB03 in LAB04 — čas, stanja in trki

| Vprašanje | Razlaga kode | Pokaži |
|---|---|---|
| Kaj naredi requestAnimationFrame(loop)? | Brskalniku naroči en naslednji klic pred prikazom slike. Funkcijo podamo brez oklepajev. | [loop](starter/js/game.js#L46) |
| Zakaj primerjamo lastTime z null? | Tudi 0 je veljaven časovni žig. Ob prvem klicu nastavimo enaka časa, zato je dt nič. | [loop](starter/js/game.js#L46) |
| Kaj pomeni deljenje s 1000? | Razliko v ms pretvori v sekunde. 16 ms postane 0,016 s. | [loop](starter/js/game.js#L46) |
| Kaj naredi Math.min pri prekinitvi 10 sekund? | Za simulacijo dovoli največ 0,05 s, pri sprintu največ 32 px. | [loop](starter/js/game.js#L46) |
| Kaj ustavi svet? | Pogoj za vrnitev pred posodobitvami, kadar stanje ni PLAYING. | [update](starter/js/game.js#L29) |
| Zakaj prebarvamo platno? | S tem odstranimo prejšnje položaje. draw prebere svet in ga izriše tudi v premoru. | [draw](starter/js/render.js#L4) |
| Kaj pomeni AABB? | Pravokotnik je poravnan z osema. Intervali morajo imeti skupno dolžino po obeh oseh. | [aabbOverlap](starter/js/collision.js#L8) |
| Je sam dotik robov trk? | Ne. Pri enakih robovih stroga neenačba ne velja. | [aabbOverlap](starter/js/collision.js#L8) |
| Kaj vrne zaznava? | Že prva ovira s prekrivanjem vrne true. Položaja pri tem ne spreminja. | [hitsWall](starter/js/collision.js#L17) |
| Kako nastane drsenje? | Po X lik poravnamo ob steno. Y nato obdelamo neodvisno, zato vzdolžni premik ostane. | [moveWithWalls](starter/js/collision.js#L30) |

**Sprememba v živo** — Premakni levo steno z 220 na 240. Pokaži, da se igralec ustavi pri 208.

**Pogosta napaka** — Omejitev dt ne zagotavlja 20 FPS. Zaznava trka sama ne popravi položaja.

## 3 · LAB05 in LAB06 — projektili in HP

| Vprašanje | Razlaga kode | Pokaži |
|---|---|---|
| Zakaj odštejemo rect.left? | clientX se meri od roba vidnega okna. Po odštevanju dobimo razdaljo od levega roba platna. | [mouseOnCanvas](starter/js/input.js#L47) |
| Kako pretvorimo 100 px pri širini 480? | Pomnožimo s 960/480, torej cilj leži pri 200 v igri. | [mouseOnCanvas](starter/js/input.js#L47) |
| Kje nastane projektil? | Prištejemo polovico mer igralca in odštejemo polovico mer projektila za njegov zgornji levi kot. | [shoot](starter/js/bullets.js#L8) |
| Zakaj preverimo len pod 1? | Če smer ni določena, preskočimo strel in deljenje z nič. | [shoot](starter/js/bullets.js#L8) |
| Kaj pomenita vx in vy? | To sta komponenti enotske smeri. Šele množenje s 480 in dt da premik. | [updateBullets](starter/js/bullets.js#L31) |
| Kako omejimo streljanje? | Po strelu nastavimo 0,2 s. Vsaka slika odšteje dt, do izteka shoot zavrne nov strel. | [update](starter/js/game.js#L29) |
| Zakaj brišemo od konca? | splice pomakne elemente za izbrisanim. Te smo že obravnavali. | [updateBullets](starter/js/bullets.js#L31) |
| Zakaj stik ne pobere vsega zdravja takoj? | Po prvi škodi hurtTimer za 1 s zavrne nove poškodbe tudi od drugih sovražnikov. | [hurtPlayer](starter/js/player.js#L39) |
| Kaj se zgodi pri 28 in pri 30 HP? | Pri 28 min omeji rezultat na 30 in paket izgine. Pri 30 pogoj za pobiranje ne velja. | [collectPack](starter/js/player.js#L59) |
| Kako R prepreči prenos podatkov? | Počisti vhod in seznam strelov, postavi igralca, obnovi HP, ustvari prvi val, ponastavi rezultat in čas. | [resetGame](starter/js/game.js#L16) |

**Sprememba v živo** — Spremeni HEAL_AMOUNT na 3. Pri 26 pričakuj 29, pri 29 pričakuj 30.

**Pogosta napaka** — Središče ni levi rob. Premor med streli in zaščita pred škodo sta različna časovnika.

## 4 · LAB07 in LAB08 — rezultat, valovi, HUD in seek

| Vprašanje | Razlaga kode | Pokaži |
|---|---|---|
| Kdaj se rezultat poveča? | Samo pri prehodu HP zombija na nič. Takoj ga odstranimo in naslednji strel ga ne more ponovno šteti. | [updateBullets](starter/js/bullets.js#L31) |
| Kdaj pride naslednji val? | Ko po obdelavi ostane enemies.length enak nič, pokličemo spawnWave s številko plus ena. | [update](starter/js/game.js#L29) |
| Koliko zombijev je v šestem valu? | 5 + 2 × 5 = 15. Posebni tipi so del teh petnajstih. | [spawnWave](starter/js/enemies.js#L28) |
| Kako je izbrano varno mesto? | Največji okvir mora biti zunaj zidu in njegovo središče več kot 150 px od središča igralca. | [edgeSpots](starter/js/enemies.js#L7) |
| Kaj pomeni i % 4 === 1? | Ostanek pri deljenju je 1 na indeksih 1, 5, 9 in tako naprej. Od drugega vala tam nastane hitri. | [spawnWave](starter/js/enemies.js#L28) |
| Zakaj ima močni šest HP? | Osnovni ima 2, novi tip ima BASE_HP × 3. Pojavi se od šestega vala. | [KINDS](starter/js/config.js#L28) |
| Zakaj odštejemo središči? | Liki imajo različne mere. Razlika središč usmeri sovražnika proti sredini igralca. | [updateEnemy](starter/js/enemies.js#L44) |
| Zakaj Math.min pri koraku? | Zadnji korak ne sme preseči preostale razdalje. S tem preprečimo nihanje okoli cilja. | [updateEnemy](starter/js/enemies.js#L44) |
| Kakšna je širina pri 15 HP? | 160 × 15 / 30 = 80 px. HUD podatke samo bere. | [drawHud](starter/js/render.js#L60) |
| Zakaj zombi kdaj stoji? | Pozna smer do cilja, zid pa to smer zapre. Ni načrta poti okoli ovire. | [updateEnemy](starter/js/enemies.js#L44) |

**Sprememba v živo** — Spremeni FAST_WAVE na 4 in preveri drugi, tretji ter četrti val. Nato spremembo vrni.

**Pogosta napaka** — Ne prištevaj točk pri vsakem zadetku. Seek ne pomeni iskanja poti.

# Last One Alive · Evakuacija — končni pregled skladnosti

Datum: 16. 12. 2026. Predmet RRI/P16. Veja: oddaje-rri-2026.
Pregledana igralna koda: [618f134](https://github.com/kralcisan/RRI/commit/618f134df0b1f9e254991b508d7f9d5eef3a6224). To je zgodovinski pregled prvotne kode; aktualni status po mobilni prenovi, sprejemu prikaza in zaključku zagovorov je na koncu. Administrativna revizija ne spreminja igralne kode.

## 1. Izvirna merila

Izvirni repozitorij [rpritr/RRI pri 76c0971](https://github.com/rpritr/RRI/tree/76c09719a856bc741ef0cddfcb5aaf1b3561ced0) je vir zahtev: [BRIEF](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/projekt/BRIEF.md), [MEJNIKI](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/projekt/MEJNIKI.md), [OCENJEVANJE](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/projekt/OCENJEVANJE.md), [projekt README](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/projekt/README.md), [GDD predloga](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/docs/GDD-predloga.md) in [DIDAKTIKA-AI](https://github.com/rpritr/RRI/blob/76c09719a856bc741ef0cddfcb5aaf1b3561ced0/DIDAKTIKA-AI.md). Vseh šest datotek ima identičen Git blob v študentskem repozitoriju.

Spodnjih 21 točk je združen kontrolni seznam iz teh dokumentov, ne uradna točkovna lestvica. IZPOLNJENO pomeni preverljivo tehnično oziroma dokumentacijsko zahtevo v navedenem obsegu; DELNO pomeni, da del zahteve ni dokazljiv; ODPRTO pomeni, da dejanje še ni potrjeno. Ne enačimo tehničnih dokazov z osebnim obvladovanjem kode.

## 2. Matrika zahtev

| # | Zahteva in vir | Dokaz | Stanje |
|---:|---|---|---|
| 1 | Pot A ali B, lastna mehanika (BRIEF; M1) | [README](README.md), [GDD §12](GDD.md), [mission.js](js/mission.js), [upgrades.js](js/upgrades.js); LAB08 je osnova, ne le polish | IZPOLNJENO |
| 2 | Canvas 2D + vanilla JS brez pogona (BRIEF; M2) | [index.html](index.html), [world.js](js/world.js), lokalni ES moduli, brez zunanjih skriptnih virov | IZPOLNJENO |
| 3 | Loop update/draw in dt (BRIEF) | [game.js](js/game.js): requestAnimationFrame, dt v sekundah, meja 0,05 s | IZPOLNJENO |
| 4 | Vhod tipkovnice/miške (BRIEF) | [input.js](js/input.js), [player.js](js/player.js), testi premora, gibanja in izbire | IZPOLNJENO |
| 5 | Trki in njihova razrešitev (BRIEF) | [collision.js](js/collision.js), [bullets.js](js/bullets.js), AABB in sweepAabb; regresije | IZPOLNJENO |
| 6 | Igralec in druge entitete (BRIEF) | [world.js](js/world.js), [enemies.js](js/enemies.js), baterije, projektili, paketi, Varuh | IZPOLNJENO |
| 7 | Jasna stanja (BRIEF) | game.js, input.js, [render.js](js/render.js), MENU/PLAYING/PAUSED/TRANSITION/UPGRADE/WON/GAME_OVER | IZPOLNJENO |
| 8 | Začetek, igranje, konec in restart (BRIEF; M2) | [tests/check.js](tests/check.js), [tests/campaign.js](tests/campaign.js); 87 pravil, 44/48 kampanj v simulaciji | IZPOLNJENO |
| 9 | HUD in feedback (BRIEF; M3) | HTML HUD, render.js, [effects.js](js/effects.js); cilj, HP, čas, rezultat, opozorila | IZPOLNJENO |
| 10 | Ločeni asseti, vsaj sprite ali zvok (BRIEF; M3) | assets/cell.svg, 8 WAV, 5 OGG, pikselna grafika; datoteke v ZIP-u | IZPOLNJENO |
| 11 | Vir in potrjena licenca (BRIEF; M3; GDD §10) | [VIRI.md](assets/VIRI.md), README in GDD navajajo izvor in predlog CC0; dokončno dovoljenje še ni potrjeno | DELNO |
| 12 | README z zagonom, kontrolami, avtorstvom in omejitvami (BRIEF; M4) | [README.md](README.md), [zagon.py](zagon.py), [ZAZENI.bat](ZAZENI.bat); licenca in osebno delo ocenjena ločeno | IZPOLNJENO |
| 13 | GDD usklajen z igro, pitch, 4–6 mehanik, win/lose, entitete, sredstva (BRIEF; M1/M4) | [GDD.md](GDD.md), vseh 14 poglavij, šest jedrnih mehanik in aktualne vrednosti; osebne reference niso izmišljene | IZPOLNJENO |
| 14 | Omejen obseg in plan B (M1; GDD §13) | GDD §13: minimalni rez, seznam izključenih funkcij, prioriteta igrive zanke | IZPOLNJENO |
| 15 | Vertical slice in neodvisen 1–2-minutni poskus sošolca (M2) | Prvi sektor in testi obstajajo; ni potrjenega samostojnega poskusa sošolca niti novega realnega brskalniškega testa | DELNO |
| 16 | Polish brez razbijanja jedra (M3) | Grafika, zvok, HUD, opozorila, regeneracijski in trkovni testi; brez novih velikih mehanik po stabilizaciji | IZPOLNJENO |
| 17 | Urejen repo, .gitignore, smiselni commiti (M4; OCENJEVANJE) | .gitignore v korenu, zgodovina c7321c2 → 3a7ab1c → 9f6b3bb → 9343811 → 618f134, ločen projektni ZIP; lokalni git status ni preverjen | IZPOLNJENO |
| 18 | Transparentna AI pomoč in dnevnik (BRIEF; DIDAKTIKA-AI) | [AI-REFLEKSIJA.md](AI-REFLEKSIJA.md), GDD §14, zgodovina sprememb; ne pripisujemo AI kode osebnemu delu | IZPOLNJENO |
| 19 | Osebni generate/run/understand/change/test/explain za večje AI sklope in refleksija (BRIEF; DIDAKTIKA-AI; OCENJEVANJE) | Predloga in navodila obstajajo, osebni prispevek in razlaga nista potrjena | DELNO |
| 20 | Demo 5–8 min, živa razlaga loop/input/trki/entitete (BRIEF; M4) | [ZAGOVOR.md](ZAGOVOR.md): 6-minutni načrt in vprašanja; dejanska predstavitev ni izvedena | DELNO |
| 21 | Oddaja in roki po dejanskih navodilih učilnice (BRIEF; M4) | Projektni ZIP in repo pripravljena; dostop do Arnes učilnice, rok in potrdilo oddaje niso preverjeni | ODPRTO |

**Skupaj: 16 izpolnjenih, 4 delno izpolnjene, 1 odprta zahteva.** To ni ocena v odstotkih in ne pomeni, da je študent opravil predmet. Merila OCENJEVANJE so okvir, ne numerične uteži.

## 3. Štirje mejniki in izhodi

| Mejnik | Dokazi | Kaj ostaja |
|---|---|---|
| 1. Načrt | Pot A, pitch, šest mehanik, win/lose, ciljna dolžina, plan B, GDD | Ni potrdila predhodne oddaje osnutka ali razlage učitelju; dejanska dolžina človeške seje ni izmerjena |
| 2. Vertical slice | Prvi sektor, start, cilj, poraz, restart; loop/input/trki/entitete | Sošolec naj zaigra 1–2 minuti samo z README; zabeleži dejanski izid |
| 3. Polish | Ločeni asseti, izvor, HUD, flash, delci, zvok; stabilizacija in uravnoteženje | Potrditev licence in aktualni vizualni/zvočni preizkus |
| 4. Demo in dokumentacija | README, GDD, predloga refleksije, načrt zagovora, commiti, ZIP | Osebne spremembe, razlaga, zagovor in potrditev oddaje |

Datumi mejnikov se uskladijo z učiteljem/Arnesom. Retrospektivna dokumentacija ni dokaz, da so bili mejniki oddani v predpisanih rokih.

## 4. GDD in merila ocenjevanja

GDD vsebuje: (1) podatke in datum, (2) pitch, (3) temo in preverljivo izhodišče, (4) šest mehanik, (5) igralca, (6) vedenje/HP/hitrost/nagrado nasprotnikov, (7) napredovanje in win/lose, (8) stanja in izris, (9) HUD in omejitve dostopnosti, (10) assete in status dovoljenja, (11) tehnični okvir, (12) projektno pot in merilo končano, (13) tveganja/minimalni rez, (14) dnevnik. Dodatne osebne referenčne igre in dejanska dolžina igranja naj se dopišejo le, če jih študent potrdi.

Igrivost in tehnika imata konkretne dokaze v kodi in simulacijah. Zasnova in dokumentacija sta usklajeni; sredstva so vključena, a pravice ostanejo odprte. Pri AI uporabi in zagovoru ni mogoče podeliti pozitivne osebne ocene na podlagi AI testov. Predmetna gradiva izrecno opozarjajo na nevarnost oddaje generirane igre brez osebne predelave in razlage.

## 5. Tehnični dokazi in omejitve

- Izhodiščni paket: razširjenih 42/42 datotek, ujemanje Git blob SHA-1 in CRC32; brez manjkajočih datotek, pokvarjenih relativnih JS uvozov ali zunanjih HTML skriptnih virov.
- Prejšnja faza iste igralne kode: 10 × 87 PASS, 44/48 WON pri štirih avtomatskih strategijah, 20.000/20.000 enakih rezultatov primerjave trkov. Glej [TESTI.md](TESTI.md).
- To niso novi testi v Chromiumu, meritve FPS, dokaz delujočih zvočnikov ali rezultati človeškega igranja. Lokalni GitHub prenos ni uspel zaradi DNS, zato realni brskalniški preizkus ostaja odprt. Starejši Qt rezultati veljajo za starejšo kodo.
- Igralna koda v tem koraku ni spremenjena; ni nove različice, veje ali dodatnih mehanik.

## 6. Aktualno stanje za oddajo (16. 12. 2026)

- Študent je potrdil zaključene zagovore vseh laboratorijskih vaj in projekta. Prvotni status točke 20 je zgodovinski; natančen potek, trajanje in uradna ocena niso zabeleženi.
- Tehnična koda ostaja na stanju pred administrativno revizijo (3ee7727). Dodana sta mobilni način in namizni napotki. Uporabnik je dejansko preizkusil mobilno različico, prijavil napake in naknadno potrdil, da mu je prikaz všeč.
- Točka 19: refleksija je usklajena z dokumentiranimi predlogi in praktičnimi odzivi. Samostojni posegi v posamezne večje AI sklope in osebni commiti niso posebej potrjeni.
- Točka 15: neodvisni 1–2-minutni preizkus sošolca ni potrjen; študentov mobilni preizkus ga ne nadomešča.
- Točka 11: vir sredstev je dokumentiran; dovoljenja oziroma predlagana CC0 licenca niso potrjeni.
- Točka 21: oddajni paketi so pripravljeni; dejanska oddaja, rok in potrdilo Arnes niso preverjeni.

Prvotna matrika 16/4/1 ni nova ocena aktualnega projekta. Podatki o testih so v TESTI.md, razvojni prispevek v AI-REFLEKSIJA.md in NAPAKE-IN-PRISPEVEK.md. Pred nalaganjem preveri dejanska navodila učilnice in pravice do sredstev. Ne pripisujemo nepotrjenih izidov ali samostojnega dela.

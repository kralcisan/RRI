# Game Design Document – Last One Alive · LAB05

**Teden 5: Miška in projektili**  
Rekonstrukcija tedenskega stanja po dejanski oddajni kodi. Zadnja vsebinska revizija: 16. 12. 2026. Predloga P16 (14 poglavij).

## 1. Osnovni podatki

| Polje | Vsebina |
|---|---|
| Naslov igre | Last One Alive |
| Avtor / ekipa | Nik Kralj; pomoč AI je dokumentirana v tedenski refleksiji |
| Žanr | Top-down Zombie Survival |
| Platforma | Namizni brskalnik, HTML5 Canvas 960 × 540 in JavaScript |
| Ciljna dolžina seje | 1–2 minuti za preverjanje prototipa; cilj končne igre 3–10 min |
| Datum razvojne evidence | 15. 12. 2026 (skupni izvoz c7321c2; ločen datum izvedbe ni potrjen) |
| Datum / verzija GDD | 16. 12. 2026 / 1.5 – tedenska revizija |
| Repozitorij | https://github.com/kralcisan/RRI |

## 2. Elevator pitch

Preživeli se premika med ovirami in strelja proti kazalcu miške. Viden projektil se ustavi ob zidu ali zapusti areno; mirujoča tarča še ne izgublja HP. Dolgoročni cilj je preživetje valov zombijev; trenutno je to razvojni načrt, ne že izvedena mehanika.

## 3. Fantazija / tema

Temna, zaprta arena po izbruhu okužbe. Zeleni preživeli in kontrastne entitete omogočajo hitro razločevanje položajev. Sive notranje stene ustvarjajo prehode in omejijo gibanje. Referenčni okvir sta učni Top-down Zombie Survival in Dungeon Escape iz gradiv predmeta (druga kot soroden primer 2D arene, ne navedba osebnega igranja). Dodatne osebne reference za ta teden niso dokumentirane. Canvas ustreza pogledu od zgoraj, preprostim pravokotnim entitetam in učenju osnov brez pogona.

## 4. Jedrne mehanike

**Izvedeno v LAB05:**

| # | Mehanika | Vhod / sprožilec | Pravilo | Feedback |
|---|---|---|---|---|
| 1 | Gibanje | WASD / puščice | Normalizirana smer, 320 px/s, robovi | Premik brez diagonalnega pospeška |
| 2 | Sprint | Shift + smer | ×2, 640 px/s brez časovne omejitve | Hitrejši premik |
| 3 | Začetek / premor | Enter / P / izguba fokusa | Posodabljanje samo v PLAYING | Meni ali zamrznjen svet z napisom |
| 4 | Trki | Gibanje proti zidu | AABB, razreševanje X in Y ločeno | Ustavitev pravokotno na zid, drsenje vzdolž |
| 5 | Strel | Levi klik / držanje | 480 px/s, 8 × 8, premor 0,2 s; odstranitev ob zidu/robu | Rumen projektil |

**Novost tega tedna:** Pretvorba koordinat miške iz okna v Canvas, normaliziran vektor strela, projektili s časovnikom in odstranjevanje iz seznama.

**Načrtovano, ne še izvedeno:** HP, zdravljenje, poraz; valovi, odstranjevanje tarč in rezultat; seek in različni tipi; projektna kampanja. 

## 5. Igralec

- 32 × 32 px; začetni položaj (464,254); zelen lik z očmi.
- Osnovna hitrost 320 px/s, sprint 640 px/s. Diagonalna smer je normalizirana. Sprint nima časovne omejitve.
- Zdravje in škoda še nista implementirana (LAB06).
- Orožje: 8 × 8 px, 480 px/s, cooldown 0,2 s; smer iz središča proti kazalcu. Pri razdalji pod 1 px ni strela. Dummy še ne izgublja HP.
- Meje položaja so x 0–928, y 0–508. Notranje stene dodatno omejijo gibanje.

## 6. Sovražniki / ovire

| Tip | Položaj / velikost | Vedenje | HP | Hitrost | Točke |
|---|---|---|---|---|---|
| Dummy | (70,70), 28 × 28 | Miruje | Ni implementiran | 0 | Ni |

Štiri stene (x,y,w,h): (220,120,60,150), (680,306,60,150), (390,400,150,36), (420,104,150,36). AABB zahteva dejansko prekrivanje, sam dotik robov ne šteje. Pri levi strani prve stene se igralec ustavi pri x=188.



## 7. Napredek in težavnost

V tej vaji ni točkovanja, valov, zmage ali poraza. Merilo uspeha prototipa je usmerjen strel in pravilno odstranjevanje projektilov. Končni survival cilj ostaja načrt.

## 8. Stanja igre

MENU – naslov in Enter; PLAYING – posodabljanje in risanje; PAUSED – zamrznjena simulacija, napis Premor in P za nadaljevanje. Izguba fokusa počisti vhod in sproži premor.
GAME_OVER še ni dosegljivo stanje; dodano bo z zdravjem v LAB06.
Med premorom se draw še izvaja, update pa ne premika entitet.

## 9. UI / HUD

Temno platno, kontrasten lik, svetli napisi in navodila za Enter/P. Sive ovire in rožnati nasprotniki. Rumeni projektili in oznaka miške. Kontrast in besedilo pomagata pri orientaciji; popolna dostopnost brez vida in upravljanje na dotik v tej laboratorijski različici nista izvedena.

## 10. Asseti

| Asset | Opis | Vir / licenca | Status |
|---|---|---|---|
| Igralec in ozadje | Canvas pravokotniki in oči | Učna osnova, prilagojena v RRI; brez zunanje slikovne datoteke | Izvedeno |
| Ovire / sovražniki | Canvas pravokotniki | Učna osnova in AI pomoč; ločena licenca ni potrjena | Izvedeno |
| Projektili | Rumen pravokotnik | Canvas, brez zunanjega asseta | Izvedeno |
| Paket zdravja | Zeleni kvadrat z belim križem | Canvas, brez zunanjega asseta | Načrt |
| Sprite in zvok | Poznejša projektna izboljšava | Vir in dovoljenje ob izdelavi; v tej vaji ni zunanjih zvokov | Ni izvedeno |

## 11. Tehnični okvir

- Vstop: starter/index.html, starter/style.css; zagon iz razpakiranega korena z `python -m http.server 8080`, nato `http://127.0.0.1:8080/starter/`.
- Moduli v starter/js: bullets.js, collision.js, config.js, enemies.js, game.js, input.js, player.js, render.js, world.js. config vsebuje konstante, world stanje, input listenerje, player premik, render izris, game zanko. collision loči zaznavo in resolve, enemies vsebuje nasprotnike. bullets vodi projektil in cooldown.
- requestAnimationFrame → dt v sekundah → update(dt) → draw() → naslednja sličica. Prvi dt je 0, zgornja meja 0,05 s. Ni Phaser/Three.js ali zunanjega pogona.
- Dokazi: tests/check.js, tests/check.html ter oddaje/teden_5/lab05.md, odgovori.md in AI_refleksija.md. Predhodni tehnični testi: tri ponovitve po 5 kumulativnih skupin PASS v izoliranem JS okolju. To ni nov osebni preizkus; zagovor je po potrditvi študenta zaključen.
- Znana omejitev: Diskretni trki projektilov pri ekstremnih korakih niso zvezni; po izhodu kazalca ostane zadnji cilj do spusta.

## 12. Lastna igra (projektna faza)

Naslednji korak: uvesti HP in hurtTimer, da stik ne odvzame zdravja vsak frejm. Dummy še ne izgublja HP.

Projektna odločitev v tem tedenskem posnetku še ni zaključena; cilj je najprej zanesljiva učna osnova. Načrtovani minimalni rez projekta vsebuje cilj, poraz, ponovitev in navodila; uporaba lastnih oziroma dovoljenih sredstev.

## 13. Tveganja in plan B

Diskretni trki projektilov pri ekstremnih korakih niso zvezni; po izhodu kazalca ostane zadnji cilj do spusta. MVP: viden strel, cooldown in odstranitev ob zidu. Dodatni efekti, glasba in sprite niso pogoj za zaključek te tedenske vaje. Osebni dodatni posegi niso posebej potrjeni; ne navajam izmišljenih rezultatov.

## 14. Dnevnik sprememb GDD

| Datum / dokaz | Sprememba |
|---|---|
| 26. 10. 2026 (prvotni GDD) | LAB01: začetna zamisel preživetja, osnovno gibanje, zelen lik in 320 px/s. |
| 27. 10. 2026 (63a011d) | LAB02: šest modulov, puščice, sprint ×2. |
| 28. 10. 2026 (df5de41) | LAB03: Ločitev update(dt) in draw(), dt v sekundah, omejitev 0,05 s, MENU/PLAYING/PAUSED, Enter/P in premor ob izgubi fokusa. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB04: Štiri pravokotne ovire, zaznava AABB, razreševanje premika po X in nato Y, mirujoči dummy. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB05: Pretvorba koordinat miške iz okna v Canvas, normaliziran vektor strela, projektili s časovnikom in odstranjevanje iz seznama. |
| 16. 12. 2026 | Končna revizija oddaje: dummy v enemies.js. Vseh 14 poglavij usklajenih z dejansko tedensko kodo, brez novih igralnih sprememb. |

**AI in avtorstvo:** pomoč pri izvedbi, testiranju in dokumentaciji je razkrita v AI_refleksija.md. Zaključeni zagovori so potrjeni s strani študenta. Datum revizije ne pomeni, da so bili vsi tedni izvedeni na ta dan; individualni datumi in dodatni osebni poskusi se ne izmišljajo.

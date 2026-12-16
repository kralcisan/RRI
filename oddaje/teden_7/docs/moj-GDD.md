# Game Design Document – Last One Alive · LAB07

**Teden 7: Valovi in točke**  
Rekonstrukcija tedenskega stanja po dejanski oddajni kodi. Zadnja vsebinska revizija: 16. 12. 2026. Predloga P16 (14 poglavij).

## 1. Osnovni podatki

| Polje | Vsebina |
|---|---|
| Naslov igre | Last One Alive |
| Avtor / ekipa | Nik Kralj; pomoč AI je dokumentirana v tedenski refleksiji |
| Žanr | Top-down Zombie Survival |
| Platforma | Namizni brskalnik, HTML5 Canvas 960 × 540 in JavaScript |
| Ciljna dolžina seje | 3–10 minut kot oblikovalski cilj; dejansko trajanje ni izmerjeno |
| Datum razvojne evidence | 15. 12. 2026 (skupni izvoz c7321c2; ločen datum izvedbe ni potrjen) |
| Datum / verzija GDD | 16. 12. 2026 / 1.7 – tedenska revizija |
| Repozitorij | https://github.com/kralcisan/RRI |

## 2. Elevator pitch

Preživeli uničuje mirujoče zombije in nabira točke. Ko odstrani celotno skupino, pride večji val; cilj je čim višji rezultat pred izgubo zdravja. 

## 3. Fantazija / tema

Temna, zaprta arena po izbruhu okužbe. Zeleni preživeli in kontrastne entitete omogočajo hitro razločevanje položajev. Sive notranje stene ustvarjajo prehode in omejijo gibanje. Referenčni okvir sta učni Top-down Zombie Survival in Dungeon Escape iz gradiv predmeta (druga kot soroden primer 2D arene, ne navedba osebnega igranja). Dodatne osebne reference za ta teden niso dokumentirane. Canvas ustreza pogledu od zgoraj, preprostim pravokotnim entitetam in učenju osnov brez pogona.

## 4. Jedrne mehanike

**Izvedeno v LAB07:**

| # | Mehanika | Vhod / sprožilec | Pravilo | Feedback |
|---|---|---|---|---|
| 1 | Gibanje | WASD / puščice | Normalizirana smer, 320 px/s, robovi | Premik brez diagonalnega pospeška |
| 2 | Sprint | Shift + smer | ×2, 640 px/s brez časovne omejitve | Hitrejši premik |
| 3 | Začetek / premor | Enter / P / izguba fokusa | Posodabljanje samo v PLAYING | Meni ali zamrznjen svet z napisom |
| 4 | Trki | Gibanje proti zidu | AABB, razreševanje X in Y ločeno | Ustavitev pravokotno na zid, drsenje vzdolž |
| 5 | Strel | Levi klik / držanje | 480 px/s, 8 × 8, premor 0,2 s, zadetek odvzame 1 HP | Rumen projektil, blisk zadetka |
| 6 | Škoda | Stik | −5 HP, 1 s zaščite | Utrip in manj HP |
| 7 | Zdravljenje | Dotik paketa | Do +5 HP, ne nad 30; pri polnem HP ostane | Križec izgine ob pobiranju |
| 8 | Restart | R po porazu | Ponastavitev igralca, paketa, vhoda in sovražnikov, točk in vala | Začetni položaj in polno zdravje |
| 9 | Val in score | Zadnji HP zombija / prazen seznam | +10 točk; 5+2(n−1) v novem valu | Rezultat in številka vala |

**Novost tega tedna:** Valovi mirujočih zombijev, po dva dodatna sovražnika na val, streljanje zmanjša HP tarče, +10 točk ob smrti, HUD in ponastavitev vala.

**Načrtovano, ne še izvedeno:** seek in različni tipi; projektna kampanja. 

## 5. Igralec

- 32 × 32 px; začetni položaj (464,254); zelen lik z očmi.
- Osnovna hitrost 320 px/s, sprint 640 px/s. Diagonalna smer je normalizirana. Sprint nima časovne omejitve.
- Začetno in največje zdravje 30 HP; stik odvzame 5 HP, hurtTimer 1 s. Paket 20 × 20 doda največ 5 HP.
- Orožje: 8 × 8 px, 480 px/s, cooldown 0,2 s; smer iz središča proti kazalcu. Pri razdalji pod 1 px ni strela. Zadetek odvzame 1 HP tarči.
- Meje položaja so x 0–928, y 0–508. Notranje stene dodatno omejijo gibanje.

## 6. Sovražniki / ovire

| Tip | Velikost | Vedenje | HP | Hitrost | Točke |
|---|---|---|---:|---|---:|
| walker | 28 × 28 | Miruje, pojavi se ob robu | 2 | 76 px/s v konfiguraciji, še brez seeka | 10 |

Štiri stene (x,y,w,h): (220,120,60,150), (680,306,60,150), (390,400,150,36), (420,104,150,36). AABB zahteva dejansko prekrivanje, sam dotik robov ne šteje. Pri levi strani prve stene se igralec ustavi pri x=188.
Spawn preveri prosto mesto s pravokotnikom 36 × 36 in oddaljenost njegovega središča več kot 150 px od igralca.


## 7. Napredek in težavnost

Prvi val vsebuje 5 nasprotnikov, naslednji 7, 9, 11 ...; val n ima 5 + 2 × (n − 1). Prazen seznam takoj sproži naslednji val. Točke se dodelijo samo ob odstranitvi tarče pri 0 HP. Vsi so mirujoči walkerji z 2 HP, nagrada 10 točk; po prvem valu je rezultat 50. Končne zmage ni, poraz pri 0 HP.

## 8. Stanja igre

MENU – naslov in Enter; PLAYING – posodabljanje in risanje; PAUSED – zamrznjena simulacija, napis Premor in P za nadaljevanje. Izguba fokusa počisti vhod in sproži premor.
GAME_OVER – pri 0 HP, prikaz poraza in rezultata, R ponastavi sejo.
Med premorom se draw še izvaja, update pa ne premika entitet.

## 9. UI / HUD

Temno platno, kontrasten lik, svetli napisi in navodila za Enter/P/R. Sive ovire in rožnati nasprotniki. Rumeni projektili in oznaka miške. Zdravstvena palica širine 160 × HP/maxHP ter številčni HP. Val in rezultat desno zgoraj, rezultat ob porazu. Kontrast in besedilo pomagata pri orientaciji; popolna dostopnost brez vida in upravljanje na dotik v tej laboratorijski različici nista izvedena.

## 10. Asseti

| Asset | Opis | Vir / licenca | Status |
|---|---|---|---|
| Igralec in ozadje | Canvas pravokotniki in oči | Učna osnova, prilagojena v RRI; brez zunanje slikovne datoteke | Izvedeno |
| Ovire / sovražniki | Canvas pravokotniki | Učna osnova in AI pomoč; ločena licenca ni potrjena | Izvedeno |
| Projektili | Rumen pravokotnik | Canvas, brez zunanjega asseta | Izvedeno |
| Paket zdravja | Zeleni kvadrat z belim križem | Canvas, brez zunanjega asseta | Izvedeno |
| Sprite in zvok | Poznejša projektna izboljšava | Vir in dovoljenje ob izdelavi; v tej vaji ni zunanjih zvokov | Ni izvedeno |

## 11. Tehnični okvir

- Vstop: starter/index.html, starter/style.css; zagon iz razpakiranega korena z `python -m http.server 8080`, nato `http://127.0.0.1:8080/starter/`.
- Moduli v starter/js: bullets.js, collision.js, config.js, enemies.js, game.js, input.js, player.js, render.js, world.js. config vsebuje konstante, world stanje, input listenerje, player premik, render izris, game zanko. collision loči zaznavo in resolve, enemies vsebuje nasprotnike. bullets vodi projektil in cooldown.
- requestAnimationFrame → dt v sekundah → update(dt) → draw() → naslednja sličica. Prvi dt je 0, zgornja meja 0,05 s. Ni Phaser/Three.js ali zunanjega pogona.
- Dokazi: tests/check.js, tests/check.html ter oddaje/teden_7/lab07.md, odgovori.md in AI_refleksija.md. Predhodni tehnični testi: tri ponovitve po 7 kumulativnih skupin PASS v izoliranem JS okolju. To ni nov osebni preizkus; zagovor je po potrditvi študenta zaključen.
- Znana omejitev: Zelo veliki valovi lahko ponovijo isto dovolj oddaljeno spawn mesto.

## 12. Lastna igra (projektna faza)

Naslednji korak: skupno sledenje igralcu in različne statistike sovražnikov. Trenutni walker ima speed v podatkih, vendar se še ne premika.

Projektna odločitev v tem tedenskem posnetku še ni zaključena; cilj je najprej zanesljiva učna osnova. Načrtovani minimalni rez projekta vsebuje cilj, poraz, ponovitev in navodila; uporaba lastnih oziroma dovoljenih sredstev.

## 13. Tveganja in plan B

Zelo veliki valovi lahko ponovijo isto dovolj oddaljeno spawn mesto. MVP: prvi val, odstranitev tarč, točke, drugi val in restart. Dodatni efekti, glasba in sprite niso pogoj za zaključek te tedenske vaje. Osebni dodatni posegi niso posebej potrjeni; ne navajam izmišljenih rezultatov.

## 14. Dnevnik sprememb GDD

| Datum / dokaz | Sprememba |
|---|---|
| 26. 10. 2026 (prvotni GDD) | LAB01: začetna zamisel preživetja, osnovno gibanje, zelen lik in 320 px/s. |
| 27. 10. 2026 (63a011d) | LAB02: šest modulov, puščice, sprint ×2. |
| 28. 10. 2026 (df5de41) | LAB03: Ločitev update(dt) in draw(), dt v sekundah, omejitev 0,05 s, MENU/PLAYING/PAUSED, Enter/P in premor ob izgubi fokusa. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB04: Štiri pravokotne ovire, zaznava AABB, razreševanje premika po X in nato Y, mirujoči dummy. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB05: Pretvorba koordinat miške iz okna v Canvas, normaliziran vektor strela, projektili s časovnikom in odstranjevanje iz seznama. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB06: 30 HP, kontaktna škoda 5 HP, sekunda zaščite, paket +5 HP, zdravstvena vrstica, GAME_OVER in ponovitev z R. |
| 15. 12. 2026 (skupni izvoz c7321c2; individualni datum ni potrjen) | LAB07: Valovi mirujočih zombijev, po dva dodatna sovražnika na val, streljanje zmanjša HP tarče, +10 točk ob smrti, HUD in ponastavitev vala. |
| 16. 12. 2026 | Končna revizija oddaje: Vseh 14 poglavij usklajenih z dejansko tedensko kodo, brez novih igralnih sprememb. |

**AI in avtorstvo:** pomoč pri izvedbi, testiranju in dokumentaciji je razkrita v AI_refleksija.md. Zaključeni zagovori so potrjeni s strani študenta. Datum revizije ne pomeni, da so bili vsi tedni izvedeni na ta dan; individualni datumi in dodatni osebni poskusi se ne izmišljajo.

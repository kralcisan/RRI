# Last One Alive · Evakuacija

## 1. Osnovni podatki

Nik Kralj · RRI · pot A (nadgradnja lastne osnove LAB08) · akcijsko preživetje od zgoraj · namizni in mobilni brskalnik. Cilj je 5–10 minut pri prvih uspešnih poskusih. Hitra avtomatizirana pot traja približno 3 minute. Trajanje človeške igre še ni izmerjeno. Datum / verzija GDD: 16. 12. 2026 / 2.0 (končna vsebinska revizija). Prva projektna izvedba je dokumentirana 15. 12. 2026. Zagovori zaključeni po potrditvi študenta.

## 2. Elevator pitch

Pobegni iz okuženega industrijskega kompleksa skozi pet sektorjev: prenašaj baterije brez sprinta, išči kartice, brani naprave in izbiraj nadgradnje med prehodi. Zmagaš, ko premagaš Varuha, dočakaš helikopter in prečkaš končni izhod; ob izgubi zdravja ali izteku časa sektorja izgubiš. Izziv je odločanje med vztrajanjem pri cilju in umikom pred nasprotniki.

## 3. Fantazija / tema

Pet povezanih industrijskih prostorov ima lastne ovire, barve in glasbo. Zelene oznake kažejo izhod, rumen obroč v temi označi naslednji rele, rdeč krog napoveduje napad. Ton je napet industrijski akcijski pobeg. Preverljivo izhodišče je učna Top-down Zombie Survival in Last One Alive LAB08; Dungeon Escape iz gradiv je primer sorodnega napredovanja skozi prostore, ne potrjen osebni navdih. Za mobilno prenovo je študent posredoval referenčni igri Bat Invasion in Survival: The Final Wave; povezavi in vloga sta v razvojnem dnevniku. Canvas 2D omogoča neposreden nadzor nad preglednimi pravokotnimi trki, pogledom od zgoraj in časovno zanko.

## 4. Jedrne mehanike

| Vhod ali dogodek | Pravilo | Povratna informacija |
|---|---|---|
| WASD, puščice, Shift / plavajoča palica in sprint | Normalizirano gibanje, sprint le brez tovora | Hoja, večja hitrost ali opozorilo |
| E | Prevzem baterije ob prekrivanju ali odlaganje nošene baterije; zbiranje kartic (na telefonu kontekstni gumb) | Ikona, zvok in števec |
| Levi klik / desna palica / AUTO | Strel proti miški tudi ob priklopu | Sled, zadetek, iskre in točke |
| Vstop pri vratih ali E na napravi | Vztrajaj do izteka priklopa. Odhod prekine trenutnega. | Premik svetlobne črte in čas |
| Izpolnjen cilj in hoja skozi vrata | Prehod do izbire ali zmage | Alarm, odpiranje vrat, zatemnitev |
| Klik, dotik ali 1–3 | Ena izmed treh še neizbranih sposobnosti | Nova lastnost in naslednji sektor |

## 5. Igralec

32 × 32 px, 30 HP, 320 px/s, sprint ×2. Kontakt odvzame 5 HP, zaščita traja 1 s. Paket doda do 5 HP in ostane pri polnem zdravju. Projektil 8 × 8 px leti s 480 px/s, povzroči 1 škodo in ima premor 0,2 s. Nadgradnje spremenijo osnovne vrednosti.

## 6. Sovražniki / ovire

| Tip | Stranica | Osnovna hitrost | HP | Vedenje / pojav | Točke |
|---|---:|---:|---:|---|---:|
| Okuženi | 28 | 76 | 2 | Sledi igralcu od začetka | 10 |
| Razparač | 22 | 144 | 1 | Hiter seek od vala 3 ali laboratorija | 10 |
| Rogati velikan | 36 | 48 | 6 | Počasen seek od vala 6 ali garaže | 10 |
| Varuh | 72 | 68 | 60 | Seek in opozorjen krožni napad po 45 s na ploščadi | 500 |

Običajnim trem tipom se prišteje 4 px/s za vsak sektor po skladišču. Varuh po 3 s prvič udari. Krog s polmerom 68 px pokaže 1,4 s prej. Zadet je igralec s središčem v krogu. Naslednji napadi se ponovijo po 5 s, pod polovico HP na 3,5 s. Veljajo ista zaščita in oklep kot ob stiku. Zidovi ustavljajo premike in strele.

## 7. Napredek in težavnost

[Pregled nalog in časov](README.md#pot-do-helikopterja).

| Sektor | Naloga | Časovna meja | Začetni nasprotniki |
|---|---|---:|---:|
| Skladišče | 3 baterije, priklop vsake 3 s, brez sprinta s tovorom | 120 s | 5 |
| Laboratorij | 3 modre kartice, prevzem z E ali dotikom | 120 s | 6 |
| Podzemna garaža | 3 generatorji, vsak 6 s v poljubnem vrstnem redu | 120 s | 7 |
| Elektrarna | 4 releji po vrstnem redu, vsak 5 s; večja vidljivost | 120 s | 6 |
| Evakuacijska ploščad | Varuh po 45 s, helikopter po 90 s, oba pogoja za izhod | 150 s | 8 |

 Prvi štirje sektorji imajo vsak po 120 s, ploščad 150 s. Začetno število nasprotnikov po sektorjih je 5, 6, 7, 6 in 8. V elektrarni je prvi val zamaknjen od prvega releja; priklop vsakega releja traja 5 s, priklop generatorja v garaži pa 6 s. V prvih štirih sektorjih prazen val sproži dva dodatna nasprotnika glede na prejšnji val, največ 16. Na ploščadi pridejo na 14 s do tri okrepitve, dokler je skupno manj kot 12 nasprotnikov. Varuh se pojavi neodvisno in lahko začasno poveča število za ena. Po odklepu ni novih valov. Vrata se odpirajo 1,1 s. Štejejo prehod skozi odprtino, oba pogoja za evakuacijo in preostali čas. Pri 0 HP ali izteku časa sledi poraz. Čas ima prednost pred škodo in napredovanjem.

Navaden poraz nasprotnika prinese 10 točk, Varuh 500, opravljena posamezna dostava, kartica, generator ali rele po 100. Prehod ohrani HP in doda do 10 HP. Vsako nadgradnjo lahko vzameš enkrat.

| Izbira | Učinek |
|---|---|
| Vitalnost | +10 največjega in trenutnega HP |
| Hitrost | 352 px/s, sprint 704 px/s |
| Moč | 2 škode na tarčo |
| Hitri streli | Premor 0,16 s |
| Oklep | Prejeta škoda 3 HP |
| Regeneracija | +2 HP na 10 s igranja |
| Preboj | Do dve različni tarči na projektil |

## 8. Stanja igre

MENU → Enter → PLAYING. Premor s P ali ob izgubi fokusa ustavi simulacijo in glasbo. Po izhodu TRANSITION zatemni platno v 0,65 s. UPGRADE čaka na izbiro. V zadnjem sektorju izhod sproži WON. GAME_OVER in WON omogočata R za nov začetek brez nadgradenj. Meni pokaže naslov in uvodne korake; PLAYING areno, cilj in HUD; PAUSED prekrivni napis; TRANSITION zatemnitev; UPGRADE tri kartice; GAME_OVER razlog poraza in rezultat; WON uspešno evakuacijo in rezultat.

## 9. UI / HUD

HUD kaže sektor, zdravje, cilj, čas, val, točke in rekord. Na strehi sta ločeno prikazana čas do prihoda in preostali čas do poraza. Ob šefu vidiš njegovo palico. Merilnik priklopa ostane viden tudi nad temnim prelivom elektrarne. Na računalniku so sprotni namigi pod platnom in v areni; na telefonu HUD in napotki ležijo na platnu. M upravlja vse zvoke, B glasbo. Visokokontrastni svetli napisi na temni podlagi, ikone in številke dopolnjujejo barve; navodila in številke so podane tudi besedilno v HTML. Tipke 1–3 omogočajo izbiro nadgradnje brez klika. Nastavitev zmanjšanega gibanja omeji delce in premik plavajočih napisov, ne vseh animacij. Na računalniku sta celozaslonski način (F) in prosojni pas z napotki. Na telefonu se platno prilagodi varnemu vidnemu območju v obeh orientacijah; kamera sledi igralcu, puščica kaže cilj zunaj kadra, HUD je izrisan v zaslonskih koordinatah. Plavajoča palica omogoča analogni premik; AUTO privzeto strelja na najbližjega vidnega nasprotnika, ročno merjenje ima prednost. Sprint je preklop, POBERI/UPORABI/ODLOŽI kontekstni gumb. Izbira nadgradnje in premor sta dosegljiva na dotik. AUTO ni strel skozi zid. Samostojna spletna aplikacija ni obvezna. Popolna dostopnost brez vida ni zagotovljena; uporabnik je potrdil sprejemljiv mobilni prikaz, celovite meritve na fizični napravi pa niso zabeležene.

## 10. Asseti – grafika in zvok

[Viri in status licence](assets/VIRI.md) vključujejo izvirni SVG baterije, pikselne like, osem učinkov WAV in pet skladb OGG. Uporaba je opisana tudi v README. CC0 1.0 je predlog za nova sredstva, ne že potrjena licenca; dokončna potrditev ostaja odprta.

| Sredstvo | Izvedba | Vir / status |
|---|---|---|
| Baterija | assets/cell.svg | Generirano za igro s pomočjo AI; vključeno, predlog CC0 |
| Igralec, nasprotniki in okolja | js/render.js, js/monsters.js | Canvas in pikselne maske; vključeno, predlog CC0 za novo grafiko |
| Učinki | 8 WAV, vključno s shot.wav, hit.wav, kill.wav | Sinteza za igro; vključeno, predlog CC0 |
| Glasba | 5 OGG zank | Sinteza za igro; vključeno, predlog CC0 |

Natančna imena datotek, opis izvora in stanje dovoljenja so v VIRI.md.

## 11. Tehnični okvir

HTML5 Canvas 960 × 540, CSS, vanilla JavaScript, ES Modules in requestAnimationFrame. Vstop je index.html, videz style.css, zanka js/game.js; 15 modulov in assets/ so vključeni v ZIP. Zagon prek lokalnega Python HTTP strežnika, brez zunanjega igralnega pogona, Phaser, Three.js, Unity ali Unreal in brez namestitve JS paketov. Namizni dt je omejen na 0,05 s. Mobilna simulacija uporablja korake 1/60 s, največ šest na izris; rAF ni umetno omejen na 30 FPS. Logična arena 960 × 540 ostane nespremenjena, mobilni backing store sledi razmerju zaslona in proračunu približno 480.000 ali 1.000.000 pikslov. Kamera spreminja le izris. Predpomnjene statične plasti in animacijske poze zmanjšajo delo na sličico. Web Audio na telefonu enkrat dekodira osem učinkov, omeji pogostost in največ osem glasov; HTMLAudio je rezervni način, glasba ostaja en predvajalnik. Zagonska diagnostika izpiše napako ob neuspelem izrisu; lokalni alias /mobile5/ služi svežemu nalaganju, običajni index.html je vstop na učnem strežniku. AABB in ločeno razreševanje osi omogočata drsenje. Pri projektilu sweepAabb izračuna prvi čas prekrivanja vzdolž celotnega premika; bližja tarča ima prednost, zid pa ustavi strel. Preboj lahko zadene dve različni tarči tudi v istem koraku. Hiter široki preizkus izloči oddaljene entitete pred izračunom natančnega časa trka. DOM merilnik zdravja in barva časovnika se posodobita le ob spremembi. localStorage shrani rekord, ob omejeni shrambi ostane na voljo znotraj seje.

## 12. Lastna igra (projektna faza) – razlika od LAB08

Preživetje samo po sebi ne odpre vrat. Potrebni so izpolnjeni cilji in odločitev o sposobnosti za naslednji sektor. Na koncu je treba združiti preživetje, poraz šefa in prihod na izhod. Obseg je izvedljiv, ker nadgrajuje obstoječi 2D loop, trke, vhod in entitete brez omrežja ali novega pogona. Merilo končano: igriv krog, pet sektorjev s ponovnim začetkom, navodila za zagon, sledljivi asseti, usklajen GDD, testi in pripravljen 5–8-minutni demo. Zagovor je po potrditvi študenta zaključen. AI-refleksija je usklajena z dokumentiranim prispevkom; samostojni posegi in licenca niso posebej potrjeni.

## 13. Tveganja in plan B

Sledenje lahko obstane ob zidu. Odmakni se v prehod. Pri težavah z zvokom ostanejo grafični namigi. Minimalni prikaz je prvi sektor z možnostjo ločenega avtomatskega preizkusa poti. Zagovor je po potrditvi študenta zaključen; dejanski potek in trajanje nista zabeležena.

**Izven obsega (ne bom delal):** večigralski način, 3D ali zunanji igralni/fizikalni pogon, odprt ali proceduralno ustvarjen svet, trgovina in inventar, shranjevanje napredka kampanje, napredno iskanje poti okoli ovir. Prednost imajo obstoječih pet sektorjev, zanesljiv zagon in razumljiv zagovor. Minimalni vertical slice: začetek v skladišču, prevzem in priklop baterije, trki in streljanje, izpolnitev treh dostav oziroma poraz, izhod in ponovni poskus po porazu. Za rez ob časovni stiski se odpove dodatnim učinkom in novim mehanikam, ne osnovnemu igrivemu krogu. Ne trdimo, da je bil ta rez ločeno oddan ali da ga je preizkusil sošolec.

## 14. Dnevnik sprememb GDD

15. 12. 2026 · Prenašanje in časovni priklop na osnovi LAB08, nato animacije pošasti, glasba in učinki. Razširitev iste igre na pet sektorjev, sedem nadgradenj in evakuacijo. Pri preizkusu so bile odstranjene podvojene okrepitve na ploščadi. Pri izvedbi in testih je pomagal AI. Dokumentirani prispevki so v [refleksiji](AI-REFLEKSIJA.md).

16. 12. 2026 · Tehnična stabilizacija s pomočjo AI: zvezno preverjanje trkov projektilov, vrstni red zadetkov, izgubljen spust miške, natančni časovni pragovi, veljavnost rekorda ter varnejša izbira nadgradenj. Brez novih mehanik ali spremembe časovnih omejitev, HP in hitrosti. Rezultati regresij so v TESTI.md.

16. 12. 2026 · Uravnoteženje s pomočjo AI: petsekundni releji, premik prvega vala elektrarne, zmernejše okrepitve na ploščadi, Varuh s 60 HP ter močnejša regeneracija. Ohranjenih je vseh sedem nadgradenj in pet sektorjev. Osnovni HP, hitrost, škoda, časovne meje in prihod helikopterja niso spremenjeni. Simulacije štirih strategij in omejitve so zapisane v TESTI.md.

16. 12. 2026 · Pregled skladnosti s profesorjevim BRIEF, MEJNIKI, OCENJEVANJE, GDD predlogo in DIDAKTIKA-AI; dopolnitev pitcha, vedenja entitet, dostopnosti, assetov in minimalnega reza. Glej [SKLADNOST.md](SKLADNOST.md). Igralna koda ostaja nespremenjena.


16. 12. 2026 · Po zaključku zagovorov na uporabnikovo zahtevo dodana odzivna predstavitev, Fullscreen API z rezervnim prikazom, dvojni virtualni palici in zagon na telefonu prek lokalnega Wi-Fi. Pravila, logična arena, sektorji in uravnoteženje ostanejo enaki.


16. 12. 2026 · Po uporabnikovem mobilnem preizkusu (igra dosegljiva, vendar šteka) dodatno uveden mobilni način 640 × 360/30 FPS z ločeno simulacijo 60 korakov/s, predizrisanimi statičnimi plastmi, manj delci, preprostejšimi svetlobnimi učinki in kompaktnim HUD-om. Dodana analogna palica in izbirno samodejno merjenje na vidno tarčo; izklopljeno privzeto, ročno merjenje prevlada. Desktop ostane 960 × 540. Meritev FPS na fizičnem telefonu še ni opravljena.


16. 12. 2026 · Aktualna mobilna prenova nadomešča predhodni 30 FPS prikaz. Kamera zapolni viewport in sledi igralcu, HUD je izrisan v zaslonskih koordinatah, indikator kaže cilj zunaj kadra. Plavajoča palica, AUTO privzeto (možnost izklopa), ročno merjenje in kontekstna interakcija. Izris z rAF, 60 simulacijskih korakov/s, predizrisane poze pošasti, Web Audio za učinke z rezervnim HTMLAudio, glasba ostaja ločen predvajalnik. Pet sektorjev, trki, pravila, sredstva in desktop ostanejo. V tej fazi fizični mobilni test še ni bil potrjen (zgodovinski zapis).

16. 12. 2026 · Po popravku zagona je uporabnik sprejel mobilni prikaz. Na njegovo zahtevo dodani enaki napotki v namizni areni brez mobilnih sprememb. Vsi zagovori zaključeni po potrditvi študenta. Dosedanji zapisi so razvojna zgodovina; aktualni način opiše README. Administrativna revizija ne spreminja igralne kode.

16. 12. 2026 · Končna vsebinska revizija GDD po P16: pregled vseh 14 poglavij in aktualne kode, preglednica petih sektorjev, ločena namizna/mobilna mehanika in tehnični okvir, dokumentirani prispevki v [NAPAKE-IN-PRISPEVEK.md](NAPAKE-IN-PRISPEVEK.md). Uporabnik je po popravku sprejel mobilni prikaz; FPS in zakasnitev zvoka nista izmerjena. Nobena igralna datoteka ni spremenjena. Oddaja Arnes in licenca ostajata nepotrjeni.

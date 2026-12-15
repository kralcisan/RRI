# Last One Alive · Evakuacija

## 1. Osnovni podatki

Nik Kralj · RRI · pot A (nadgradnja lastne osnove LAB08) · akcijsko preživetje od zgoraj · namizni brskalnik. Cilj je 5–10 minut pri prvih uspešnih poskusih. Hitra avtomatizirana pot traja približno 3 minute. Trajanje človeške igre še ni izmerjeno.

## 2. Kratek opis

Skladišče je brez elektrike, edini izhod iz kompleksa je helikopter na strehi. Med prenašanjem baterij izgubiš sprint. Kasneje moraš vztrajati ob napravah, v temi najti pravo zaporedje relejev in premagati Varuha.

## 3. Svet

Pet povezanih industrijskih prostorov ima lastne ovire, barve in glasbo. Zelene oznake kažejo izhod, rumen obroč v temi označi naslednji rele, rdeč krog napoveduje napad.

## 4. Jedrne mehanike

| Vhod ali dogodek | Pravilo | Povratna informacija |
|---|---|---|
| WASD, puščice, Shift | Normalizirano gibanje, sprint le brez tovora | Hoja, večja hitrost ali opozorilo |
| E | Prevzem baterije ob prekrivanju ali odlaganje nošene baterije; zbiranje kartic | Ikona, zvok in števec |
| Levi klik | Strel proti miški tudi ob priklopu | Sled, zadetek, iskre in točke |
| Vstop pri vratih ali E na napravi | Vztrajaj do izteka priklopa. Odhod prekine trenutnega. | Premik svetlobne črte in čas |
| Izpolnjen cilj in hoja skozi vrata | Prehod do izbire ali zmage | Alarm, odpiranje vrat, zatemnitev |
| Klik ali 1–3 | Ena izmed treh še neizbranih sposobnosti | Nova lastnost in naslednji sektor |

## 5. Igralec

32 × 32 px, 30 HP, 320 px/s, sprint ×2. Kontakt odvzame 5 HP, zaščita traja 1 s. Paket doda do 5 HP in ostane pri polnem zdravju. Projektil 8 × 8 px leti s 480 px/s, povzroči 1 škodo in ima premor 0,2 s. Nadgradnje spremenijo osnovne vrednosti.

## 6. Nasprotniki in ovire

| Tip | Stranica | Osnovna hitrost | HP | Pojav |
|---|---:|---:|---:|---|
| Okuženi | 28 | 76 | 2 | Od začetka |
| Razparač | 22 | 144 | 1 | Od vala 3 ali od laboratorija |
| Rogati velikan | 36 | 48 | 6 | Od vala 6 ali od garaže |
| Varuh | 72 | 68 | 60 | Po 45 s na ploščadi |

Običajnim trem tipom se prišteje 4 px/s za vsak sektor po skladišču. Varuh po 3 s prvič udari. Krog s polmerom 68 px pokaže 1,4 s prej. Zadet je igralec s središčem v krogu. Naslednji napadi se ponovijo po 5 s, pod polovico HP na 3,5 s. Veljajo ista zaščita in oklep kot ob stiku. Zidovi ustavljajo premike in strele.

## 7. Napredovanje

[Pregled nalog in časov](README.md#pot-do-helikopterja). Prvi štirje sektorji imajo vsak po 120 s, ploščad 150 s. Začetno število nasprotnikov po sektorjih je 5, 6, 7, 6 in 8. V elektrarni je prvi val zamaknjen od prvega releja; priklop vsakega releja traja 5 s, priklop generatorja v garaži pa 6 s. V prvih štirih sektorjih prazen val sproži dva dodatna nasprotnika glede na prejšnji val, največ 16. Na ploščadi pridejo na 14 s do tri okrepitve, dokler je skupno manj kot 12 nasprotnikov. Varuh se pojavi neodvisno in lahko začasno poveča število za ena. Po odklepu ni novih valov. Vrata se odpirajo 1,1 s. Štejejo prehod skozi odprtino, oba pogoja za evakuacijo in preostali čas. Pri 0 HP ali izteku časa sledi poraz. Čas ima prednost pred škodo in napredovanjem.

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

## 8. Stanja

MENU → Enter → PLAYING. Premor s P ali ob izgubi fokusa ustavi simulacijo in glasbo. Po izhodu TRANSITION zatemni platno v 0,65 s. UPGRADE čaka na izbiro. V zadnjem sektorju izhod sproži WON. GAME_OVER in WON omogočata R za nov začetek brez nadgradenj.

## 9. Vmesnik

HUD kaže sektor, zdravje, cilj, čas, val, točke in rekord. Na strehi sta ločeno prikazana čas do prihoda in preostali čas do poraza. Ob šefu vidiš njegovo palico. Merilnik priklopa ostane viden tudi nad temnim prelivom elektrarne. Pod platnom so sprotni namigi. M upravlja vse zvoke, B glasbo.

## 10. Grafika in zvok

[Viri in status licence](assets/VIRI.md) vključujejo izvirni SVG baterije, pikselne like, osem učinkov WAV in pet skladb OGG. Uporaba je opisana tudi v README. CC0 1.0 je predlog za nova sredstva, ne že potrjena licenca; dokončna potrditev ostaja odprta.

## 11. Tehnika

Canvas 960 × 540, CSS, ES Modules in requestAnimationFrame. Zgornja meja dt je 0,05 s. AABB in ločeno razreševanje osi omogočata drsenje. Pri projektilu sweepAabb izračuna prvi čas prekrivanja vzdolž celotnega premika; bližja tarča ima prednost, zid pa ustavi strel. Preboj lahko zadene dve različni tarči tudi v istem koraku. Hiter široki preizkus izloči oddaljene entitete pred izračunom natančnega časa trka. DOM merilnik zdravja in barva časovnika se posodobita le ob spremembi. localStorage shrani rekord, ob omejeni shrambi ostane na voljo znotraj seje.

## 12. Razlika od LAB08

Preživetje samo po sebi ne odpre vrat. Potrebni so izpolnjeni cilji in odločitev o sposobnosti za naslednji sektor. Na koncu je treba združiti preživetje, poraz šefa in prihod na izhod.

## 13. Tveganja in plan B

Sledenje lahko obstane ob zidu. Odmakni se v prehod. Pri težavah z zvokom ostanejo grafični namigi. Za kratek prikaz uporabi prvi sektor in po potrebi ločeno pokaži avtomatski preizkus poti; na zagovoru je obvezno tudi lastno igranje.

**Izven obsega (ne bom delal):** večigralski način, 3D ali zunanji igralni/fizikalni pogon, odprt ali proceduralno ustvarjen svet, trgovina in inventar, shranjevanje napredka kampanje, mobilno upravljanje na dotik ter napredno iskanje poti okoli ovir. Prednost imajo obstoječih pet sektorjev, zanesljiv zagon in razumljiv zagovor.

## 14. Dnevnik

15. 12. 2026 · Prenašanje in časovni priklop na osnovi LAB08, nato animacije pošasti, glasba in učinki. Razširitev iste igre na pet sektorjev, sedem nadgradenj in evakuacijo. Pri preizkusu so bile odstranjene podvojene okrepitve na ploščadi. Pri izvedbi in testih je pomagal AI. Osebne spremembe dopiši v [refleksijo](AI-REFLEKSIJA.md).

16. 12. 2026 · Tehnična stabilizacija s pomočjo AI: zvezno preverjanje trkov projektilov, vrstni red zadetkov, izgubljen spust miške, natančni časovni pragovi, veljavnost rekorda ter varnejša izbira nadgradenj. Brez novih mehanik ali spremembe časovnih omejitev, HP in hitrosti. Rezultati regresij so v TESTI.md.

16. 12. 2026 · Uravnoteženje s pomočjo AI: petsekundni releji, premik prvega vala elektrarne, zmernejše okrepitve na ploščadi, Varuh s 60 HP ter močnejša regeneracija. Ohranjenih je vseh sedem nadgradenj in pet sektorjev. Osnovni HP, hitrost, škoda, časovne meje in prihod helikopterja niso spremenjeni. Simulacije štirih strategij in omejitve so zapisane v TESTI.md.

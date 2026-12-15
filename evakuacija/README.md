# Last One Alive · Evakuacija

**RRI · projektna naloga · Nik Kralj · pot A**

Vrata sektorja 07 so brez elektrike. V skladišču poišči tri baterije in jih priklopi pri turkiznem izhodu na desni. Za pobeg imaš dve minuti igralnega časa. Med nošenjem se lahko braniš, ne moreš pa sprintati.

## Različica 2

Od prvega vala te zasleduje zeleni Okuženi. V tretjem se pridruži hitri rdeči Razparač, v šestem pa vijolični Rogati velikan. Strel pusti sled, zadetek za hip osvetli tarčo, ob porazu pošasti se prikaže +10. Čas igre in lastnosti nasprotnikov ostajajo enaki. Glasba se začne z Enter in med premorom miruje.

## Zagon na Windows

Razširi celoten ZIP. Ob nameščenem Pythonu 3 dvoklikni **ZAZENI.bat** v mapi evakuacija. Okno pusti odprto. Če se brskalnik ne odpre, uporabi naslov ob besedi Igra. Program uporablja le standardno knjižnico in lokalni statični strežnik na 127.0.0.1. Izbere prost priključek. Za konec pritisni Ctrl+C.

Ročni zagon iz iste mape v PowerShellu je mogoč tudi z ukazom

    python -m http.server 8080 --bind 127.0.0.1

Odpri [igro](http://127.0.0.1:8080/). Za zagon z moduli uporabi HTTP. Če imaš že odprt koren repozitorija prek Live Server, odpri evakuacija/index.html. Dodatne knjižnice in internet med igro niso potrebni.

## Kako zmagati

1. Pritisni Enter. Pojdi po baterijo desno zgoraj. Ko stojiš na njej, pritisni E.
2. Vstopi v turkizno območje. Ostani v njem tri sekunde. Lahko se premikaš znotraj območja in meriš z miško. Če odideš, se ponastavi samo trenutni priklop.
3. Po drugi bateriji se odloči, ali potrebuješ zdravljenje. Zeleni križec doda do 5 HP. Po tretjem priklopu pobegneš. Pri 0 HP ali izteku časa izgubiš.

| Tipka | Pomen |
|---|---|
| WASD ali puščice | Premik |
| Shift + smer | Dvojna hitrost brez baterije |
| E | Poberi ali odloži baterijo |
| Levi gumb | Strel proti kazalcu, lahko ga držiš |
| P | Premor in nadaljevanje tudi po izgubi fokusa |
| M ali gumb Zvok | Vsi zvoki, vključno z glasbo |
| B ali gumb Glasba | Vklop ali izklop glasbe, ko je zvok vključen |
| R | Ponovni poskus po zmagi ali porazu |

## Avtorstvo in razlika od skupne igre

Osnova je [Nikova različica RRI](https://github.com/kralcisan/RRI/commit/df5de4186c0ae97c93b8179e41f0a83c72b99e81), dopolnjena s paketom LAB08. Izhaja iz [gradiv predmeta](https://github.com/rpritr/RRI). Iz laboratorijske igre ostajajo gibanje, neomejen sprint brez tovora, trki, projektili, tipi zombijev, valovi in paket zdravja. AI je pripravil predlog evakuacije, izvedbo novih pravil, zaslon, sredstva, teste in dokumentacijo. Razločitev osebnega prispevka je v [refleksiji](AI-REFLEKSIJA.md).

Novost je odločitev med hitrostjo in dostavo. Prej je bil cilj čim več točk. Zdaj lahko pobegneš tudi brez končanega vala. Prenašanje spremeni pravilo gibanja, priklop spremeni tveganje mirovanja, čas omeji ponovne poskuse v isti seji.

## Zemljevid kode

| Modul v js/ | Odgovornost |
|---|---|
| config, world | Konstante in skupni podatki |
| game | resetGame, posodobitve, vrstni red konca in risanja |
| input, player | Tipke, miška, premik, sprint in HP |
| collision, bullets, enemies | AABB, streli, valovi in sledenje |
| mission | Položaji baterij, E, priklop in WON |
| monsters, effects | Pikselne maske, hoja, iskre in povratne informacije |
| render, audio | Izris na platno, HUD, navodila, zvok |

Grafika cell.svg in sedem učinkov WAV in skladba night.ogg so pripravljeni posebej za ta projekt s pomočjo AI. Predlagana licenca za ta sredstva je CC0 1.0. Podrobnosti o izvoru in potrditvi so v [VIRI.md](assets/VIRI.md).

## Omejitve in dokumenti

Zombiji se ob ovirah lahko ustavijo in se med seboj prekrijejo. Skupina na robu lahko zahteva spremembo poti. Čas teče po dt in se pri zelo nizkem FPS upočasni. Igra je za tipkovnico in miško. Zvok je odvisen od nastavitev brskalnika.

[GDD](GDD.md) · [Testi](TESTI.md) · [Demo in zagovor](ZAGOVOR.md) · [Osebni del](AI-REFLEKSIJA.md)

# Last One Alive · Evakuacija

Nik Kralj · RRI · pot A, nadgradnja skupne osnove LAB08

Pobegni iz petih sektorjev. Med potjo izberi štiri nadgradnje in na ploščadi preživi do prihoda helikopterja. Rezultat in pridobljene sposobnosti se ohranijo med sektorji. Po porazu ali zmagi z R začneš v skladišču.

## Zagon v Windows

Razširi ZIP in ob nameščenem Pythonu 3 dvoklikni ZAZENI.bat. Če uporabljaš PowerShell, v mapi evakuacija izvedi

    python zagon.py

Zaganjalnik odpre brskalnik. Strežnik ustaviš s Ctrl+C. Uporablja standardno knjižnico in lokalni naslov [127.0.0.1:8176](http://127.0.0.1:8176/). Če je priključek zaseden, izbere prostega in ga izpiše. Rekord je vezan na brskalnik, profil in naslov s priključkom. V zasebnem načinu ali pri drugem naslovu morda ne bo prikazan. Med igro ne potrebuješ interneta.

## Pot do helikopterja

| Sektor | Naloga | Časovna meja |
|---|---|---|
| 1 · Skladišče | Z E poberi baterijo, v desnem območju vztrajaj 3 s. Ponovi za vse tri. S tovorom ne moreš sprintati. | 120 s |
| 2 · Laboratorij | Na vsaki od treh modrih kartic pritisni E. Kartice ostanejo pri tebi. | 120 s |
| 3 · Podzemna garaža | Na vsakem generatorju pritisni E in ostani na njem 6 s. Izberi poljuben vrstni red. | 120 s |
| 4 · Elektrarna | Sledi rumenemu krogu od R1 do R4. Z E sproži 5-sekundni priklop. Vsak vključen rele poveča vidljivost. | 120 s |
| 5 · Evakuacijska ploščad | Varuh (60 HP) pride po 45 s, helikopter po 90 s. Premagaj Varuha in se umikaj iz rdečih krogov. | 150 s |

Ko zaslišiš alarm in se vrata odprejo, pojdi čisto do desnega roba skozi označeni izhod. Na karticah izberi eno nadgradnjo s klikom ali s tipko 1, 2 ali 3. Z izbiro se naslednji sektor začne takoj in prejmeš do 10 HP. Na ploščadi moraš po odprtju izhoda prav tako do desnega roba.

## Nadgradnje in napotki

Med štirimi prehodi izbereš po eno izmed treh ponujenih nadgradenj. Vitalnost: +10 HP; Hitrost: +10 %; Moč: dvojna škoda; Hitri streli: 20 % krajši premor; Oklep: 2 HP manj škode; Regeneracija: +2 HP vsakih 10 s; Preboj: do dve različni tarči na projektil. Na ploščadi pridejo do tri okrepitve vsakih 14 s, dokler je skupno manj kot 12 nasprotnikov (Varuh se pojavi neodvisno). Če te ob napravi obkolijo, se umakni, očisti prehod in priklop ponovi. V temi sledi označenemu releju; merilnik priklopa je viden nad temo.

## Upravljanje

| Vhod | Dejanje |
|---|---|
| Enter | Začni |
| WASD ali puščice | Gibanje |
| Shift + smer | Dvojna hitrost brez baterije |
| E | Poberi, odloži ali zaženi napravo |
| Levi gumb | Strel proti kazalcu, lahko ga držiš |
| P | Premor ali nadaljevanje po izgubi fokusa |
| M / B | Ves zvok / samo glasba |
| R | Po koncu nova kampanja |

## Koda in avtorstvo

Izhodišče so [Nikova igra](https://github.com/kralcisan/RRI/commit/df5de4186c0ae97c93b8179e41f0a83c72b99e81), [gradiva predmeta](https://github.com/rpritr/RRI) in LAB08. Iz laboratorijske osnove ostajajo gibanje, trki, projektili in sledenje. Novost projekta so prenos baterij z omejitvijo sprinta, spreminjanje nalog in okolja, izbira sposobnosti in pogoj za evakuacijo. AI je pomagal pri zasnovi, izvedbi, sredstvih, preizkusih in dokumentaciji. Osebne spremembe zapiši v [refleksijo](AI-REFLEKSIJA.md).

- config.js in world.js določata podatke in trenutno stanje.
- game.js vodi zanko, prehode, poraz, zmago in rekord.
- mission.js in upgrades.js obdelata naloge in nadgradnje.
- player.js, input.js, collision.js, bullets.js in enemies.js skrbijo za gibanje, dogodke, trke, strele in nasprotnike. Projektil preveri celotno pot koraka (sweepAabb), ne le končnega pravokotnika. Oddaljene entitete izloči hiter široki preizkus.
- render.js, monsters.js, effects.js in audio.js skrbijo za grafiko, animacije in zvok.

Grafika in sintetizirani zvoki so pripravljeni posebej za igro. Nova sredstva vključujejo SVG baterije, osem učinkov WAV, pet skladb OGG in grafiko Canvas, izdelane s pomočjo AI. CC0 1.0 je predlog, ne že potrjena licenca; potrditev je odprta. Izvor in status dovoljenj sta v [VIRI.md](assets/VIRI.md). Zombiji ne iščejo poti okoli zidov in se lahko prekrivajo. Igra je namenjena tipkovnici in miški. Shranjuje se le rekord, ne napredek kampanje. Pri zelo nizkem FPS se simulirani čas zaradi omejitve dt lahko upočasni. Osebni preizkus na Windows in poslušanje na predstavitvenem računalniku še nista potrjena.

[GDD](GDD.md) · [Testi](TESTI.md) · [Zagovor](ZAGOVOR.md) · [AI-refleksija](AI-REFLEKSIJA.md) · [Poročilo o skladnosti](SKLADNOST.md)

Pred oddajo osebno izvedi cikel generate → run → understand → change → test → explain za večje AI predloge, dopolni refleksijo in preizkus na Windows ter preveri dovoljenja za sredstva. Potrdi tudi dejanska navodila učilnice in izvedi predstavitev; pripravljena dokumentacija ne nadomešča lastnega dela in zagovora.

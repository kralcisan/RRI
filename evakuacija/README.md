# Last One Alive · Evakuacija

Nik Kralj · RRI · pot A, nadgradnja skupne osnove LAB08

Pobegni iz petih sektorjev. Med potjo izberi štiri nadgradnje in na ploščadi preživi do prihoda helikopterja. Rezultat in pridobljene sposobnosti se ohranijo med sektorji. Po porazu ali zmagi z R začneš v skladišču.

## Zagon v Windows

Razširi ZIP in ob nameščenem Pythonu 3 dvoklikni ZAZENI.bat. Če uporabljaš PowerShell, v mapi evakuacija izvedi

    python zagon.py

Zaganjalnik odpre brskalnik. Strežnik ustaviš s Ctrl+C. Uporablja standardno knjižnico in lokalni naslov [127.0.0.1:8176](http://127.0.0.1:8176/). Če je priključek zaseden, izbere prostega in ga izpiše. Rekord je vezan na brskalnik, profil in naslov s priključkom. V zasebnem načinu ali pri drugem naslovu morda ne bo prikazan. Med igro ne potrebuješ interneta.

## Fullscreen in telefon

Na računalniku klikni **Fullscreen** ali pritisni F; Esc zapre pravi celozaslonski način. Igra prilagodi izris prostoru brez spremembe logične arene 960 × 540. Na telefonu (priporočeno vodoravno) se prikažeta dve virtualni palici: leva za gibanje, desna za smer in neprekinjeno streljanje. Tapni Sprint za vklop/izklop, E · Uporabi za baterije in naprave ter Začni/Premor/Nadaljuj/Nov poskus za stanja. Nadgradnjo izbereš s tapom kartice ali dodatnega gumba. Dotik lahko ročno vklopiš/izklopiš v glavi. Ob premoru, prehodu, izgubi fokusa ali rotaciji se aktivni vhodi počistijo. Če mobilni brskalnik ne podpira Fullscreen API, se igra še vedno prilagodi vidnemu prostoru; na iPhonu lahko poskusiš dodati stran na začetni zaslon.

Za igranje na telefonu poveži napravi v isto zaupanja vredno lokalno omrežje (računalnik lahko uporablja Ethernet). V mapi evakuacija izvedi `python zagon.py --lan`, nato na telefonu odpri izpisani naslov IPv4 s priključkom (npr. http://192.168.1.10:8176/; uporabi dejanski izpis). Če je treba, dovoli Python v požarnem zidu samo za zasebno omrežje. Strežnik je v načinu --lan dosegljiv drugim napravam v lokalnem omrežju; ne preusmerjaj vrat na usmerjevalniku. Privzeti zagon ostane omejen na računalnik. Za konec Ctrl+C.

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
- mobile.js skrbi za merilo prikaza, fullscreen, virtualni palici in gumbe na dotik.
- render.js, monsters.js, effects.js in audio.js skrbijo za grafiko, animacije in zvok.

Grafika in sintetizirani zvoki so pripravljeni posebej za igro. Nova sredstva vključujejo SVG baterije, osem učinkov WAV, pet skladb OGG in grafiko Canvas, izdelane s pomočjo AI. CC0 1.0 je predlog, ne že potrjena licenca; potrditev je odprta. Izvor in status dovoljenj sta v [VIRI.md](assets/VIRI.md). Zombiji ne iščejo poti okoli zidov in se lahko prekrivajo. Igra podpira tipkovnico, miško in upravljanje na dotik; mobilni prikaz in zvok je treba še potrditi na dejanskih napravah. Shranjuje se le rekord, ne napredek kampanje. Na računalniku je dt omejen na 0,05 s. Na telefonu je logika ločena od izrisa, z omejenim dohitevanjem največ šestih korakov, zato se pri daljših zastojih lahko čas še vedno upočasni. Osebni preizkus na Windows in poslušanje na predstavitvenem računalniku še nista potrjena.

[GDD](GDD.md) · [Testi](TESTI.md) · [Zagovor](ZAGOVOR.md) · [AI-refleksija](AI-REFLEKSIJA.md) · [Poročilo o skladnosti](SKLADNOST.md)

Pred oddajo osebno izvedi cikel generate → run → understand → change → test → explain za večje AI predloge, dopolni refleksijo in preizkus na Windows ter preveri dovoljenja za sredstva. Potrdi tudi dejanska navodila učilnice in izvedi predstavitev; pripravljena dokumentacija ne nadomešča lastnega dela in zagovora.

Mobilni regresijski test: [tests/mobile.html](tests/mobile.html). V izoliranem JS okolju je uspešnih vseh 22 novih pravil; dejanski fizični preizkus telefona še ni potrjen.

## Mobilna optimizacija

Mobilni način privzeto uporablja 640 × 360 izris (44,4 % pikslov prvotnega 960 × 540), cilj 30 FPS in 60 simulacijskih korakov/s. V meniju ali premoru izberi **60 FPS · Gladko** za polno ločljivost. Statična tla, ovire in meni se predizrišejo v pomožno platno; v hitrem načinu so delci, sledi, svetlobni učinki in prekrivanje enakih zvokov omejeni. V vodoravnem načinu sta večji palici v spodnjih kotih, med igro je HUD skrčen; nastavitve so dostopne med premorom. Leva palica omogoča analogno hitrost. **AUTO** je izbirna pomoč, ki strelja na najbližjega vidnega nasprotnika, ko je strel pripravljen; ne strelja skozi zidove. Ročno merjenje ima prednost. Auto se izklopi ob premoru, prehodu, rotaciji ali ponovnem začetku. Privzeta pravila in hitrost projektilov so nespremenjeni.

### Ležeči prikaz iz začetnega zaslona

Na iPhonu odpri naslov igre v Safariju, izberi Dodaj na začetni zaslon in Odpri kot spletno aplikacijo, nato zaženi ikono v ležečem položaju. Med igranjem se HUD in premor združita v eno vrstico; opozorilo o fullscreen ne zmanjšuje več arene. Če je zaznan samostojni prikaz, je gumb Fullscreen skrit. Logično razmerje 16 : 9 in varni robovi ostanejo. Kontrole so delno prosojne v spodnjih kotih. Za lokalni strežnik mora računalnik ostati vklopljen. Ne gre za popolno offline PWA.

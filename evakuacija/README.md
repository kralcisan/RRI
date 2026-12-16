# Last One Alive · Evakuacija

Nik Kralj · RRI · pot A, nadgradnja skupne osnove LAB08

Pobegni iz petih sektorjev. Med potjo izberi štiri nadgradnje in na ploščadi preživi do prihoda helikopterja. Rezultat in pridobljene sposobnosti se ohranijo med sektorji. Po porazu ali zmagi z R začneš v skladišču.

## Zagon v Windows

Razširi ZIP in ob nameščenem Pythonu 3 dvoklikni ZAZENI.bat. Če uporabljaš PowerShell, v mapi evakuacija izvedi

    python zagon.py

Zaganjalnik odpre brskalnik. Strežnik ustaviš s Ctrl+C. Uporablja standardno knjižnico in lokalni naslov [127.0.0.1:8176](http://127.0.0.1:8176/). Če je priključek zaseden, izbere prostega in ga izpiše. Rekord je vezan na brskalnik, profil in naslov s priključkom. V zasebnem načinu ali pri drugem naslovu morda ne bo prikazan. Med igro ne potrebuješ interneta.

## Fullscreen in telefon

Na računalniku klikni **Fullscreen** ali F; Esc zapre celozaslonski način. Na telefonu se platno prilagodi vsemu razpoložljivemu prostoru v obeh orientacijah. Kamera sledi igralcu in zlata puščica kaže cilj zunaj kadra. Povleci kjerkoli po areni za premik (AUTO), ali uporabi plavajoči palici: leva za premik, desna za ročno merjenje. AUTO je privzeto vključen na telefonu in lahko ga izklopiš. Sprint je preklop, POBERI/UPORABI/ODLOŽI je kontekstni gumb. Premor in nastavitve so nad platnom. Samostojna spletna aplikacija ni obvezna; iOS lahko omeji pravi fullscreen. Logična arena ostaja 960 × 540.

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

Izhodišče so [Nikova igra](https://github.com/kralcisan/RRI/commit/df5de4186c0ae97c93b8179e41f0a83c72b99e81), [gradiva predmeta](https://github.com/rpritr/RRI) in LAB08. Iz laboratorijske osnove ostajajo gibanje, trki, projektili in sledenje. Novost projekta so prenos baterij z omejitvijo sprinta, spreminjanje nalog in okolja, izbira sposobnosti in pogoj za evakuacijo. AI je pomagal pri zasnovi, izvedbi, sredstvih, preizkusih in dokumentaciji. Dokumentirani prispevki, napake in razmejitev AI pomoči so v [refleksiji](AI-REFLEKSIJA.md) in [razvojnem dnevniku](NAPAKE-IN-PRISPEVEK.md).

- config.js in world.js določata podatke in trenutno stanje.
- game.js vodi zanko, prehode, poraz, zmago in rekord.
- mission.js in upgrades.js obdelata naloge in nadgradnje.
- player.js, input.js, collision.js, bullets.js in enemies.js skrbijo za gibanje, dogodke, trke, strele in nasprotnike. Projektil preveri celotno pot koraka (sweepAabb), ne le končnega pravokotnika. Oddaljene entitete izloči hiter široki preizkus.
- mobile.js skrbi za merilo prikaza, fullscreen, virtualni palici in gumbe na dotik.
- render.js, monsters.js, effects.js in audio.js skrbijo za grafiko, animacije in zvok.

Grafika in sintetizirani zvoki so pripravljeni posebej za igro. Nova sredstva vključujejo SVG baterije, osem učinkov WAV, pet skladb OGG in grafiko Canvas, izdelane s pomočjo AI. CC0 1.0 je predlog, ne že potrjena licenca; potrditev je odprta. Izvor in status dovoljenj sta v [VIRI.md](assets/VIRI.md). Zombiji ne iščejo poti okoli zidov in se lahko prekrivajo. Igra podpira tipkovnico, miško in upravljanje na dotik; uporabnik je potrdil sprejemljiv mobilni prikaz na svojem telefonu; objektivne meritve in širša združljivost niso potrjene. Shranjuje se le rekord, ne napredek kampanje. Na računalniku je dt omejen na 0,05 s. Na telefonu je logika ločena od izrisa, z omejenim dohitevanjem največ šestih korakov, zato se pri daljših zastojih lahko čas še vedno upočasni. Ločeni rezultati osebnega preizkusa na Windows in poslušanja na predstavitvenem računalniku niso zabeleženi.

[GDD](GDD.md) · [Testi](TESTI.md) · [Zagovor](ZAGOVOR.md) · [AI-refleksija](AI-REFLEKSIJA.md) · [Poročilo o skladnosti](SKLADNOST.md)

Zagovori so po potrditvi študenta zaključeni. Refleksija loči dokumentirane predloge, preizkuse in AI posege; dodatni osebni programski posegi niso posebej potrjeni. Pred oddajo preveri dovoljenja za sredstva in dejanska navodila učilnice. Oddaja še ni potrjena.


## Aktualna mobilna prenova

Platno zapolni vidni prostor v varnih robovih, kamera sledi igralcu z ohranjenimi proporci in HUD je na platnu. AUTO je privzet in ohrani izbiro med sektorji ter po premoru; ročni strel ima prednost, zidovi še vedno ustavijo projektil. Izbirni nastavitvi izrisa: varčen (do približno 480.000 pikslov) in kakovosten (do približno milijon). Izris poteka z requestAnimationFrame brez omejitve na 30 FPS; logika ostaja 60 korakov/s z omejenim dohitevanjem. Pošasti imajo predizrisane poze, statična arena ostane predpomnjena. Web Audio dekodira osem kratkih učinkov enkrat; največ osem sočasnih glasov in minimalni razmik za ponovitve. Če Web Audio ni na voljo, se uporabi HTMLAudio. Glasba ostaja en HTMLAudio predvajalnik z izvirnimi skladbami, desktop ohranja obstoječi zvočni način.

[Test mobilne logike](tests/mobile.html). Prejšnje meritve so zgodovinske. Nova serija: 870 regresijskih, 46 mobilnih, štiri uspešne kampanje, en časovni preizkus in osem preverjanj zvočnega modula v simuliranem okolju. Uporabnik je naknadno potrdil, da mu je popravljeni mobilni prikaz všeč; izmerjena FPS in zvočna zakasnitev nista potrjena. Za zagon na telefonu uporabi python zagon.py --lan in odpri lokalni naslov. Po posodobitvi zapri in ponovno odpri stran oziroma spletno aplikacijo.

## Popravek zagona mobilnega prikaza

Če se po nadgradnji prikaže prazen zaslon, ponovno zaženi `python zagon.py --lan` in odpri novi naslov iz izpisa, ki se konča z `/mobile5/`. Tako tudi vsi relativni JS moduli dobijo svež URL in se izognemo mešanju predhodne različice iz predpomnilnika. Enotna mobilna CSS postavitev uporablja eksplicitne robove in polno velikost platna. Zagonski zaslon se skrije šele po prvem uspešnem izrisu; v primeru napake izpiše sporočilo. Na šolskem strežniku še vedno deluje običajni index.html; `/mobile5/` je lokalni alias zaganjalnika.

Na računalniku so med igranjem isti kratki sprotni napotki tudi v prosojnem pasu znotraj arene. Mobilna veja izrisa pri tej spremembi ni bila spremenjena.

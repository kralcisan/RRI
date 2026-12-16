# Od skupne arene do lastne igre

**Zgodovinski načrt prehoda iz LAB08.** Projekt je izveden, zagovori zaključeni po potrditvi študenta; spodnji predlogi opisujejo načrtovanje, ne dodatnih obveznosti ali že izvedenih osebnih preizkusov.

Po [briefu](https://github.com/rpritr/RRI/blob/main/projekt/BRIEF.md) sta možna nadgradnja z novo osrednjo zamislijo in nova igra v Canvasu. Izbrana je pot A: nadgradnja skupne baze. V projektu Evakuacija prenašaš baterije, priklapljaš naprave in pobegneš skozi pet sektorjev do helikopterja. Ohranjeni so loop, input, trki in entitete. Uporabnik je zahteval nadgradnjo obstoječe igre namesto V2 in predlagal naslednje stopnje po odprtju vrat. To je dokumentirana utemeljitev poti A.

## Pregled pred začetkom

| Področje | Kaj obstaja | Kaj še manjka |
|---|---|---|
| Igriv krog | Meni, valovi, poraz, ponovitev | Lasten cilj in preizkus razumljivosti pri sošolcu |
| Tehnika | loop, vhod, stanja, AABB, entitete, HUD | Razložiti kodo in izvesti osebne spremembe |
| Zasnova | GDD opisuje LAB08 | Določiti lastno pravilo, zmago in obseg |
| Grafika in zvok | Canvas riše oblike | Vsaj en sprite ali zvok v assets/ z virom in licenco |
| Predstavitev | Zagon, omejitve, testi | Lastna refleksija, čista zgodovina dela in demo |

## Tri možnosti

| Ideja | Kaj se mora igralec odločiti | Poseg in težavnost |
|---|---|---|
| Evakuacija | Ali ponese baterijo skozi nevaren prehod ali jo odloži za sprint? | En predmet, cilj in stanje prenašanja. Srednja. |
| Hrup | Ali zdaj sproži strel in s tem privabi bližnje zombije ali se tiho umakne? | Polmer zvoka, zadnja slišana točka in čas iskanja. Srednje visoka. |
| Svetlobna zavetišča | Kdaj zapustiti varen krog, ki se bo kmalu ugasnil? | Menjava območja po času, razdalja in opozorilo pred menjavo. Nižja. |

## Priporočilo za prototip

V eni areni preneseš baterijo do izhoda, preden te dosežejo zombiji. Med prenašanjem izgubiš sprint. Če jo odložiš, se lahko rešiš, a se moraš vrniti ponjo.

| Vhod | Pravilo | Povratna informacija |
|---|---|---|
| WASD | Premik med zidovi | Premik lika |
| E ob bateriji | Preklop iz tal v roke | Ikona nad likom |
| Shift med nošenjem | Hitrost ostane osnovna | Prečrtan simbol sprinta |
| E med nošenjem | Predmet ostane na trenutnem mestu | Ikona na tleh |
| Prekrivanje z izhodom med nošenjem | Uspeh | Zaslon zmage in R |
| Stik pri zadnjih 5 HP | Poraz | Obstoječi GAME_OVER |

Ponovno uporabi game.loop, input.bindControls, collision.aabbOverlap in moveWithWalls ter enemies.updateEnemy. V world dodaj položaj izhoda in baterije. V player preveri pogoj za sprint, v render prikaži cilj. V resetGame ponastavi tudi prenašanje. Za prvi prototip zadošča en val brez naslednjega. Preveri, da igralec brez baterije ne zmaga in da po R baterija ne ostane v rokah.

## Štirje mejniki

1. **Načrt.** Določi ciljno sejo, potrdi pravila v tabeli, vriši izhod in primerjaj poti. Posodobi GDD. Izloči inventar in dodatne arene.
2. **Igrivi prototip.** S pravokotniki izvedi eno dostavo, poraz in ponovitev. Sošolec naj brez razlage pokaže, kako pride do izhoda. Če cilj ni jasen, popravi namig.
3. **Grafika in zvok.** Nariši lastni PNG baterije in posnemi kratek zvok povezave. Shrani v assets/, navedi avtorja, vir in dejansko licenco v README in GDD §10. Zvok naj se zažene po uporabniškem vhodu. Ohrani tudi vidni odziv.
4. **Demo in dokumentacija.** Preveri zagon na drugem računalniku, git status in povezave. Označi novo delo v README, uskladi GDD in napiši pol do eno stran o predlogih AI, svojih spremembah in razumevanju. Za 6 minut pripravi minuto uvoda, tri minute igranja in dve minuti razlage pogoja za dostavo.

[Mejniki](https://github.com/rpritr/RRI/blob/main/projekt/MEJNIKI.md) · [Merila](https://github.com/rpritr/RRI/blob/main/projekt/OCENJEVANJE.md). Pri ocenjevanju imajo veliko težo igrivost, tehnika in zagovor. Vse opisane nadgradnje so predlogi za naslednjo fazo.

# Predstavitev v šestih minutah

**Status (16. 12. 2026): zagovor zaključen po potrditvi študenta.** Spodaj je ohranjeno učno gradivo, ne zapis dejanskega poteka ali ocene.

| Čas | Kaj pokažeš | Ključna misel |
|---|---|---|
| 0:00–0:40 | Naslov in cilj | V skladišču priklopi tri baterije; nato prečkaj še štiri sektorje in pobegni s helikopterjem. Tovor omeji sprint. |
| 0:40–1:40 | Enter, Shift, E in ponovno Shift | Primerjaj gibanje s tovorom in brez njega. Odloži baterijo in jo poberi nazaj. |
| 1:40–2:30 | Priklop pri vratih | Po eni sekundi stopi iz območja. Pokaži, da čas izgine, baterija pa ostane. Nato dokončaj priklop. |
| 2:30–3:20 | Prehod in nadgradnja | Po tretji bateriji stopi skozi vrata. Izberi sposobnost in pokaži drugačen cilj v laboratoriju. |
| 3:20–4:40 | [mission.js](js/mission.js) | Razloži zakaj se ob odhodu čas ponastavi in kako sta ločena odklep in izhod. |
| 4:40–5:20 | [game.js](js/game.js) | Pokaži dt, premor, pogoj za Varuha ter razliko med enterSector in resetGame. |
| 5:20–6:00 | Osebna sprememba, test in vir sredstva | Pokaži dejanski lastni git diff ali commit, rezultat testa in izvor sredstva; status licence navedi po VIRI.md. Zaključi z omejitvijo sledenja ob zidovih. |

## Vprašanja za vajo

1. **Kaj je tvoja projektna novost glede na LAB08?** Cilj ni le preživetje: v petih sektorjih izpolniš različne naloge, izbereš štiri nadgradnje in na koncu premagaš Varuha ter počakaš na helikopter. Tovor začasno izključi sprint, priklop pa zahteva odločitev med vztrajanjem in umikom.
2. **Zakaj E sproži dejanje samo enkrat?** [input.js](js/input.js) zavrne ponovljene dogodke keydown z e.repeat. V nasprotnem primeru bi pritisk sproti preklapljal med pobiranjem in odlaganjem.
3. **Kje je baterija med prenosom?** interact odstrani element s tal in nastavi carrying. V prvem sektorju mora biti število baterij na tleh + 1 ob nošenju + dostavljene vedno 3.
4. **Zakaj predmet ob odlaganju ne konča v steni?** Širok je 28 px, igralec 32 px. Odmik po 2 px ga postavi v igralčev prosti pravokotnik.
5. **Kdaj je priklop oziroma izhod veljaven?** Za priklop AABB zahteva pozitivno prekrivanje z območjem vrat. Za prehod atExit zahteva povsem odprta vrata, igralčev desni rob največ 3 px od roba arene ali bližje ter celotno višino igralca znotraj odprtine.
6. **Kje je sprint omejen?** [player.js](js/player.js) uporabi množilnik 2 samo, če je pritisnjen Shift in carrying ni nastavljen.
7. **Zakaj priklop traja tri sekunde tudi pri drugem FPS?** Prišteva se dt. Pri 60 FPS je to približno 180 korakov, pri 30 FPS 90. Pri počasnejšem delovanju omejitev dt prepreči velike preskoke.
8. **Zakaj prišteješ 1e-9?** Pri seštevanju delov sekunde lahko nastane zelo majhna napaka zapisa. Toleranca prepreči dodaten korak tik pod pragom.
9. **Kaj ima prednost pri zadnji dostavi?** Najprej iztek časa, nato škoda ob stiku, nato updateDelivery. Če čas poteče v istem koraku, je rezultat poraz. Tretji priklop odpre vrata prvega sektorja. Zmaga sledi šele ob izhodu po prihodu helikopterja in porazu Varuha.
10. **Zakaj ostajanje pri izhodu ne prinaša dodatnih točk?** Po priklopu se carrying izključi. Naslednji klic brez baterije konča obdelavo pred prištevanjem.
11. **Kaj naredi premor?** update se takoj vrne. Čas in priklop ostaneta nespremenjena, draw pa riše napis. clearInput počisti tipke in miško.
12. **Kako dokažeš, da ponovitev deluje?** V [testu](tests/check.js) pokaži dvajset ponovitev in preverjanje začetnega vala, HP, števila baterij in stanja nošenja.
13. **Kako deluje zvok?** [audio.js](js/audio.js) ustvari predvajalnike za osem učinkov WAV in en predvajalnik, ki zamenja skladbo OGG ob vstopu v sektor (pet skladb). Za strel, zadetek in poraz izmenjuje po tri predvajalnike, da se učinki lahko prekrivajo. Zavrnitev predvajanja ne ustavi igre.
14. **Kako bi spremenil trajanje?** V [config.js](js/config.js) spremeni CONNECT_TIME, uskladi navodila ter preveri korak tik pred in ob pragu. Pokaži rezultat, ne le spremembe številke.

Če demonstracija ne steče, najprej preveri način zagona prek HTTP in konzolo. Za predstavitev naj bo na voljo tudi sveže razpakirana kopija.

15. **Kako se pošast premika?** updateEnemy izmeri dejanski premik po preverjanju sten in z njim poveča fazo koraka. drawMonster uporabi sinus faze za nasprotno premikanje nog in rok, grafiko pa obrne glede na položaj igralca.
16. **Zakaj so učinki ločeni od trkov?** Delci živijo kratek čas v svojem seznamu. Ob izteku se izbrišejo in ne spreminjajo HP ali rezultata.

17. **Zakaj tri ponudbe nikoli niso enake?** offerPerks izloči pridobljene sposobnosti in vsako izbrano odstrani iz začasnega seznama. Pred četrto izbiro so na voljo še štiri.
18. **Zakaj preboj dvakrat ne zadene iste tarče?** Vsak projektil hrani seznam že zadetih objektov. Pri naslednjem trku jih preskoči. sweepAabb preveri celoten premik, zadetke razvrsti po času prekrivanja in ustavi projektil ob zidu. Tako dve tarči lahko zadene tudi v istem koraku.
19. **Kako deluje tema?** Čez areno narišem radialni preliv okoli igralca, po vsakem releju se polmer poveča za 35 px. Naslednji cilj označim nad prelivom. Nad prelivom je tudi merilnik priklopa; vsak rele zahteva pet sekund.
20. **Kaj se prenese v naslednji sektor?** Rezultat, nadgradnje in HP z dodatkom do 10. Nova postavitev, nasprotniki, časovnik in predmeti se nastavijo znova.
21. **Zakaj prihod helikopterja še ni dovolj?** Oba pogoja morata veljati hkrati. Čas na ploščadi je vsaj 90 s in Varuh je premagan. Šele nato se odpre izhod.
22. **Kaj se zgodi ob ponovnem zagonu?** R izbriše napredek in nadgradnje. Najvišji rezultat ostane pod ključem loa.campaign.best v brskalniku.

23. **Kako je igra uravnotežena?** Začetni val elektrarne je manjši in odmaknjen od prvega releja, na ploščadi pridejo redkejše okrepitve, Varuh ima 60 HP, regeneracija pa povrne 2 HP na 10 s. Osnovna pravila, časovne omejitve in pogoj za zmago so ostali enaki. Primerjavo štirih avtomatskih strategij glej v TESTI.md.
24. **Kako je optimiziran trk?** Najprej primerjam meje celotnega premika z mejami tarče. Če se ne prekrivajo, izračun časa trka ni potreben. Rezultat natančnega preizkusa je ohranjen.

Za spremembo v živo spremeni trajanje zagona generatorja v sectors v config.js, nato pokaži razliko med garažo in elektrarno. Če spremembo obdržiš, popravi namig in časovne preizkuse.

## Priprava pred predstavitvijo

Šestminutni načrt je predloga, ne dokaz opravljenega zagovora. Na predstavitvenem računalniku osebno zaženi igro in preizkusi prvi sektor, prehod ter izbrano nadgradnjo. Če vseh treh baterij ne dostaviš v načrtovanem času, prilagodi pot ali skrajšaj razlago, ne prikazuj avtomatiziranega testa kot svojega igranja. Dopolni [osebno refleksijo](AI-REFLEKSIJA.md) in [preizkus na Windows](TESTI.md).

## Naknadna prilagoditev po zaključenem zagovoru

Po uporabnikovi potrditvi, da so zagovori zaključeni, sta dodana fullscreen in dotik. mobile.js izračuna prikaz 16:9 brez spremembe logičnih koordinat, loči prijema virtualnih palic in počisti vhod ob premoru. Prava mobilna združljivost se potrdi z osebnim testom.

Aktualno: mobilni prikaz uporablja odzivno kamero, zaslonski HUD in Web Audio učinke; uporabnik je po popravku potrdil sprejemljiv prikaz. Namizni napotki so dodani naknadno brez mobilnih sprememb.

# Predstavitev v šestih minutah

| Čas | Kaj pokažeš | Ključna misel |
|---|---|---|
| 0:00–0:40 | Naslov in cilj | Sektor 07 potrebuje tri baterije. Igralec izbira med hitrostjo in dostavo. |
| 0:40–1:40 | Enter, Shift, E in ponovno Shift | Primerjaj gibanje s tovorom in brez njega. Odloži baterijo in jo poberi nazaj. |
| 1:40–2:30 | Priklop pri vratih | Po eni sekundi stopi iz območja. Pokaži, da čas izgine, baterija pa ostane. Nato dokončaj priklop. |
| 2:30–3:20 | Preostali bateriji in konec | Uporabi sredinski prehod. Ob porazu pokaži razlog in R. Pri zmagi pokaži rezultat. |
| 3:20–4:40 | [mission.js](js/mission.js) | Razloži interact in updateDelivery ter zakaj točke dobimo samo enkrat. |
| 4:40–5:20 | [game.js](js/game.js) | Pokaži dt, vrstni red poraza in zmage ter resetGame. |
| 5:20–6:00 | Osebna sprememba, test in vir sredstva | Pokaži dejanski git diff ali svoj commit. Zaključi z omejitvijo sledenja ob zidovih. |

## Vprašanja za vajo

1. **Kaj je tvoja projektna novost glede na LAB08?** Cilj določa dostava. Tovor začasno izključi sprint, pri vratih pa se moraš odločiti, ali boš vztrajal ali se umaknil.
2. **Zakaj E sproži dejanje samo enkrat?** [input.js](js/input.js) zavrne ponovljene dogodke keydown z e.repeat. V nasprotnem primeru bi pritisk sproti preklapljal med pobiranjem in odlaganjem.
3. **Kje je baterija med prenosom?** interact odstrani element s tal in nastavi carrying. Število na tleh + 1 ob nošenju + dostavljene mora biti vedno 3.
4. **Zakaj predmet ob odlaganju ne konča v steni?** Širok je 28 px, igralec 32 px. Odmik po 2 px ga postavi v igralčev prosti pravokotnik.
5. **Kdaj je stik z izhodom veljaven?** aabbOverlap zahteva pozitivno prekrivanje na obeh oseh. Sam dotik robov ne zadostuje.
6. **Kje je sprint omejen?** [player.js](js/player.js) uporabi množilnik 2 samo, če je pritisnjen Shift in carrying ni nastavljen.
7. **Zakaj priklop traja tri sekunde tudi pri drugem FPS?** Prišteva se dt. Pri 60 FPS je to približno 180 korakov, pri 30 FPS 90. Pri počasnejšem delovanju omejitev dt prepreči velike preskoke.
8. **Zakaj prišteješ 1e-9?** Pri seštevanju delov sekunde lahko nastane zelo majhna napaka zapisa. Toleranca prepreči dodaten korak tik pod pragom.
9. **Kaj ima prednost pri zadnji dostavi?** Najprej iztek časa, nato škoda ob stiku, nato updateDelivery. Če čas poteče v istem koraku, je rezultat poraz.
10. **Zakaj ostajanje pri izhodu ne prinaša dodatnih točk?** Po priklopu se carrying izključi. Naslednji klic brez baterije konča obdelavo pred prištevanjem.
11. **Kaj naredi premor?** update se takoj vrne. Čas in priklop ostaneta nespremenjena, draw pa riše napis. clearInput počisti tipke in miško.
12. **Kako dokažeš, da ponovitev deluje?** V [testu](tests/check.js) pokaži dvajset ponovitev in preverjanje začetnega vala, HP, števila baterij in stanja nošenja.
13. **Kako deluje zvok?** [audio.js](js/audio.js) ustvari predvajalnike za sedem učinkov in glasbo. Za strel, zadetek in poraz izmenjuje po tri predvajalnike, da se učinki lahko prekrivajo. Zavrnitev predvajanja ne ustavi igre.
14. **Kako bi spremenil trajanje?** V [config.js](js/config.js) spremeni CONNECT_TIME, uskladi navodila ter preveri korak tik pred in ob pragu. Pokaži rezultat, ne le spremembe številke.

Če demonstracija ne steče, najprej preveri način zagona prek HTTP in konzolo. Za predstavitev naj bo na voljo tudi sveže razpakirana kopija.

15. **Kako se pošast premika?** updateEnemy izmeri dejanski premik po preverjanju sten in z njim poveča fazo koraka. drawMonster uporabi sinus faze za nasprotno premikanje nog in rok, grafiko pa obrne glede na položaj igralca.
16. **Zakaj so učinki ločeni od trkov?** Delci živijo kratek čas v svojem seznamu. Ob izteku se izbrišejo in ne spreminjajo HP ali rezultata.

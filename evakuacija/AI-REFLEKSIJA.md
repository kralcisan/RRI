# AI-refleksija · Last One Alive – Evakuacija

Nik Kralj · RRI · 16. 12. 2026

## Izhodišče in odločitev

Projekt nadgrajuje laboratorijsko osnovo LAB08: premikanje, časovna zanka, trki, projektili, zdravje in sledenje nasprotnikov. AI je predlagal mehaniko evakuacije s prenosom baterije in časovnim priklopom. Uporabnik je zahteval, da se nadgradi ista igra, ne izdela ločena V2. Predlagal je napredovanje po odprtju vrat, izrazitejše pošasti, glasbo in zvočne učinke. Iz tega je nastala kampanja s petimi sektorji in izbiro nadgradenj.

## AI, napake in uporabnikova presoja

AI je pomagal pri zasnovi, implementaciji, grafiki, sintezi zvoka, testih in dokumentaciji. Pri stabilizaciji je popravil zvezne trke projektilov, časovne pragove, vhod, rekord in prehode; pri uravnoteženju je prilagodil elektrarno in ploščad. Uporabnik je zahteval uskladitev dokumentacije s profesorjevimi navodili. V prvih mobilnih različicah je izpostavil zatikanje, premajhno igralno površino in nepraktične kontrole. Poslal je posnetke zaslona ter povezavi do dveh delujočih referenčnih iger iz učilnice. Na tej podlagi je AI prenovil mobilni prikaz, kamero, HUD, plavajoče kontrole, AUTO in Web Audio za učinke. Po prenovi je uporabnik prijavil prazen zaslon in napako 404. AI je dodal zagonsko diagnostiko, enotno postavitev in lokalni naslov za sveže nalaganje. Natančen vzrok prvotnega praznega zaslona ni bil dokazan. Uporabnik je nato potrdil, da mu je prikaz všeč, in zahteval enake sprotne napotke tudi na računalniku, brez spreminjanja telefonske različice.

## Razumevanje in omejitve

Baterija spremeni pogoj za sprint; ob odlaganju se možnost sprinta vrne. Čas priklopa se sešteva le ob veljavnem prekrivanju z območjem cilja; ob prekinitvi se ponastavi. Projektil se preverja vzdolž celotnega koraka, zato ni dovolj preveriti le končnega položaja. Kamera na telefonu spremeni prikaz, ne koordinat trkov. Zvočni učinki so preddekodirani in omejeni po pogostosti, glasba ostaja ločen predvajalnik. Simulirani testi so pomagali preveriti pravila, vendar niso nadomestili dejanskega igranja na telefonu.

## Razmejitev prispevkov

Dokumentirani prispevek študenta je usmerjanje razvoja, izbira izboljšav, praktično preverjanje dostopa in mobilnega prikaza, poročanje o napakah, primerjava z referenčnima igrama in potrditev sprejemljivega mobilnega prikaza. AI je izvedel programske popravke in avtomatizirane preizkuse. Za večje projektne AI sklope niso posebej potrjeni samostojni posegi v kodo, osebni rezultati vseh poskusov ali lastni commiti; ne pripisujemo jih študentu. Študent je potrdil, da so vsi zagovori zaključeni. Natančno trajanje predstavitve, ocena, meritev FPS in zvočne zakasnitve niso zabeleženi. Referenčni igri sta bili vir tehničnih zamisli za mobilni prikaz, ne vir kopirane kode ali sredstev.

Oblikovano s pomočjo AI iz dokumentiranega razvojnega poteka in uporabnikovih dejanskih odzivov. Podrobnejši pregled: [NAPAKE-IN-PRISPEVEK.md](NAPAKE-IN-PRISPEVEK.md). Tehnični dokazi: [TESTI.md](TESTI.md). Zaključena administrativna priprava ne pomeni potrditve licence ali že izvedene oddaje v Arnes.

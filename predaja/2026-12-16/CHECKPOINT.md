# Aktualizacija – vsebinska revizija GDD

16. 12. 2026 · Oddajni commit ac8019f051d8fefe707a3907d467fd1410bc614e.

Na izrecno zahtevo uporabnika so dokončani vsi GDD LAB03–08 in projektni GDD po 14 poglavjih P16. Vsak laboratorijski ZIP ima samostojni docs/moj-GDD.md, repozitorijske kopije so oddaje/teden_N/docs/moj-GDD.md, korenski docs/moj-GDD.md je enak LAB08. Projektni evakuacija/GDD.md opisuje dejanske sektorje in končno namizno/mobilno izvedbo. Datum LAB03 28. 10. 2026 (df5de41), LAB04–08 dokumentirani skupni izvoz 15. 12. 2026 (c7321c2); posamični datumi izvedbe niso potrjeni, datum revizije 16. 12. 2026. Nobeno osebno delo ni izmišljeno. LAB01 in LAB02 nespremenjena. V sedmih ZIP-ih spremenjen le GDD, ostali lokalni zapisi identični. Ponovno prebranih vseh devet ZIP-ov: SHA256 9/9 PASS, GDD v sedmih arhivih je identičen repozitorijski kopiji in ima vseh 14 poglavij. Celotna igralna koda, testi, zaganjalnik in sredstva nespremenjeni. Vsi zagovori zaključeni po potrditvi študenta. Oddaja Arnes še ni potrjena. Uporabi aktualni manifest ucilnica/SHA256.txt in nove ZIP-e; starejši podatki pod črto so zgodovina.

---

# Aktualni status predaje – končna administrativna priprava

16. 12. 2026 · Oddajni commit c0d458e15f270eb1662411f740f3c23ec7bd3d1a.

**Vsi zagovori laboratorijskih vaj in projekta so zaključeni po potrditvi študenta.** Oddaja v Arnes še ni potrjena. Aktualni paketi so vseh devet ZIP-ov v ucilnica/; odgovori in AI-refleksije so usklajeni in vključeni v vsak LAB paket. Prvotni refleksiji LAB01/LAB02 ostaneta. Projekt vključuje dnevnik NAPAKE-IN-PRISPEVEK.md in razmejitev AI pomoči ter dokumentiranih uporabnikovih predlogov in mobilnega preizkusa. Uporabnik je sprejel trenutni mobilni prikaz; igralna koda, testi, zaganjalnik in sredstva so nespremenjeni glede na 3ee7727. Noben samostojni poseg ali osebni rezultat ni izmišljen.

Preverjanje: 9/9 SHA256, 204/204 CRC32 vnosov, 200 datotek, varne poti in dokumentacija v arhivih. Projektni ZIP: 47 datotek, 672002 bajtov, SHA256 f6acf58f8f8fb135f91dacb54472dfac30a51c9b451ee01f2393dbf147e36a7e. Manifest je ucilnica/SHA256.txt; poročilo je ucilnica/REVIZIJA-ODDAJ.md. Končna priprava ne podeli licence ali potrdi neodvisnega preizkusa sošolca in ne pomeni že izvedene oddaje. Ne nadaljuj starih simulacij zagovorov in ne spreminjaj igralne kode.

Naslednji korak: prenesi aktualno oddajno vejo z git pull --ff-only, preveri SHA256 in dejanska navodila/rok učilnice, naloži devet ZIP-ov ter shrani potrdilo oddaje. Starejši zapisi pod črto so zgodovina in ne veljajo kot aktualen seznam obveznosti.

---

# CHECKPOINT – RRI

Datum 16. 12. 2026. Zadnji preverjeni izhodiščni commit 0545d6c17abb1ccb7ee2bf2916c12275003e809f.

## Opravljeno

1. Dokumentacija projekta usklajena (9f6b3bb).
2. Regresijski popravki (9343811): swept AABB, vrstni red zadetkov, časovniki, vhod, rekord.
3. Uravnoteženje (618f134): 44/48 avtomatskih kampanj uspešnih proti 19/48 pred posegom; 87 preverjanj ×10 = 870 PASS. Štiri neuspešne kampanje strategije mobility na ploščadi.
4. Skladnost (f3ed23e): 16 polno, 4 delno, 1 odprto od 21 združenih zahtev, ni profesorjeva ocena.
5. Revizija devetih oddaj (0545d6c17abb1ccb7ee2bf2916c12275003e809f): preverjeni arhivi, CRC32 in SHA256, 184 datotek skupaj; 24/24 laboratorijskih simulacij, 108/108 kumulativnih skupin. Končni LAB08 runner od vala 2, nagrade 10/15/30, val 7 s 710 točkami v simulaciji. Projektni ZIP nespremenjen.
6. Priprava zagovorov: učni načrt, razlage, praktični poskusi in vprašanja. LAB01+02 že opravljena po izjavi uporabnika. Simulacija LAB03+04 zaključena približno 8/10, brez praktičnega dela. Game loop 8, dt 9, state 7, začetni čas 10, AABB 8, resolve 8, smer trka 8, clamp za ponovitev. Ocene so učne, ne uradne. LAB05+06, LAB07+08, projekt še niso opravljeni v simulaciji.
7. Dodani osnutki AI_refleksija.md in odgovori.md za tedne 3–8. Pri LAB03 uporabnik razume dt in inicializacijo; pri LAB04 detect/resolve, vendar ponovi osi in clamp. Poskus s spremembo 0,05 -> 0,03 še ni izveden oziroma potrjen.

## Odprto

- Osebni preizkusi in samostojne spremembe v vseh tednih 3–8; najprej LAB03.
- Projektna osebna refleksija po večjih AI sklopih, osebni Windows in avdio test, test pri sošolcu, dejanski zagovor, potrditev pravic/licenc sredstev, oddaja Arnes.
- Končne osebne refleksije še niso vključene v ZIP-e. Devet ZIP-ov in manifest ostanejo identični izhodišču. Ne oddajaj osnutkov kot potrjenega osebnega dela.
- Ne pripisuj AI-commitov študentu. Qt WebEngine zgodovinski testi in izolirane simulacije niso novi osebni preizkusi.
- Humanizer skill v trenutnem seznamu ni na voljo; naravna jezikovna ureditev je možna brez prikrivanja AI pomoči.

## Pomembne poti in nastavitve

Repozitorij kralcisan/RRI, oddaje-rri-2026, projekt evakuacija/. Profesor rpritr/RRI main 76c09719a856bc741ef0cddfcb5aaf1b3561ced0. Ne spreminjaj profesorjevega repozitorija. Predhodni predaja/Last-One-Alive-LAB08.zip ni merodajen za oddajo; uporabi ucilnica/RRI-LAB08.zip. Za ukaze npm/npx v PowerShellu brez .cmd.

Zagon laboratorija iz razpakiranega LAB0X: python -m http.server 8080 --bind 127.0.0.1; /starter/ in /tests/check.html. Projekt: cd evakuacija; python zagon.py; privzeto 127.0.0.1:8176. Preveri izpis vrat. V projektu /tests/check.html in /tests/campaign.html?seed=1&strategy=balanced.


## Aktualizacija po zagovorih in mobilni nadgradnji

Uporabnik je potrdil, da so vsi zagovori vaj in projektne igre zaključeni. Ne nadaljuj simulacij zagovora kot obveznosti. Ostaja oddaja v spletno učilnico. Na uporabnikovo zahtevo je bila po zagovorih dodana prilagoditev projekta na fullscreen in telefon: 15 modulov, dve virtualni palici, sprint in E, začetek/premor/nadaljevanje/ponovni poskus brez tipkovnice, izbira nadgradenj na dotik, odzivna arena z ohranjenimi logičnimi koordinatami 960 × 540, zagon z python zagon.py --lan. Aktualni oddajni commit e9d6d3bdc9ea910fcd9d8af2b58cc6005df07e32. Projektni ZIP posodobljen, 46 datotek, SHA256 4a630f40baa566e2326e903d41b8cbab1583d9b267fee83fd23bc1fce3d86b98. Osem laboratorijskih ZIP-ov je nespremenjenih. Izolirani testi: 870/870 obstoječih, 22/22 mobilnih, 4/4 kampanje seme 1; fizični test telefona in fullscreen ni potrjen. Odgovori in ločene refleksije v predajni veji ostanejo ohranjeni kot predhodno pripravljeni osnutki, niso vključeni v laboratorijske ZIP-e. Za dokončno oddajo upoštevaj dejanska navodila učilnice. Ta aktualizacija ima prednost pred starejšim načrtom zagovorov in opisom ZIP-a zgoraj.


## Aktualizacija: optimizacija za telefon

Uporabnik je potrdil, da lokalni LAN dostop deluje, vendar je igra na telefonu počasna. Zato je mobilni način optimiziran: privzeto 640 × 360 s ciljem 30 FPS, ločena simulacija 60 korakov/s, predizrisana arena in meni, lažji učinki, kompaktni HUD, večji analogni palici ter izbirna pomoč AUTO (najbližja vidna tarča brez streljanja skozi zid, privzeto izklopljena). V premoru je mogoče preklopiti na 60 FPS in polno ločljivost. Desktop ostane 960 × 540; osnovna pravila, pet sektorjev in osem laboratorijskih ZIP-ov nespremenjeni. Oddajni commit 5033fb85a97214602110ea031ae84156f4bc4872, projektni ZIP 46 datotek, 648341 bajtov, SHA256 2808a581f356c1d7420a5c5def7dc3a1ad48e97e353dd19727a45a84ba9ed501. Simulirano: 870/870 regresijskih, 34/34 mobilnih, 4/4 kampanje, pravilna mobilna časovna zanka. Dejanski FPS in občutek na fizičnem telefonu po optimizaciji še nista potrjena. Za naslednji korak naj uporabnik osveži obstoječo lokalno vejo in ponovno odpre LAN igro. Ta zapis ima prednost pred prejšnjimi podatki o ZIP-u.


## Aktualizacija: kompaktna ležeča postavitev

Uporabnik je poslal posnetek igre, odprte kot samostojna spletna aplikacija. Arena je bila kljub temu premajhna zaradi dveh vrstic HUD in opozorila fullscreen. V oddajni različici a4bfabc3f99f61067b89e7595fbc768dbe016b21 je dodana kompaktna ležeča CSS mreža z eno vrstico HUD/premor, skritim opozorilom med igranjem, zaznavo samostojnega prikaza in prosojnejšimi palicami. Razmerje 16:9, varni robovi, logična arena ter predhodne optimizacije ostanejo. Mobilna navodila uporabljajo UPORABI namesto tipke E. ZIP: 46 datotek, 652830 bajtov, SHA256 d1a9e6c298183c6c643f6741068ade7ef4132efffcd45ef40282b4015e3fbce8. Šest posodobljenih vnosov preverjenih po bajtih in CRC32. Vaje nespremenjene. Prikaz po dopolnitvi na fizičnem iPhonu še ni potrjen; prejšnji rezultati simulacij niso nova serija testov. Naslednji korak: git pull, zapri in ponovno odpri spletno aplikacijo, preveri velikost arene. Ta zapis ima prednost pred prejšnjimi podatki o ZIP-u.


## Aktualizacija: celovita mobilna prenova (16. 12. 2026)

Po analizi javne kode referenčnih iger Bat Invasion in Survival: The Final Wave je uporabnik zahteval prenovo. Aktualni oddajni commit 7157baaab5d6beed74d8c6801a6a6e9ed6cd644c. Mobilni viewport zapolni varno vidno območje v obeh orientacijah, kamera sledi igralcu z nespremenjenimi logičnimi koordinatami 960 × 540; HUD in indikator cilja sta na platnu. Plavajoča palica, AUTO privzeto z možnostjo izklopa, ročna palica in kontekstna interakcija. rAF brez prisilne omejitve 30 FPS, 60 simulacijskih korakov/s, predizrisane poze pošasti in omejitev pikslov. Web Audio za osem učinkov, meja osem glasov in rezervni HTMLAudio; glasba ostaja en HTMLAudio predvajalnik. Desktop in pet sektorjev ohranjeni. Simulirano: 870 regresijskih, 46 mobilnih, 4 kampanje WON, 1 časovni in 8 zvočnih preverjanj. Fizični iPhone, dejanski FPS in zvočna zakasnitev še niso preverjeni. ZIP: 46 datotek, 672099 bajtov, SHA256 7aaf29b1eb2bee33973de259192523e5afd3a4fc2fdd35e24c442b8bd8c24777. 17 spremenjenih vnosov preverjenih po bajtih in CRC32, 33 ostalih ohranjenih. Vaje nespremenjene. Naslednji korak: git pull --ff-only na obstoječi veji, python zagon.py --lan, ponovno odpri igro na telefonu in testiraj obe orientaciji, AUTO in zvok. Ta zapis nadomešča starejše podatke o mobilni postavitvi in ZIP-u.


## Aktualizacija: popravek praznega mobilnega zaslona

Uporabnik po celoviti prenovi poroča, da se nič ne prikaže. Natančen vzrok na fizični napravi ni potrjen. Aktualni oddajni commit 4553fef933ebd9ce267b93c5b6bd6dfa2fc2959d. Odstranjene stare prekrivajoče mobilne CSS postavitve, eksplicitni robovi in polno platno, rezervna velikost viewporta, zagonski prikaz z izpisom napake in lokalni alias /mobile5/ za sveže URL-je vseh relativnih modulov. Običajni index.html ostaja vstop za šolski strežnik. Ponovno 5/5 simulacij zagona in prvih igralnih sličic, 870/870 regresijskih, 46/46 mobilnih preverjanj in 4/4 kampanje WON. Fizični Safari še nepreverjen. ZIP: 46 datotek, 668611 bajtov, SHA256 eaa9bbdec37196d5ca599505aa3614acf6b1873833ff99726c2a32d426fa1e8c. Uporabnik naj po git pull in python zagon.py --lan odpre izpisani naslov /mobile5/. Če se prikaže napaka, naj pošlje točen izpis. Ta zapis nadomesti prejšnje podatke o ZIP-u.


## Aktualizacija: namizni napotki

Uporabnik je potrdil, da mu je trenutni mobilni prikaz všeč, in izrecno zahteval, da ga ne spreminjamo. Na namizju je dodan samo prosojen pas s kratkimi napotki na dnu arene, ki uporablja že obstoječi mobileHint(). Prikazan je samo v PLAYING in samo v namizni veji izrisa. Mobilna veja izrisa in vse druge igralne datoteke so nespremenjene. 19/19 ciljnih simuliranih preverjanj, ne fizični preizkus brskalnika. Aktualni oddajni commit 3ee7727ab2c459e3d7255b3b2c7a18252df30059. ZIP: 46 datotek, 669427 bajtov, SHA256 a38cc26856ad024efa7b6f448c96ee994a94c77d8cf1e4e13eb76825db846e3d. Laboratorijski ZIP-i ostanejo nespremenjeni.

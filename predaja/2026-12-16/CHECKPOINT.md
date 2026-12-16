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

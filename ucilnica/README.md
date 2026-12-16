# RRI · Last One Alive — paketi za oddajo

Nik Kralj · 8 laboratorijskih vaj in projektna igra.

Razširi posamezni ZIP, odpri README v mapi LAB0X oziroma evakuacija in sledi navodilom. Paketi so samostojni. Za preverjanje integritete uporabi Get-FileHash *.zip -Algorithm SHA256 in primerjaj z [SHA256.txt](SHA256.txt).

| Prenos | Vsebina |
|---|---|
| [RRI-LAB01.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB01.zip) | Začetna igra in GDD |
| [RRI-LAB02.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB02.zip) | Premikanje in sprint |
| [RRI-LAB03.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB03.zip) | Zanka in stanja |
| [RRI-LAB04.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB04.zip) | Trki in ovire |
| [RRI-LAB05.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB05.zip) | Projektili in miška |
| [RRI-LAB06.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB06.zip) | Zdravje in restart |
| [RRI-LAB07.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB07.zip) | Valovi in točke |
| [RRI-LAB08.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-LAB08.zip) | Seek, trije tipi in skupna baza |
| [RRI-PROJEKT-Evakuacija.zip](https://github.com/kralcisan/RRI/raw/refs/heads/oddaje-rri-2026/ucilnica/RRI-PROJEKT-Evakuacija.zip) | Projekt Evakuacija · pet sektorjev |

[Končno poročilo o reviziji vseh oddaj](REVIZIJA-ODDAJ.md) · [Poročilo skladnosti projekta](../evakuacija/SKLADNOST.md) · [Izvorna koda LAB08](../starter/) · [Projekt](../evakuacija/) · [Zagovori](../ZAGOVOR.md).

Aktualni paketi so preverjeni glede celovitosti, lokalnih odvisnosti in simuliranih testov. Ponovno dejansko testiranje na Windows, osebne dopolnitve, potrditev licence projekta in oddaja v Arnes ostajajo odprti. ZIP je posnetek in se po urejanju kode ne osveži samodejno.


16. 12. 2026: uporabnik je potrdil zaključene zagovore. Projektni ZIP je naknadno osvežen zaradi fullscreena in dotika; 46 datotek, nov SHA256 v manifestu. Laboratorijski ZIP-i ostajajo identični. Mobilni zagon: `python zagon.py --lan` v mapi evakuacija, isti zasebni Wi-Fi. Simulirani testi so uspešni; fizični preizkus telefona še ni potrjen. Oddaja Arnes ostaja odprta.


16. 12. 2026: po odzivu uporabnika o zatikanju dodan optimiziran mobilni izris (privzeto 640 × 360, cilj 30 FPS, simulacija 60 korakov/s), kompaktni HUD, analogno gibanje in izbirno merjenje AUTO. Aktualni projektni ZIP ima 46 datotek in novo kontrolno vsoto v manifestu. Osem laboratorijskih ZIP-ov je nespremenjenih. Nov fizični preizkus telefona še ni potrjen.


Dopolnitev po mobilnem posnetku: kompaktna ležeča postavitev z eno vrstico HUD/premor, skritim opozorilom in zaznavo samostojne spletne aplikacije. Projektni ZIP posodobljen, 46 datotek; fizični preizkus nove postavitve še ni potrjen.


Aktualni projektni paket (16. 12. 2026): celovita mobilna prenova z odzivno kamero, HUD na platnu, plavajočimi palicami, privzetim AUTO, rAF brez omejitve 30 FPS in Web Audio učinki. Desktop in pet sektorjev ohranjeni. 46 datotek; fizični test telefona še ni potrjen. Laboratorijski ZIP-i ostanejo nespremenjeni.

Popravek mobilnega zagona: enotna CSS postavitev, vidna diagnostika, nov lokalni URL /mobile5/. Dejanski vzrok praznega zaslona še ni potrjen na telefonu. ZIP posodobljen.

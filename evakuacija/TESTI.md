# Preverjanje projekta · 15. 12. 2026

Zaženi igro po [navodilih](README.md). Odpri naslov ob besedi Testi ali pri ročnem zagonu [tests/check.html](http://127.0.0.1:8080/tests/check.html). Pričakovanih je 28 oznak PASS in konec DONE. Test odpre svojo igro v okvirju in uporablja nadzorovane časovne korake. Ob FAIL preveri besedilo in konzolo. Med testom naj bo zavihek v ospredju.

| Preizkus | Rezultat | Kaj je bilo preverjeno |
|---|---|---|
| Nalaganje | PASS | HTML, CSS, JS, SVG, štirje WAV prek HTTP, brez nepričakovanih napak JS |
| Meni in vhod | PASS | Enter, M, E izven predmeta, izbira in odlaganje, preklop sprinta |
| Priklop | PASS | Brez baterije ni napredka. Ob odhodu ali odlaganju se prekine. Pri 179 korakih s 60 FPS še ni priklopa, pri 180 je. |
| Premor | PASS | Zamrznjen čas in napredek, E ne odloži baterije, blur počisti tipke |
| Konci | PASS | Zmaga po tretjem priklopu, poraz ob izteku in ob 0 HP, iztek ima prednost |
| Nova seja | PASS | R po zmagi in porazu, 20 ponovitev brez podedovanega tovora |
| Celotna pot | PASS | Trije zaporedni preizkusi z običajnimi dogodki tipkovnice in miške. Vsi so dosegli WON s 570 točkami po 23,25 s simuliranega časa. |
| Zvok | PASS | Nenemi PCM vzorci 22.050 Hz v vseh štirih datotekah in preklop M |
| Slušni preizkus | BLOCKED | Okolje nima zvočne naprave. Na predstavitvenem računalniku preveri glasnost ob prevzemu in priklopu. |
| Windows | NOT RUN | Zagon z ZAZENI.bat in samodejno odpiranje privzetega brskalnika v Windows še nista preverjena. Pythonov strežnik je bil preverjen posebej v Linuxu. |
| Osebna izkušnja | NOT RUN | Čas avtomatskega igralca ne pove, kako težka je igra začetniku. |

## Kaj je test dejansko naredil

Qt WebEngine je izrisal igro prek lokalnega strežnika. Posamezni preizkusi namenoma nastavijo položaj in čas ter pri merjenju praga ustavijo sovražnike. Zaključni preizkus po resetGame uporablja običajne vhode in update(1/60), brez dodeljevanja točk ali HP. Igralec meri v najbližjega zombija, zato rezultat ni zagotovljen pri ročnem igranju. Paket zdravja je na naključnem mestu.

Pri prvem preizkusu praga je bil lik pred tretjim priklopom izpostavljen stikom. Zato sta meritev praga in nevarnost zdaj ločeni. Pri prvem preizkusu poti sta oviri pustili premalo prostora za zanesljiv prehod po sredini. Sprememba njunih mer v config.js je omogočila uspešno ponovitev.

## Osebni preizkus za oddajo

Na drugem računalniku zaženi projekt, predvajaj zvok, preklopi zavihek med priklopom in naredi dva poskusa z različnima potema. Zapiši brskalnik, čas, rezultat in eno stvar, ki bi jo spremenil. Rezultate vnesi v AI-REFLEKSIJA.md.

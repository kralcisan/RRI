# Uporaba AI in samostojno delo

## Preverljivi potek

Izhodišče je bila obstoječa igra Last One Alive. V Nikovem GDD in prejšnjih oddajah so že opisani gibanje s 320 px/s, dvojni sprint, zdravilni paket, točke in valovi. Laboratorijska osnova je bila pred tem dopolnjena s pomočjo AI.

Za projekt je AI predlagal evakuacijo in pripravil delujoč prototip. Povezal je prevzem baterije s pogojem za sprint, dodal merjenje neprekinjenega časa priklopa in ločena konca igre. Pripravil je tudi grafiko, zvoke, avtomatizirane preizkuse in osnutek dokumentacije. Med preizkusom se je samodejni igralec zataknil ob steni. AI je razširil prehod in preizkus ponovil. Tega popravka ne pripiši sebi.

## Osebna dopolnitev pred oddajo

**Status: ni še potrjena.** Spodnja polja niso dokaz opravljenega samostojnega dela. Izpolni jih po dejanskem preizkusu in spremembi; teh odgovorov AI ne sme izpolniti namesto študenta.

Profesor pričakuje, da večje predloge sam preizkusiš, spremeniš in razložiš. Spodnje vaje so možnosti. Vpiši dejanski rezultat tudi takrat, ko spremembo zavrneš. Če jo obdržiš, uskladi kodo, GDD in teste.

| Področje | Poskus | Moj poseg in razlog | Kaj sem opazil |
|---|---|---|---|
| Prenašanje | Primerjaj osnovno hitrost s 85 % hitrosti med nošenjem v player.js. | ___ | ___ |
| Priklop | V config.js preizkusi CONNECT_TIME 4. Prilagodi preizkus praga in navodilo v meniju. | ___ | ___ |
| Napredovanje | Spremeni položaj ene baterije v CELLS. Preveri zidove in posodobi pot v testu. | ___ | ___ |
| Odziv | Izberi lastno opozorilo pred iztekom in prilagodi hud v render.js. | ___ | ___ |

**S svojimi besedami** napiši približno pol strani. Kdaj si med igro odložil baterijo in zakaj? Kaj je predlagal AI in kaj si dejansko spremenil? Katero trditev si preveril v kodi? Kako si ugotovil, da en predmet ne more dvakrat povečati rezultata? Kateri del lahko razložiš brez zapiskov?

Moj zapis ___

Datum in identifikator lastnega commita ___

Grafika in zvok · Na uporabnikovo pobudo je AI pripravil izvirno glasbo in zvoke, videz pošasti, animacije, vizualne odzive in pripadajoče teste. Osebni preizkus za dopolnitev — primerjaj glasnost glasbe pri 0,32 in 0,18 ter zapiši, pri kateri bolje razločiš zadetek od poraza pošasti. Moja ugotovitev ___

Razširitev kampanje · AI je pripravil pet sektorjev, nadgradnje, šefa, glasbo in preizkus poti. Po svojem igranju dopolni, katero sposobnost si izbral in zakaj. Primerjaj dve nastavitvi `seconds` za generatorje v `sectors` v `config.js`, preizkusi spremenjeno lego ovire in izmeri vpliv na pot. Zapiši, katere predloge si ohranil, kaj si sam spremenil ter kako si spremembo preveril. Moj zapis ___

# Uporaba AI in samostojno delo

## Preverljivi potek

Izhodišče je bila obstoječa igra Last One Alive. V Nikovem GDD in prejšnjih oddajah so že opisani gibanje s 320 px/s, dvojni sprint, zdravilni paket, točke in valovi. Laboratorijska osnova je bila pred tem dopolnjena s pomočjo AI.

Za projekt je AI predlagal evakuacijo in pripravil delujoč prototip. Povezal je prevzem baterije s pogojem za sprint, dodal merjenje neprekinjenega časa priklopa in ločena konca igre. Pripravil je tudi grafiko, zvoke, avtomatizirane preizkuse in osnutek dokumentacije. Med preizkusom se je samodejni igralec zataknil ob steni. AI je razširil prehod in preizkus ponovil. Tega popravka ne pripiši sebi.

## Nadaljnja AI pomoč (16. 12. 2026)

AI je izvedel dokumentacijsko uskladitev (9f6b3bb), tehnične regresijske popravke (9343811) ter uravnoteženje in optimizacijo (618f134). Uvedel je zvezne trke projektilov, popravke časovnih pragov in vhoda, validacijo rekorda, bolj uravnoteženo elektrarno in ploščad ter široki preizkus trkov. AI je izvedel simulacije in pripravil poročilo o skladnosti. To so AI-podprti posegi, ne dokaz osebnega programiranja študenta. Uporabnik je usmerjal razvoj (grafika, zvok, nadaljnji sektorji in stabilizacija); samostojne spremembe v kodi ostajajo nepotrjene.

## Osebna dopolnitev pred oddajo

**Status: ni še potrjena.** Spodnja polja niso dokaz opravljenega samostojnega dela. Izpolni jih po dejanskem preizkusu in spremembi; teh odgovorov AI ne sme izpolniti namesto študenta.

Profesor zahteva cikel generate → run → understand → change → test → explain. Za vsak večji AI kos sam spremeni vsaj eno vedenje, preveri posledice in zapiši razlago. To ni izpolnjeno zgolj z AI-commitom ali kopiranjem spodnjih predlogov. Spodnje vaje so možnosti. Vpiši dejanski rezultat tudi takrat, ko spremembo zavrneš. Če jo obdržiš, uskladi kodo, GDD in teste.

| Področje | Poskus | Moj poseg in razlog | Kaj sem opazil |
|---|---|---|---|
| Prenašanje | Primerjaj osnovno hitrost s 85 % hitrosti med nošenjem v player.js. | ___ | ___ |
| Priklop | V config.js preizkusi CONNECT_TIME 4. Prilagodi preizkus praga in navodilo v meniju. | ___ | ___ |
| Napredovanje | Spremeni položaj ene baterije v CELLS. Preveri zidove in posodobi pot v testu. | ___ | ___ |
| Odziv | Izberi lastno opozorilo pred iztekom in prilagodi hud v render.js. | ___ | ___ |

**S svojimi besedami** napiši približno pol strani. Kdaj si med igro odložil baterijo in zakaj? Kaj je predlagal AI in kaj si dejansko spremenil? Katero trditev si preveril v kodi? Kako si ugotovil, da en predmet ne more dvakrat povečati rezultata? Kateri del lahko razložiš brez zapiskov?

Moj zapis ___

Datum in identifikator lastnega commita ___

### Evidenca večjih AI sklopov (izpolni po lastnem delu)

| Sklop | Datoteke | Lastna sprememba, test, razlaga in commit |
|---|---|---|
| Gibanje, baterija in priklop | player.js, mission.js, config.js | ___ |
| Kampanja, izbira in Varuh | game.js, enemies.js, upgrades.js | ___ |
| Grafika, HUD in zvok | render.js, effects.js, audio.js | ___ |
| Projektili in stabilizacija | collision.js, bullets.js, input.js | ___ |
| Uravnoteženje in optimizacija | config.js, enemies.js, collision.js | ___ |

Za vsak sklop navedi: kaj je AI predlagal, kaj si sam zagnal in razumel, kaj si dejansko spremenil, pričakovani in opaženi rezultat testa, zakaj deluje ter identifikator commita. Izpolni le resnične ugotovitve. Če določenega sklopa še ne znaš razložiti, ga označi kot odprtega.

Grafika in zvok · Na uporabnikovo pobudo je AI pripravil izvirno glasbo in zvoke, videz pošasti, animacije, vizualne odzive in pripadajoče teste. Osebni preizkus za dopolnitev — primerjaj glasnost glasbe pri 0,32 in 0,18 ter zapiši, pri kateri bolje razločiš zadetek od poraza pošasti. Moja ugotovitev ___

Razširitev kampanje · AI je pripravil pet sektorjev, nadgradnje, šefa, glasbo in preizkus poti. Po svojem igranju dopolni, katero sposobnost si izbral in zakaj. Primerjaj dve nastavitvi `seconds` za generatorje v `sectors` v `config.js`, preizkusi spremenjeno lego ovire in izmeri vpliv na pot. Zapiši, katere predloge si ohranil, kaj si sam spremenil ter kako si spremembo preveril. Moj zapis ___

## Dodatek po zagovoru

Uporabnik je potrdil zaključene zagovore vaj in projekta ter zahteval fullscreen in mobilno upravljanje. AI je pripravil prilagoditev prikaza, virtualnih palic in lokalnega zaganjalnika. To je AI-podprta dodatna sprememba, ne potrjeno samostojno delo. Osebni preizkus na telefonu: ___ (dopolni po dejanskem igranju).

Uporabnik je potrdil, da je igro odprl na telefonu, a je poročal o zatikanju in neprilagojenem videzu. AI je nato pripravil mobilno optimizacijo in izbirno pomoč pri merjenju. Osebni preizkus po optimizaciji in dejanska izboljšava FPS še nista potrjena.

Po primerjavi javno dostopnih referenčnih iger Bat Invasion in Survival: The Final Wave je uporabnik zahteval celovito mobilno prenovo. AI je implementiral lastno kamero, zaslonski HUD, plavajoče kontrole, AUTO, predizrisane poze in Web Audio za učinke. Koda ali grafika referenčnih iger ni kopirana. Osebni preizkus po tej prenovi še ni potrjen.

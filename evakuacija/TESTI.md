# Preverjanje kampanje · 15. 12. 2026

Zaženi python zagon.py. Na izpisanem naslovu odpri [preizkus pravil](tests/check.html) in [preizkus poti](tests/campaign.html). Uporabljata samostojno igro v okvirju, nadzorovane časovne korake in ločen ključ rekorda. Zavihek pusti v ospredju.

## Rezultati v Qt WebEngine

| Sklop | Stanje | Kaj je bilo preverjeno |
|---|---|---|
| Pravila | PASS | 70 preverjanj in DONE, vključno s premorom, poškodbo, časom, 20 ponovitvami in začetnim paketom |
| Prehodi | PASS | Po tretji bateriji igra ostane aktivna, prehod zahteva izhod. Štirikrat po tri različne možnosti. Izbira s tipko in klikom. |
| Cilji | PASS | Kartice, prekinjen zagon, trije generatorji, zavrnjen napačen rele, vsi štirje releji |
| Finale | PASS | Pojav Varuha, krog, umik, zavrnjen izhod ob živem šefu, zadetek, izhod in rekord v localStorage |
| Nadgradnje | PASS | Vseh sedem učinkov, ločeni tarči, oklep, obnova in ponastavitev |
| Kampanja | PASS | Avtomatski igralec je prešel pet sektorjev z dogodki tipkovnice in miške. Hiter uspešen poskus traja približno 183 s simulacije. |
| Predvajanje | PASS | Ločen preizkus na virtualnem izhodu je prejel dogodek playing za vseh pet skladb, alarm, strel, zadetek in poraz zombija |
| Poslušanje | BLOCKED | Okolje nima uporabnikovih zvočnikov |
| Windows in osebni občutek | NOT RUN | Preizkusi zaganjalnik, glasnost in trajanje svojih poskusov na predstavitvenem računalniku |

Preizkus pravil za posamezne robne primere nastavlja položaje, čas in HP. Test poti uporablja igralne vhode brez dodeljevanja zdravja, točk ali prehodov. Izbira nadgradenj in lega paketov sta naključni, zato avtomatski igralec lahko tudi izgubi. Ob neuspehu preveri izpis sektorja, preostalo zdravje in vzrok.

Prva pot na ploščadi se je končala s porazom po 42 s, ker sta se sprožala dva sistema za ustvarjanje nasprotnikov. Po spremembi na časovne okrepitve so uspeli trije zaporedni poskusi. Rezultat avtomatske poti ni meritev trajanja človeške igre.

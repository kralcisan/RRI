# Učni načrt RRI

Predlagani sklopi: LAB01+02 90 min (zagovor že opravljen); LAB03+04 120 min; LAB05+06 120 min; LAB07+08 120 min; projekt 180 min; ponovitev in simulacija 90 min. Skupaj 12 ur predlagane priprave.

| Teden | Glavni koncept | Osebna vaja |
|---|---|---|
| LAB03 | loop, dt, update/draw, state | max dt 0,05 -> 0,03 |
| LAB04 | AABB, detect/resolve, clamp | prva stena x=220 -> 240 |
| LAB05 | mouseOnCanvas, shoot, updateBullets | cooldown 0,2 -> 0,3 |
| LAB06 | hurtPlayer, collectPack, resetGame | hurt cooldown 1 -> 0,7 |
| LAB07 | spawnWave, score, HUD | growth 2 -> 1 |
| LAB08 | updateEnemy, KINDS, seek | runner 144 -> 160 |

Praktične vaje izvedi v začasni razpakirani kopiji. Če se pričakovanje testa spremeni, ga utemeljeno popravi; ne skrivaj regresij. Pri vsaki vaji zapiši AI pomoč, lastno spremembo, pričakovan in opažen rezultat ter razlago. Za vprašanja uporabi ZAGOVOR.md in odgovori.md pri posameznem tednu.

## Projekt

14 modulov: config/world podatki; game glavna zanka in prehodi; input tipkovnica/miška; player gibanje/HP; collision AABB/sweep; bullets projektili; enemies seek/Varuh; mission naloge in izhod; upgrades nadgradnje; render HUD/tema; monsters grafika; effects delci; audio glasba/zvok.

Pet sektorjev: skladišče 3 baterije po 3 s, laboratorij 3 kartice, garaža 3 generatorji po 6 s, elektrarna 4 releji po 5 s v zaporedju, ploščad Varuh 60 HP po 45 s in helikopter po 90 s. Prvi štirje sektorji 120 s, ploščad 150 s. Baterija izključi sprint. Štiri izbire iz sedmih perk: health +10, speed +10 %, power +1 škode, rapid 20 % krajši premor, armor −2 HP škode, regen +2 HP/10 s, pierce dve tarči. Sweep preveri pot projektila, zid pri izenačenem času prevlada, najbližji zadetek prvi. Rekord je v localStorage. Ni pathfindinga ali shranjevanja kampanje.

Samostojne vaje: nošenje pri 85 % hitrosti, generatorji 6 -> 4 s, zdravljenje med sektorji 10 -> 5 HP, perk speed +15 %, glasnost glasbe 0,32 -> 0,18, rapid faktor 0,8 -> 0,7, okrepitve 14 -> 16 s. Osebni rezultati niso potrjeni.

Zagovor 6 min: 40 s cilj, 60 s baterija/sprint, 50 s priklop, 50 s prehod/perk, 80 s mission.js, 40 s game.js, 40 s dejanska osebna sprememba, test, vir in omejitve. Več v evakuacija/ZAGOVOR.md. Pri simulaciji eno vprašanje naenkrat; realistična zahtevnost, ocena razumevanja in praktični poseg.

# Odgovori – LAB05

**Kako določim smer projektila?** Od koordinat miške odštejem središče igralca in normaliziram vektor. Pri skoraj ničelni razdalji ne ustvarim projektila. Premik je smer × hitrost × dt.

**Zakaj cooldown?** Omeji pogostost streljanja. Pri 0,2 s je teoretična frekvenca 5 strelov/s, odvisna tudi od igralnega koraka.

**Zakaj zanka od konca?** splice spremeni indekse za odstranjenim elementom. Z zanko nazaj teh elementov ne preskočim.

**Priprava na teden 6: Koliko HP izgubi igralec pri stiku vsak frejm?** Če bi izgubil 5 HP na frejm pri 60 FPS, bi teoretična škoda znašala 300 HP/s; pri 30 HP bi umrl že po šestih zadetkih. Zato je potreben hurtTimer. V LAB05 škoda še ni implementirana.

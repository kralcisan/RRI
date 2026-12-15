# LAB02 · Vhod in sprint

## Namen in zahteve

Ohraniti WASD, puščice, meje in sprint brez hitrejše diagonale.

## Izvedba in razlaga

updatePlayer prebere stanje tipk. W in gor pomenita eno smer. clearInput počisti tipke ob izgubi fokusa. Popravljen je zastarel komentar ×1,6.

Dolžina (1,1) je √2. Obe komponenti delimo z √2 in šele nato množimo s hitrostjo ter dt.

Datoteke v tej fazi vključujejo starter/js/config.js in input.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — W + desno + Shift da 32 px v 50 ms, S + A izničita premik. Po blur so tipke spuščene.

Ni časovne omejitve sprinta. To ustreza novejšemu GDD.

## Zagovor

Zakaj OR? D in desna puščica skupaj ne podvojita hitrosti.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Primerjaj 80 in 400 px/s, vrni 320. Z git diff preveri popravek komentarja.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

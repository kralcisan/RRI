# LAB06 · Zdravje in ponovni poskus

## Namen in zahteve

Omejiti škodo in zdravje ter omogočiti nov poskus.

## Izvedba in razlaga

hurtPlayer odbije 5 HP in sproži sekundo zaščite. collectPack ohrani paket pri polnem zdravju. resetGame ponastavi tudi vhod in čas zanke.

Širina je 160 × hp / maxHp. max(0, hp − 5) in min(30, hp + 5) omejita vrednost.

Datoteke v tej fazi vključujejo starter/js/config.js, world.js, player.js, input.js, game.js, render.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Paket pri 30, 28 in 18 HP, skrajšana palica, stik, premor, smrt pri 2 HP in R.

Ponastavitev celotnega vala in novih sovražnikov sledi v LAB07.

## Zagovor

Zakaj en časovnik? Zaščita velja za igralca ob vseh sočasnih stikih.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Preizkusi zaščito 0,7 s in primerjaj čas do poraza.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

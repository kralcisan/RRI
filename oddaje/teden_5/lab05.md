# LAB05 · Miška in projektili

## Namen in zahteve

Pretvoriti položaj miške in omejiti pogostost strelov.

## Izvedba in razlaga

mouseOnCanvas odšteje odmik. shoot shrani smer, updateBullets premakne kvadratke in jih odstrani od zadaj. Rob je CSS outline, zato ne spremeni mer.

x = (clientX − left) × 960 / širina. Korak je smer × 480 × dt.

Datoteke v tej fazi vključujejo starter/style.css in js/input.js, world.js, config.js, bullets.js, game.js, render.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Polovično platno na celoštevilskem odmiku, ničelna smer, središče, dvojni poskus, kratek klik, izpust zunaj ter hkratno brisanje ob steni in zunaj.

Pri zapustitvi platna med držanjem ostane zadnji cilj do spusta.

## Zagovor

Zakaj od zadaj? splice premakne višje indekse, ki smo jih že obiskali.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Spremeni premor iz 0,2 na 0,3 s in opiši razliko pri držanju miške.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

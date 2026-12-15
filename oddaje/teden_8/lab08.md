# LAB08 · Sledenje in trije tipi

## Namen in zahteve

Usmeriti vse tipe k igralcu s skupnim postopkom in preveriti stabilnost.

## Izvedba in razlaga

updateEnemy izračuna razliko središč in jo normalizira. KINDS hrani hitrost, HP, barvo in mere. Novi tipi zamenjajo del običajnih zombijev.

Korak = min(razdalja, hitrost × dt), zato cilj ni presežen. Pri enakih središčih ni deljenja z nič.

Datoteke v tej fazi vključujejo starter/index.html, starter/js/enemies.js, config.js, game.js, render.js ter popravki časovnika v bullets.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Pragova 3 in 6, tri hitrosti pri 30/60/120 FPS, stena, ničelna razdalja, poraz brez posega v HP in 10.800 korakov s premikanjem in streli.

Zombi lahko obtiči za oviro. Igralec ga lahko privabi okoli nje.

## Zagovor

Koga odstraniti prej? Bližnji hitri potrebuje le en zadetek, močni šest. Odločilna sta čas do stika in položaj.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Preizkusi hitrega pri 160 px/s. Zapiši prednost tarč, izbiro nove igre ali nadgradnje, en stavek ideje in katere module ohraniš.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

### Dodatna preverjanja celotne igre

- PASS · Pri premikanju po robu, merjenju v najbližjega zombija in sprintu v nevarnosti je avtomatski igralec brez popravljanja HP ali rezultata prišel v val 7 s 600 točkami. Prvi poskus brez sprinta se je končal v šestem valu pri 550 točkah.
- PASS · Triminutni preizkus z dejansko zanko je prikazal 10.534 sličic brez napake JavaScripta. Preprosti vzorec levo/desno je dosegel 40 točk. Za napredovanje se je treba tudi umakniti od ovire.

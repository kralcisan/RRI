# LAB03 · Zanka in premor

## Namen in zahteve

Ločiti vhod, posodobitev in risanje ter preprečiti skoke.

## Izvedba in razlaga

Listenerji beležijo vhod. loop izračuna dt, pokliče update in draw ter naroči novo sliko. V MENU in PAUSED update takoj vrne nadzor. GAME_OVER se poveže pri LAB06.

dt = min((zdaj − prej)/1000, 0,05). Prvi časovni žig je tudi izhodišče.

Datoteke v tej fazi vključujejo starter/index.html, js/game.js, world.js, input.js in render.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Meni in premor zamrzneta premik. Časovna žiga 0 in 10000 povzročita premika 0 in 16 px.

Pod 20 FPS se simulacija upočasni.

## Zagovor

Zakaj risati tudi med premorom? Tako je napis o premoru viden takoj.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Nariši zanko, preveri razlago ob kodi in preizkusi mejo 0,03. Učinek opiši v treh stavkih.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

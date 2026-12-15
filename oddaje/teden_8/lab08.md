# LAB08 · Sledenje in trije tipi

## Namen in zahteve

Usmeriti vse tipe k igralcu s skupnim postopkom in preveriti stabilnost.

## Izvedba in razlaga

updateEnemy izračuna razliko središč in jo normalizira. KINDS hrani hitrost, HP, barvo, mere in points. Novi tipi zamenjajo del običajnih zombijev.

Korak = min(razdalja, hitrost × dt), zato cilj ni presežen. Pri enakih središčih ni deljenja z nič.

Datoteke v tej fazi vključujejo starter/index.html, starter/js/enemies.js, config.js, game.js, render.js ter popravki časovnika v bullets.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**Zgodovinski PASS v Qt WebEngine (pred končno revizijo)** — Pragova 3 in 6, tri hitrosti pri 30/60/120 FPS, stena, ničelna razdalja, poraz brez posega v HP in 10.800 korakov s premikanjem in streli.

Zombi lahko obtiči za oviro. Igralec ga lahko privabi okoli nje.

## Zagovor

Koga odstraniti prej? Bližnji hitri potrebuje le en zadetek, močni šest. Odločilna sta čas do stika in položaj.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Preizkusi hitrega pri 160 px/s. Zapiši prednost tarč, izbiro nove igre ali nadgradnje, en stavek ideje in katere module ohraniš.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.

### Dodatna preverjanja celotne igre pred končno revizijo

- PASS · Pri premikanju po robu, merjenju v najbližjega zombija in sprintu v nevarnosti je avtomatski igralec brez popravljanja HP ali rezultata prišel v val 7 s 600 točkami. Prvi poskus brez sprinta se je končal v šestem valu pri 550 točkah.
- PASS · Triminutni preizkus z dejansko zanko je prikazal 10.534 sličic brez napake JavaScripta. Preprosti vzorec levo/desno je dosegel 40 točk. Za napredovanje se je treba tudi umakniti od ovire.


## Končna revizija 16. 12. 2026

Seek, trije tipi, hitri od vala 2 in močni od vala 6, nagrade 10/15/30 točk, celotna skupna baza. Izbrana projektna pot A, izvedena v ločenem projektu Evakuacija. Ohranjeni so loop, input, trki in entitete. Nagrade in pragovi so posebnost LAB08, projekt ima lastno uravnoteženje. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Osebni izid: ___; lastni commit: ___.
Tehnični preizkus končne vsebine paketa: 3 × 8 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

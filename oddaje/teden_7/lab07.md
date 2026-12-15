# LAB07 · Valovi in rezultat

## Namen in zahteve

Šteti premagane zombije, prikazati val in varno ustvariti novega.

## Izvedba in razlaga

spawnWave pregleda robove in izloči bližnje položaje. updateBullets odstrani zadetega pri 0 HP, zato ga naslednji projektil ne najde. HUD in končni zaslon bereta isti rezultat.

Število = 5 + 2 × (n − 1). Pet porazov zombijev da 50 točk.

Datoteke v tej fazi vključujejo starter/js/config.js, enemies.js, bullets.js, world.js, game.js, render.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Po treh sočasnih projektilih na vsakega od petih zombijev je rezultat 50 in val 2 vsebuje 7 zombijev. Preverjeni valovi 1–40 na štirih položajih in 20 ponovitev R.

Zelo veliki valovi lahko ponovno uporabijo isto dovolj oddaljeno mesto.

## Zagovor

Kdaj napredujemo? Ko je po zadetkih seznam prazen.

## AI in osebna dopolnitev

AI je pripravil prilagoditve, opisane zgoraj, napisal test in ta povzetek. Osebni del dopolni po svojem preizkusu. Obstoječe refleksije ostajajo ohranjene.

Preizkusi prirastek 1 namesto 2 in primerjaj šesti val.

**Dopolnim sam** — sprememba in razlog ___ / kaj sem opazil ___ / kako to razložim ___.


## Končna revizija 16. 12. 2026

Mirujoči nasprotniki, rezultat +10, val 1 ima pet in vsak naslednji dva več, HUD in reset. Seek sledi v LAB08. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Osebni izid: ___; lastni commit: ___.
Tehnični preizkus končne vsebine paketa: 3 × 7 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

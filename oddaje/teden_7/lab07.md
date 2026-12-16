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

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). AI je pomagal pri izvedbi, preizkusih in razlagi; dodatni osebni poseg in rezultat nista posebej dokumentirana.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

Mirujoči nasprotniki, rezultat +10, val 1 ima pet in vsak naslednji dva več, HUD in reset. Seek sledi v LAB08. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Dodatni osebni izid in lastni commit nista posebej potrjena.
Tehnični preizkus končne vsebine paketa: 3 × 7 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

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

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). AI je pomagal pri izvedbi, preizkusih in razlagi; dodatni osebni poseg in rezultat nista posebej dokumentirana.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

30 HP, kontakt −5 HP, 1 s zaščite, paket +5 HP, palica zdravja, GAME_OVER, R. Brez valov in seek. Mirujoči dummy je sedaj v lastnem modulu enemies.js. R znova ustvari začetnega dummyja. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Dodatni osebni izid in lastni commit nista posebej potrjena.
Tehnični preizkus končne vsebine paketa: 3 × 6 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

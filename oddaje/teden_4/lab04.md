# LAB04 · Trki in ovire

## Namen in zahteve

Narisati ovire in sovražnika ter omogočiti drsenje.

## Izvedba in razlaga

aabbOverlap zazna trk, hitsWall pregleda seznam, moveWithWalls poravna robova po X in nato Y. LAB07 nadomesti mirujočo entiteto z valom.

Levi rob A mora biti levo od desnega roba B in obratno. Enako velja za Y. Pri steni x = 220 je meja za 32 px širok lik 188.

Datoteke v tej fazi vključujejo starter/js/collision.js, config.js, player.js, world.js in render.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Po odmiku desne stene iz sredinskega prehoda delujejo štiri strani, vogal, drsenje, meji platna, začetni položaj, sprint in odmik.

Rešitev je namenjena majhnim korakom. Teleport skozi zid je mogoč pri poljubno velikem dx.

## Zagovor

Zakaj strogi neenačbi? Ob dotiku se površini še ne prekrivata.

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). AI je pomagal pri izvedbi, preizkusih in razlagi; dodatni osebni poseg in rezultat nista posebej dokumentirana.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

AABB, štiri ovire, osno razreševanje in mirujoči dummy. Brez seek, škode in strelov. Mirujoči dummy je sedaj v lastnem modulu enemies.js. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Dodatni osebni izid in lastni commit nista posebej potrjena.
Tehnični preizkus končne vsebine paketa: 3 × 4 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

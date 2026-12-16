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

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). AI je pomagal pri izvedbi, preizkusih in razlagi; dodatni osebni poseg in rezultat nista posebej dokumentirana.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

Loop, update/draw, dt največ 0,05 s, MENU/PLAYING/PAUSED, Enter/P, izguba fokusa; ohranjeno gibanje. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Dodatni osebni izid in lastni commit nista posebej potrjena.
Tehnični preizkus končne vsebine paketa: 3 × 3 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

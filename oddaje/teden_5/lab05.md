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

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). AI je pomagal pri izvedbi, preizkusih in razlagi; dodatni osebni poseg in rezultat nista posebej dokumentirana.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

Miška v koordinatah platna, strel z 480 px/s, premor 0,2 s, odstranitev na robu ali ob zidu. Dummy še ne izgublja HP. Mirujoči dummy je sedaj v lastnem modulu enemies.js. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Dodatni osebni izid in lastni commit nista posebej potrjena.
Tehnični preizkus končne vsebine paketa: 3 × 5 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

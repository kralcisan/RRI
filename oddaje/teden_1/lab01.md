# LAB01 · Začetna igra in GDD

## Namen in zahteve

Prepoznati vhod, pravilo in odziv pri vsaj štirih mehanikah ter cilj preživetja.

## Izvedba in razlaga

Izvirni GDD načrtuje gibanje, strel, škodo, valove in sprint; v tem tednu je izvedeno samo gibanje. Začetni prikaz preverjamo v funkciji draw. Poraz pri nič HP in valovi so načrt za poznejše tedne, ne del LAB01.

dt je čas med slikama v sekundah. V 0,05 s lik pri 320 px/s prepotuje 16 px.

Datoteke v tej fazi vključujejo obstoječi starter/game.js in oddaje/teden_1/moj-gdd.md (pregled brez posegov) in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — Začetek (384, 209), barva slikovne pike, D in meja x = 768.

Aktivna je prvotna skripta game.js. Zgodnje zamisli o sprintu je nadomestil GDD drugega tedna.

## Zagovor

Kaj je feedback? Krajša palica sporoči izgubo HP, odštevanje je pravilo.

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). Ohranjena je prvotna dokumentacija osebnih prilagoditev iz tega tedna.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

Premik WASD, zelena barva (zavestna mini sprememba), 320 px/s, normalizacija in robovi; brez sovražnikov. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Osebne navedbe so v prvotnih odgovorih in refleksiji.
Tehnični preizkus končne vsebine paketa: 3 × 1 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

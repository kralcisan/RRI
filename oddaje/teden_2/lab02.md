# LAB02 · Vhod in sprint

## Namen in zahteve

Ohraniti WASD, puščice, meje in sprint brez hitrejše diagonale.

## Izvedba in razlaga

updatePlayer prebere stanje tipk. W in gor pomenita eno smer. clearInput počisti tipke ob izgubi fokusa. Popravljen je zastarel komentar ×1,6.

Dolžina (1,1) je √2. Obe komponenti delimo z √2 in šele nato množimo s hitrostjo ter dt.

Datoteke v tej fazi vključujejo starter/js/config.js in input.js in ta zapis. Skupni avtomatski preizkus je v [tests/check.js](../../tests/check.js).

## Preizkus in omejitve

**PASS v Qt WebEngine** — W + desno + Shift da 32 px v 50 ms, S + A izničita premik. Po blur so tipke spuščene.

Ni časovne omejitve sprinta. To ustreza novejšemu GDD.

## Zagovor

Zakaj OR? D in desna puščica skupaj ne podvojita hitrosti.

## AI in osebni prispevek

Ločeno: [odgovori](odgovori.md) in [AI-refleksija](AI_refleksija.md). Ohranjena je prvotna dokumentacija osebnih prilagoditev iz tega tedna.

Študent je potrdil, da je zagovor zaključen. Predhodni tehnični testi niso dokaz osebnega preizkusa.

## Končna revizija 16. 12. 2026

Modularni premik: WASD, puščice, Shift ×2, 320/640 px/s, robovi. Brez ovir, strelov ali sovražnikov. Starejši PASS zapisi so zgodovinski. AI-podprta revizija ne nadomešča osebne spremembe, razlage ali novega preizkusa v pravem brskalniku. Osebne navedbe so v prvotnih odgovorih in refleksiji.
Tehnični preizkus končne vsebine paketa: 3 × 2 kumulativnih skupin PASS in DONE v izoliranem JS okolju z nadomestnimi dogodki/Canvas (semena 1–3). To ni nov preizkus v pravem brskalniku.

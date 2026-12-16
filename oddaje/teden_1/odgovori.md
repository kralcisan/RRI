dt (delta time) je čas v sekundah od od prejšne sličice. dt množimo s hitrostjo, da dobimo premik igralca in zagotovimo hitrost gibanja neodvisno od FPS. 
Barvo igralca sem spremenil v zeleno in hitrost nastavil na 320 pik na sekundo, zato se igralec premika hitreje.

**Priprava na teden 2:** Podatki o sovražniku (x, y, w, h) bi bili v objektu entitete, na primer v seznamu `world.enemies`. Modul `enemies.js` bi entitete ustvarjal in posodabljal, `render.js` pa bi podatke samo prebral in narisal.

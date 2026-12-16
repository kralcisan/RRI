# Odgovori – LAB03

**Zakaj draw najprej počisti platno?** Da odstrani prejšnje izrise in igralec za seboj ne pušča sledi.

**Kje se obravnava input?** Listenerji v input.js hranijo stanje tipk zunaj zanke, updatePlayer pa ga prebere.

**Kaj je dt?** Čas med sličicama v sekundah. Razliko časovnih žigov delimo s 1000, ker je hitrost v px/s. Omejitev na 0,05 prepreči velike preskoke; pri zelo nizkem FPS se simulacija upočasni.

**Zakaj lastTime = null?** Prvi klic nastavi prejšnji čas na trenutnega, zato je dt = 0. Tudi timestamp 0 je veljaven.

**Zakaj draw med pavzo?** Update ob stanju, ki ni PLAYING, takoj vrne nadzor. Draw še vedno prikaže zamrznjen svet in napis.

**Priprava na teden 4: Kje preveriti trk z oviro?** Po premiku po posamezni osi. Najprej X, nato Y; ob trku popravim položaj po blokirani osi. Tako je mogoče drsenje ob steni.

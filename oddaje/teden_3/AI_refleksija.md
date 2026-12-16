# AI refleksija – LAB03

**Osnutek za osebno potrditev (16. 12. 2026).** Jezikovno oblikovano s pomočjo AI; ne predstavlja potrjenega samostojnega preizkusa.

AI je pomagal razložiti loop in dt ter urediti ločitev update/draw in stanja igre. Med simulacijo zagovora sem pravilno pojasnil razliko časovnih žigov, omejitev dt in zakaj je prvi dt enak 0. Pri stanju sem moral dopolniti pomen return. Razlaga kode: razlika časovnih žigov je v ms, po deljenju s 1000 je dt v sekundah; meja 0,05 prepreči prevelik korak. Pri majhnem FPS simulacija lahko zaostaja za realnim časom.

Predlagan osebni poskus: v game.js omejitev 0,05 -> 0,03, nato test. Pri 320 px/s je pričakovani največji premik 9,6 namesto 16 px. Poskus še ni potrjen.

## Moja dopolnitev po dejanskem preizkusu

- Kaj sem sam spremenil in zakaj: ___
- Kaj sem preveril v kodi in kaj sem opazil: ___
- Kaj sem obdržal oziroma vrnil: ___
- Rezultat testa in morebitni lastni commit: ___

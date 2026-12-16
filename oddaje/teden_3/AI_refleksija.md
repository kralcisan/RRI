# AI refleksija – LAB03

**Zaključni zapis (16. 12. 2026).** Oblikovan s pomočjo AI iz dejanske kode, dokumentacije in dosedanjega pogovora. Študent je potrdil zaključene zagovore vseh vaj. To ni dokaz samostojnega programiranja ali posebej opravljenega poskusa.

AI je pomagal razložiti loop in dt ter urediti ločitev update/draw in stanja igre. Med simulacijo zagovora sem pravilno pojasnil razliko časovnih žigov, omejitev dt in zakaj je prvi dt enak 0. Pri stanju sem moral dopolniti pomen return. Razlaga kode: razlika časovnih žigov je v ms, po deljenju s 1000 je dt v sekundah; meja 0,05 prepreči prevelik korak. Pri majhnem FPS simulacija lahko zaostaja za realnim časom.

Primer možne spremembe (ni izvedena v tej oddaji): v game.js omejitev 0,05 -> 0,03, nato test. Pri 320 px/s je pričakovani največji premik 9,6 namesto 16 px. Dejanski rezultat tega dodatnega poskusa ni zabeležen; oddajna koda ohranja obstoječe vrednosti.

## Razmejitev prispevka

AI je pomagal pri izvedbi, tehničnih preverjanjih in dokumentaciji. Samostojna sprememba, osebni rezultat dodatnega poskusa in identifikator lastnega commita za ta teden niso posebej potrjeni. Predlagani poskus je razlaga pričakovanega učinka, ne zapis izmerjenega rezultata. Zagovor je po potrditvi študenta zaključen.

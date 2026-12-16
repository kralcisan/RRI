# Odgovori – LAB08

**Kako deluje seek?** Razliko središč nasprotnika in igralca normaliziram. Korak je min(razdalja, hitrost × dt), premik gre skozi moveWithWalls. Pri ničelni razdalji ni deljenja z nič.

**Omejitev?** Ni pathfindinga, zato se lahko nasprotnik zatakne ob zidu.

**Koga premagam prej?** Hitrega, kadar je blizu, saj hitro pride do mene in ima 1 HP. Sicer odločata čas do stika in položaj.

## Prehod v projekt

1. **Nadgradnja ali nova igra?** Izbrana je pot A, nadgradnja obstoječe igre.
2. **Ideja:** Igralec preživi napade zombijev, opravlja naloge v petih sektorjih in na koncu pobegne s helikopterjem.
3. **Kaj ohranim?** Loop, dt, input, trke, streljanje, HP, entitete in seek; nova pravila nadgradijo obstoječo osnovo.

Osebno utemeljitev izbire in opažanja pri preizkusu dopolni študent.

# Odgovori – LAB04

**Kaj preverja AABB?** Axis-Aligned Bounding Box je pravokotnik, poravnan z osema. aabbOverlap vrne true le, če se pravokotnika prekrivata po X in Y. Sam dotik robov vrne false.

**Detect vs. resolve:** Detect pomeni zaznavanje, resolve razreševanje trka. aabbOverlap in hitsWall samo preverita prekrivanje. moveWithWalls ob trku popravi položaj igralca. Osi se obravnavata ločeno, zato igralec lahko drsi ob zidu.

**Primer:** Pri zidu x=220, w=60 in igralcu w=32 je meja z leve 188, z desne 280. clampToCanvas omeji položaj na 0..928 in 0..508 pri platnu 960 × 540.

**Priprava na teden 5: Kako dobimo koordinate miške glede na canvas?** Z getBoundingClientRect dobim položaj in prikazano velikost canvasa. Od clientX in clientY odštejem left in top ter pomnožim z razmerjem dejanske in prikazane velikosti.

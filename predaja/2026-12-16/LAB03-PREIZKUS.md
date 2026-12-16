# LAB03 – osebni preizkus

Iz korena repozitorija v PowerShellu:

    $zip = Resolve-Path ".\ucilnica\RRI-LAB03.zip"
    $dest = Join-Path $env:TEMP ("RRI-LAB03-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
    Expand-Archive -Path $zip -DestinationPath $dest
    Set-Location "$dest\LAB03"
    code .
    python -m http.server 8080 --bind 127.0.0.1

Če python ni na voljo, poskusi py. Če 8080 ni prost, uporabi drug port. Ctrl+C ustavi strežnik.

1. Odpri http://127.0.0.1:8080/starter/ in http://127.0.0.1:8080/tests/check.html. Prvotni test pričakovano LAB01–03 PASS in DONE. Potrdi dejanski izpis.
2. V VS Code odpri starter/js/game.js. Spremeni dt = Math.min(dt, 0.05); v dt = Math.min(dt, 0.03); in popravi komentar 0,03 s (30 ms). Shrani.
3. Preizkusi Enter, WASD, Shift, P, izgubo fokusa približno 10 s in vrnitev. V običajnem delovanju pri 60 FPS pričakujemo enako hitrost. Pri počasnem izrisu se simulacija prej upočasni. Pri 320 px/s je največji premik 9,6 namesto 16 px; pri sprintu 19,2 namesto 32 px.
4. Osveži prvotni test. Pričakovan FAIL max dt, ker je test zapisal fiksni rezultat 480.
5. V tests/check.js spremeni samo pričakovani rezultat testa frame(10000);check(p.x===480,'max dt'); v frame(10000);check(near(p.x,473.6),'max dt');. Začetni x=464 in 320 × 0,03 = 9,6. near že obstaja. Ostalih testov ne spreminjaj brez razloga. Osveži test in zapiši rezultat.
6. Pošlji dejanski izpis pred spremembo, po spremembi in po prilagoditvi testa; opiši opažanje in odločitev, ali spremembo obdržiš. Nato dokončaj oddaje/teden_3/AI_refleksija.md in odgovori.md. Poskus je v začasni kopiji, ne v oddajnem ZIP-u.

Profesor zahteva vrstično AI razlago loopa, lastno preverjanje/korekcijo in spremembo z razlago v treh stavkih. Iz simulacije je že razvidno razumevanje dt in inicializacije. Ne označi osebnega testa kot opravljenega pred potrditvijo.

# Razvojni dnevnik · napake, predlogi in popravki

Datum: 16. 12. 2026. Evidenca temelji na dejanskih zahtevah, povratnih informacijah in zabeleženih AI posegih. Ni dnevnik izmišljenih osebnih commitov.

| Pomanjkljivost ali napaka | Pobuda / ugotovitev | Popravek in avtorstvo |
|---|---|---|
| Razvoj ločene V2 | Uporabnik je zahteval nadgradnjo obstoječe igre. | AI je nadaljeval isto igro. |
| Premalo izraziti učinki in nasprotniki | Uporabnik je predlagal glasbo, strele, zvok poraza pošasti in bolj prepoznaven videz. | AI je pripravil grafiko, animacije in sintetizirane zvoke. |
| Premalo razgibano napredovanje | Uporabnik je predlagal nove stopnje po odprtju vrat. | AI je razširil kampanjo na pet sektorjev. |
| Nedosledna dokumentacija | Uporabnik je zahteval pregled profesorjevih smernic in odpravo neskladij. | AI je uskladil dokumentacijo in pakete. |
| Projektili lahko preskočijo tanko oviro; napake pri pragovih, rekordu in vhodu | AI tehnična revizija | Zvezni trki, popravki časovnih pragov in vhoda, validacija rekorda (9343811). |
| Pretežka poznejša sektorja | AI simulacije: 19/48 zmag pred uravnoteženjem | AI je prilagodil elektrarno in ploščad; 44/48 zmag po posegu (618f134). |
| Mobilna postavitev kot pomanjšan desktop, zatikanje | Uporabnik je preizkusil igro na telefonu in poročal o slabem prikazu. | AI je sprva zmanjšal izris in dodal dotik; to ni zadostovalo. |
| Premajhna arena in odvečne vrstice | Uporabnik je poslal dva posnetka iPhona. | AI je poskušal s kompaktno postavitvijo in nato prenovil kamero/HUD. |
| Mobilni način še vedno slabši od referenčnih iger | Uporabnik je posredoval povezavi do Bat Invasion in Survival: The Final Wave. | AI je pregledal njuni javni kodi in implementiral lastno kamero, AUTO, plavajoče kontrole, izris in Web Audio. |
| Prazen zaslon po objavi in nato 404 na lokalnem naslovu | Uporabnik je prijavil napako in poslal posnetek. | AI je dodal diagnostiko, poenostavil CSS in uvedel lokalni naslov /mobile5/; natančni vzrok praznega zaslona ni dokazan. Sledila so navodila za preverjanje strežnika. |
| Različni napotki desktop/telefon | Uporabnik je potrdil sprejemljiv mobilni prikaz in zahteval enake napotke na računalniku, brez mobilnih sprememb. | AI je dodal samo namizni izris obstoječih napotkov (7369237). |

Referenčni igri, ki ju je posredoval uporabnik:

- [Bat Invasion](https://vssv.ftp.sh/datoteke/igre/69230509-43dd-4a35-8b29-dd85ba565274/index.html)
- [Survival: The Final Wave](https://vssv.ftp.sh/datoteke/igre/dfd9ee08-d51d-47ca-b51d-bef9f5de140e/index.html)

Glavna ugotovitev: nadomestni DOM/Canvas preveri programska pravila, ne zagotavlja dejanske združljivosti, hitrosti ali odzivnosti na fizičnem telefonu. Uporabnikov preizkus je razkril pomanjkljivosti po objavi; AI ne more potrditi izmerjenega FPS ali zakasnitve. Samostojnih programskih posegov za projekt ne pripisujemo uporabniku brez evidence. Vsi zagovori so zaključeni po njegovi potrditvi. Oddaja v Arnes še ni potrjena.

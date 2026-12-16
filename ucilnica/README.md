# RRI – paketi za končno oddajo

Nik Kralj · 16. 12. 2026

**Zagovori vseh osmih laboratorijskih vaj in projekta so zaključeni (potrditev študenta).** Končna administrativna priprava je zaključena; oddaja v Arnes še ni potrjena.

| Paket | Vsebina | Datoteke |
|---|---|---:|
| [RRI-LAB01.zip](RRI-LAB01.zip) | Začetna igra in GDD | 13 |
| [RRI-LAB02.zip](RRI-LAB02.zip) | Vhod in sprint | 17 |
| [RRI-LAB03.zip](RRI-LAB03.zip) | Zanka in premor | 17 |
| [RRI-LAB04.zip](RRI-LAB04.zip) | Trki in ovire | 19 |
| [RRI-LAB05.zip](RRI-LAB05.zip) | Miška in projektili | 20 |
| [RRI-LAB06.zip](RRI-LAB06.zip) | Zdravje in restart | 20 |
| [RRI-LAB07.zip](RRI-LAB07.zip) | Valovi in točke | 20 |
| [RRI-LAB08.zip](RRI-LAB08.zip) | Sledenje in trije tipi | 27 |
| [RRI-PROJEKT-Evakuacija.zip](RRI-PROJEKT-Evakuacija.zip) | Last One Alive – Evakuacija (desktop in mobile) | 47 |

Vsak LAB paket je samostojen izvoz tedenske različice s starterjem, GDD, testi, zapisom vaje, odgovori in AI-refleksijo. Prvi dve prvotni refleksiji sta ohranjeni. Pri LAB03–08 so ločene refleksije vključene brez izmišljenih osebnih preizkusov ali commitov. Projekt vsebuje aktualno igro, navodila, dokumentacijo in [razvojni dnevnik](../evakuacija/NAPAKE-IN-PRISPEVEK.md).

## Preverjanje pred nalaganjem

Iz korena repozitorija v PowerShellu:

    Get-Content .\ucilnica\SHA256.txt | ForEach-Object {
        $expected, $name = $_ -split '\s+', 2
        $actual = (Get-FileHash ".\ucilnica\$name" -Algorithm SHA256).Hash
        [PSCustomObject]@{Paket=$name; Rezultat=if ($actual -eq $expected) {"PASS"} else {"FAIL"}}
    }

Vseh devet vrstic naj vrne PASS. Po potrebi odpri vsak razpakiran paket in preberi njegov README. Upoštevaj dejanska navodila in rok v spletni učilnici. Pripravljeni so ločeni ZIP-i; oddaja še ni izvedena. Preveri status dovoljenj v [VIRI.md](../evakuacija/assets/VIRI.md). Natančni osebni rezultati dodatnih poskusov in posameznih samostojnih sprememb niso izmišljeni.

[Kontrolne vsote](SHA256.txt) · [Revizija](REVIZIJA-ODDAJ.md) · [Projekt](../evakuacija/) · [AI-refleksija projekta](../evakuacija/AI-REFLEKSIJA.md) · [Skladnost](../evakuacija/SKLADNOST.md).

Vse igralne datoteke in testi so v končni administrativni pripravi nespremenjeni. Starejši paketi in podatki v zgodovinskih zapisih niso aktualna oddaja.

## Končna revizija GDD (16. 12. 2026)

LAB03–08 imajo vsak samostojen, izpolnjen GDD z vsemi 14 poglavji predloge P16, dejanskimi tedenskimi mehanikami, omejitvami in datirano razvojno evidenco. V vsakem ZIP-u je `docs/moj-GDD.md`; repozitorijske kopije so v `oddaje/teden_N/docs/moj-GDD.md`, korenski `docs/moj-GDD.md` je LAB08. Projektni `evakuacija/GDD.md` je usklajen z dejansko končno mobilno/namizno izvedbo. LAB01 in LAB02 sta nespremenjena. Datum 28. 10. 2026 je potrjen s commitom LAB03, 15. 12. 2026 je datum skupnega izvoza; posamičnih datumov LAB04–08 ne izmišljamo. Sedem ZIP-ov je obnovljenih, igralne datoteke in testi so ohranjeni.

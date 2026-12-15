# Last One Alive · Evakuacija
## 1. Osnovni podatki

Nik Kralj · RRI · pot A, nadgradnja LAB08. 2D preživetje od zgoraj, namizni brskalnik, tipkovnica in miška. Ena misija traja največ dve minuti igralnega časa. Za projekt je cilj kratka ponovljiva naloga, medtem ko je bil cilj laboratorijske igre 3–10 minut.

## 2. Kratek opis

Vrata sektorja 07 so brez elektrike. V dveh minutah moraš priklopiti tri baterije, medtem ko se zombiji približujejo. Zadnje tri sekunde vsake dostave moraš ostati pri vratih.

## 3. Svet

Ograjeno industrijsko skladišče ponoči. Turkizne oznake kažejo izhod na vzhodu, rumene električne celice so vidne od začetka. Barvi dopolnjujejo oznake, simbol strele in obris vrat.

## 4. Jedrne mehanike

| Vhod | Pravilo | Odziv |
|---|---|---|
| WASD ali puščice in Shift | Sprint samo brez tovora | Hitrejši premik ali opozorilo o tovoru |
| E ob bateriji | Poberi eno ali odloži tisto, ki jo nosiš | Baterija izgine s tal ali se vrne pod igralca |
| Levi gumb | Strel proti kazalcu tudi med nošenjem | Projektil, blisk in manj HP tarče |
| Vstop v območje s tovorom | Ostani 3 s brez prekinitve | Napredek priklopa in zvočna potrditev |
| Odhod ali odlaganje | Nedokončan priklop se vrne na nič | Indikator izgine, dostavljene baterije ostanejo |
| Stik z zombijem ali paketom | Poškodba ali zdravljenje do meje | Palica HP in utrip |

## 5. Igralec

32 × 32 px, 30 HP, 320 px/s ali 640 px/s med sprintom. Vsak stik odvzame 5 HP in sproži sekundo zaščite. Paket ob dotiku obnovi največ 5 HP in pri polnem zdravju ostane. Projektil 8 × 8 px potuje s 480 px/s, povzroči 1 škodo in ima premor 0,2 s.

## 6. Entitete

| Vrsta | Stranica | Hitrost | HP | Od vala |
|---|---:|---:|---:|---:|
| Običajni | 28 px | 76 px/s | 2 | 1 |
| Hitri | 22 px | 144 px/s | 1 | 3 |
| Močni | 36 px | 48 px/s | 6 | 6 |

Štiri pravokotne ovire ustavijo like in strele. Baterije na levi zgoraj, levi spodaj in desni zgoraj lahko pobereš v poljubnem vrstnem redu. Izhod je na sredini desnega roba. Za pobiranje in priklop šteje prekrivanje pravokotnikov.

## 7. Napredek

Val n ima 5 + 2 × (n − 1) nasprotnikov. Nov val nastane po izpraznitvi arene. Zombi prinese 10 točk, priklop 100. Tretji priklop odpre vrata in konča misijo. Pri 0 HP ali izteku 120 s sledi poraz. Zmaga ni odvisna od števila ubitih. Ob sočasnem izteku in priklopu ima prednost čas, nato škoda, nato priklop.

## 8. Stanja

MENU → Enter → PLAYING. P ali izguba fokusa vodi v PAUSED. P nadaljuje. WON in GAME_OVER zamrzneta igro. R v obeh končnih stanjih ponovi misijo.

## 9. Vmesnik

Nad platnom so HP, dostave, čas, val in točke. Pod njim je namig glede na položaj. Priklop ima grafični merilnik in čas. M preklopi celoten zvok, B samo glasbo. Nujni podatki so dostopni tudi brez zvoka.

## 10. Grafika in zvok

Podrobnosti o izvoru, licenci in datotekah so v [seznamu](assets/VIRI.md). V assets so uporabljeni izvirni cell.svg, night.ogg, shot.wav, hit.wav, kill.wav ter pickup.wav, connect.wav, won.wav in lost.wav, izdelani s pomočjo AI. Predlagana licenca za nova sredstva je CC0 1.0. Pred objavo jo potrdi.

## 11. Tehnika

Canvas 960 × 540, CSS, JavaScript ES Modules in requestAnimationFrame. Zanka omeji dt na 0,05 s. Uporabljeni so AABB, osno drsenje in sledenje središču. Arhitektura je opisana v [README](README.md).

## 12. Razlika od LAB08

LAB08 je neskončno preživetje. Tukaj je mogoče zmagati s prenašanjem, odlaganjem in obrambo priklopa. Dve poti vodita mimo ovir. Če grozi obkolitev, odhod ohrani baterijo, a izgubi čas priklopa.

## 13. Tveganja in plan B

Zombiji se ob stenah lahko ustavijo. Misijo je mogoče opraviti brez čiščenja vala. Ob težavah z zvokom ostane grafična povratna informacija. Izven obsega so več aren, inventar, mrežna igra in iskanje poti.

## 14. Dnevnik

15. 12. 2026 · Osnova LAB08, izbor poti A in načrt prenašanja z omejitvijo sprinta. Predlog in izvedba s pomočjo AI. Osebne spremembe vpiši v [refleksijo](AI-REFLEKSIJA.md).

15. 12. 2026 · Izvedeni prevzem, odlaganje, prekinljiv priklop, časovni poraz in zmaga. Po preizkusu poti sta bili skrajšani navpični oviri in razširjen srednji prehod. Dodani so prikaz stanja, štirje zvoki in grafika. Rezultati so v [poročilu](TESTI.md).

15. 12. 2026 · V2 prinaša animacije hoje in obračanja (Okuženi, Razparač in Rogati velikan), spremembe videza igralca, iskre, sledi, svetlobni odziv ob poškodbi in plavajoče nagrade. Skladba Nočna izmena se ponavlja do konca misije. Premor ustavi glasbo in simulacijo delcev.

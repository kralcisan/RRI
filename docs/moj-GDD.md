<!-- Končna revizija paketa 16. 12. 2026; prvotni načrt je spodaj ohranjen. -->

## Stanje izvedbe v LAB08

Seek, trije tipi, hitri od vala 2 in močni od vala 6, nagrade 10/15/30 točk, celotna skupna baza.

To je skupna baza, ne projekt Evakuacija; projekt ima ločena pravila in ločen ZIP.

# Last One Alive · Game Design Document

## 1. Osnovni podatki

Nik Kralj · RRI · Top-down Zombie Survival · brskalnik, HTML5 Canvas 2D in JavaScript. Ciljna seja traja 3–10 minut. To je cilj uravnoteženja, igra nima časovne omejitve. Različica LAB08 nadaljuje zapis 1.2 z dne 27. 10. 2026.

## 2. Kratek opis

Kot zadnji preživeli se umikaš zombijem in meriš z miško. Vsak očiščen val prinese več sovražnikov. Poskušaš zbrati čim več točk, preden izgubiš zadnjo življenjsko točko.

## 3. Fantazija in tema

V temni areni vidiš nevarnosti z vseh strani. Z zidovi lahko upočasniš zasledovalce, vendar ti tudi zakrijejo smer strela. Preproste oblike in pogled od zgoraj omogočajo hitro presojo razdalj. Osebne reference za projekt dopišem sam ___.

## 4. Jedrne mehanike · izvedeno

| Mehanika | Vhod ali dogodek | Pravilo | Kaj vidi igralec |
|---|---|---|---|
| Gibanje | WASD ali puščice | Normalizirana smer, 320 px/s, robovi in zidovi | Enaka hitrost po diagonali, drsenje |
| Sprint | Shift in smer | ×2 brez časovne omejitve | 640 px/s do spusta |
| Strel | Levi klik ali držanje | Iz središča proti kazalcu, 1 škoda | Rumen projektil, preživela tarča za hip pobeli |
| Poškodba | Prekrivanje z zombijem | −5 HP, 1 s zaščite | Utrip in krajša palica |
| Zdravljenje | Dotik paketa | +5 HP do 30, pri polnem HP ostane | Križec izgine ob porabi, palica zraste |
| Val | Zadnji zombi izgine | Naslednji val ima 2 več | Nova številka in skupina na robovih |
| Točke | Zombi izgubi zadnji HP | +10/15/30 glede na tip, enkrat | Rezultat se poveča |

## 5. Igralec

Zelen pravokotnik z očmi meri 32 × 32 px. Začne na (464, 254) s 30 od 30 HP. Projektil meri 8 × 8 px, leti s 480 px/s in izgine ob zadetku, zidu ali izhodu. Med streloma mine vsaj približno 0,2 s. Pri razdalji do kazalca pod 1 px ni strela. Na začetku vala se na naključnem prostem mestu pojavi paket 20 × 20 px, če ga še ni. Nepobran se prenese naprej.

## 6. Sovražniki in ovire

| Tip | Prvi val | HP | px/s | Stranica | Barva | Točke |
|---|---:|---:|---:|---:|---|---:|
| walker · običajni | 1 | 2 | 76 | 28 px | rožnata | 10 |
| runner · hitri | 2 | 1 | 144 | 22 px | rumena | 15 |
| strong · močni | 6 | 6 | 48 | 36 px | vijolična | 30 |

Vsi sledijo središču igralca. Štiri pravokotne stene so v [config.js](../starter/js/config.js). Platno meri 960 × 540 px. Mesta ob robovih se preverijo s kvadratom 36 × 36 in razdaljo njegovega središča več kot 150 px od središča igralca. Zombiji med seboj ne trčijo.

## 7. Napredek in težavnost

Prvi val vsebuje 5 zombijev. Val n ima 5 + 2 × (n − 1) zombijev. Od drugega vala je hiter vsak četrti, začenši z drugim. Od šestega je močan vsak deseti, začenši s prvim. V šestem je skupaj 15 zombijev, od tega 4 hitri, 2 močna in 9 običajnih. Prazen seznam takoj sproži nov val. Končne zmage ni. Pri 0 HP je igre konec.

## 8. Stanja igre

MENU čaka na Enter. PLAYING posodablja svet. P ali izguba fokusa sproži PAUSED, nadaljuješ s P. GAME_OVER pokaže rezultat in čaka na R. Ponovni poskus začne prvi val z novim paketom in nič točkami.

## 9. UI in HUD

Levo zgoraj sta palica in številčni HP, desno val in točke. Večji sovražniki imajo palico zdravja. Tipi se ločijo tudi po velikosti. Svetel napis na temni podlagi pove, kako začeti, nadaljevati ali ponoviti igro.

## 10. Grafika in zvok

| Gradivo | Vir in pravice | Stanje |
|---|---|---|
| Liki, zidovi, paket, projektili | Ukazi Canvas v render.js, brez zunanje datoteke | Izvedeno |
| Sprite igralca in sovražnika | Predlog lastne risbe, avtorja in licenco vpiši ob izdelavi | Načrt |
| Zvok strela ali pobiranja | Predlog lastnega posnetka, vir in dovoljenje še odprta | Načrt |

## 11. Tehnični okvir

[Zagon in kontrole](../starter/README.md) · starter/index.html · CSS · ES Modules. V starter/js je config za številke, world za stanje, input za dogodke, player za igralca in paket, collision za AABB, bullets za strele, enemies za valove in sledenje, game za zanko in render za risanje. requestAnimationFrame omeji prek izračuna v loop največji korak na 0,05 s. Ni zunanjega pogona. Ob zidu se zasledovalec lahko ustavi.

## 12. Lastna igra · načrt

Predlog za pot A je evakuacija z baterijami. Če igralec odnese zadnjo baterijo do izhoda, zmaga. Ena arena in obstoječi trki omogočajo majhen prototip. Odločitev študenta ___ . Glej [pripravo](../PRIPRAVA-NA-PROJEKT.md).

## 13. Tveganja in plan B

Za občutek težavnosti so potrebne človeške seje. Če zmanjka časa, izpusti več aren in dodatne učinke. Za prototip ohrani eno dostavo, jasen cilj, poraz in ponovitev.

## 14. Dnevnik sprememb GDD

| Datum | Sprememba |
|---|---|
| 26. 10. 2026 | Teden 1: pripravljen začetni GDD za igro »Last one alive«. Opisani cilj igre, osnovne mehanike ter napredovanje po valovih. Dodana zamisel močnega zombija in razdelana pravila ter povratne informacije za igralca. V začetni igri spremenjena hitrost igralca na 320 px/s in barva na zeleno. Spremembe shranjene v Git in objavljene na GitHubu. |
| 27. 10. 2026 | Teden 2: koda razdeljena v šest modulov, dodane smerne puščice in sprint ×2. Osnovna hitrost je 320 px/s, sprint 640 px/s. Posodobljena dokumentacija in ločene izvedene ter načrtovane mehanike. |
| 15. 12. 2026 | LAB03–08 s pomočjo AI. Usklajeni čas, stanja, ovire, projektili, HP, paket in tipi. Velja neomejen sprint iz drugega tedna. Po aktualnem navodilu ima močan zombi 3× osnovni HP, starejša refleksija je omenjala 4×. |

16. 12. 2026 · Revizija po izvirnem LAB08: runner od vala 2 in nagrada points v KINDS. To je AI-podprta uskladitev; osebna sprememba ostaja odprta.

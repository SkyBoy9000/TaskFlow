# Dnevnik dela – TaskFlow

## 20. 11. 2026

**Kaj sva naredila:**
- Namestila orodja, ustvarila Expo projekt in repozitorij na GitHubu.
- Odstranila primer kode iz predloge in postavila strukturo `src/app`, `src/components`, `src/utils`, `src/theme.ts`.
- Izdelala osnovo aplikacije: začetni zaslon, zaslon »O aplikaciji«, navigacijo, komponenti `gumb` in `kartica-naloge`, uporabo `useState` in skupne barve.
- Napisala prvi README.md.

**Težave:**
- PowerShell je blokiral zagon `npm` (skripte onemogočene) – uporabila sva ukazni poziv (cmd).
- Telefon se ni povezal na strežnik, ker je Expo izbral naslov navideznega omrežnega vmesnika (192.168.56.1) – pomagal je tunel (`--tunnel`) z Expo računom.

**Načrt za naslednjič:**
- Dodati shranjevanje podatkov, preverjanje vnosa in dodaten zaslon s podrobnostmi.

## 4. 12. 2026

**Kaj sva naredila:**
- Dodala lokalno shranjevanje z AsyncStorage (naloge ostanejo po ponovnem zagonu).
- Dodala testne podatke v ločeno datoteko in kontekst nalog, ki skrbi za stanje in shranjevanje.
- Dodala obrazec z preverjanjem vnosa (ime, ura v obliki HH:MM, dolžina opisa) in jasnimi sporočili o napakah.
- Preoblikovala navigacijo v zavihke (Danes, Nova naloga, O aplikaciji) in dodala zaslon s podrobnostmi z urejanjem, označitvijo in odstranjevanjem.
- Dodala obvestila (uspeh, napaka) in sporočilo za prazen seznam, filter po kategoriji in vrstico napredka.
- Izdelala lastno ikono aplikacije, zaslonske posnetke in posodobila README.md.
- Preverila delovanje (dodajanje, preverjanje vnosa, shranjevanje po ponovnem zagonu, prazen seznam, poškodovani podatki).

**Težave:**
- Kategorije na začetnem zaslonu so bile nenormalno visoke (vodoravni seznam se je raztegnil) – popravljeno z `flexGrow: 0`.
- Napisi v spodnji vrstici zavihkov so bili v spletnem pogledu odrezani – povečana višina vrstice za splet.

**Načrt za naslednjič:**
- Testiranje z uporabniki (vsaj 3 osebe), zapis ugotovitev v `docs/testiranje.md`.
- Izboljšave na podlagi odzivov, oznaka `v0.1` in priprava predstavitve.

## 18. 12. 2026

**Kaj sva naredila:**
- Dodala gumb »+ Dodaj nalogo« na zaslon »Danes«, ki odpre novo stran z obrazcem (`src/app/nova-naloga.tsx`).
- Po shranjevanju se uporabnik vrne na »Danes«, kjer je nova naloga že na seznamu.
- Odstranila zavihek »Nova naloga«, ker ga nadomesti nova stran. Spodaj ostaneta zavihka »Danes« in »O aplikaciji«.
- Posodobila README.md in zaslonske posnetke.

**Težave:**
- Brez posebnih težav.

**Načrt za naslednjič:**
- Testiranje z uporabniki in izboljšave na podlagi odzivov.

## Predloga za naslednje dni

### datum

**Kaj sva naredila:**
-

**Težave:**
-

**Načrt za naslednjič:**
-

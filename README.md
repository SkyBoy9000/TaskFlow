# TaskFlow

Mobilna aplikacija za dnevno načrtovanje nalog, izdelana z Expo in React Native.
**Različica: v0.1** (prva delujoča različica)

## Člana skupine

- Amadej Javornik
- Marko Adamović

Predmet: Računalniški produkti in storitve, 4. TRB

## Opis aplikacije

TaskFlow je aplikacija za dijake in študente, ki želijo imeti organiziran dan. Ljudje imamo vsak dan veliko obveznosti (šola, trening, opravki), informacije pa so razpršene po različnih aplikacijah, beležkah in koledarjih. TaskFlow zbere naloge na enem mestu in jih uredi v dnevni načrt po uri, da uporabnik ve, kaj mora narediti najprej.

## Funkcionalnosti v0.1

1. **Dnevni načrt** – naloge so samodejno razvrščene po uri, s prikazom napredka (opravljeno / vse) in filtrom po kategoriji (Šola, Trening, Osebno, Drugo).
2. **Dodajanje nalog** – gumb »+ Dodaj nalogo« na zaslonu »Danes« odpre novo stran z obrazcem (ime, ura, kategorija, opis). Vnos se preveri, ob napaki se pod poljem prikaže jasno sporočilo (npr. »Uro vpiši v obliki HH:MM, npr. 08:30.«). Po shranjevanju se vrneš na »Danes«, kjer je nova naloga že na seznamu.
3. **Označevanje opravljenih nalog** – s tapom na krogec na seznamu ali na zaslonu s podrobnostmi.
4. **Podrobnosti, urejanje in odstranjevanje** – tap na nalogo odpre podrobnosti, kjer jo lahko urediš ali odstraniš (z vprašanjem za potrditev).
5. **Lokalno shranjevanje** – naloge se shranijo na napravo (AsyncStorage) in ostanejo tudi po ponovnem zagonu aplikacije.
6. **Povratne informacije** – sporočilo ob uspešnem shranjevanju, ob napaki in sporočilo, ko je seznam prazen.
7. **Testni podatki** – ob prvem zagonu se naložijo vzorčne naloge (datoteka `src/data/testni-podatki.ts`). Na zavihku »O aplikaciji« jih je mogoče znova naložiti.

## Zaslonski posnetki

| Dnevni načrt | Nova naloga | Preverjanje vnosa |
| --- | --- | --- |
| ![Dnevni načrt](docs/slike/01-danes.png) | ![Nova naloga](docs/slike/07-nova-naloga.png) | ![Napaka pri vnosu](docs/slike/02-napaka-vnosa.png) |

| Naloga shranjena | Podrobnosti naloge | Prazen seznam |
| --- | --- | --- |
| ![Naloga shranjena](docs/slike/03-shranjeno.png) | ![Podrobnosti](docs/slike/04-podrobnosti.png) | ![Prazen seznam](docs/slike/05-prazen-seznam.png) |

| O aplikaciji |
| --- |
| ![O aplikaciji](docs/slike/06-o-aplikaciji.png) |

Posnetki so narejeni z izvozom spletne različice aplikacije; na telefonu je videz enak.

## Zgradba projekta

```
src/
  app/                     zasloni in navigacija (Expo Router)
    _layout.tsx                korenska navigacija (Stack) + pasica z obvestili
    (tabs)/                    zavihki
      _layout.tsx                  nastavitve zavihkov
      index.tsx                    Danes – dnevni načrt z gumbom »+ Dodaj nalogo«
      o-aplikaciji.tsx             O aplikaciji
    nova-naloga.tsx            nova stran z obrazcem za dodajanje naloge
    nalaga/[id].tsx            podrobnosti in urejanje naloge
  components/              ponovno uporabne komponente
    gumb.tsx, kartica-naloge.tsx, obrazec-naloge.tsx, izbirnik-kategorije.tsx,
    napredek-vrstica.tsx, prazno-stanje.tsx, obvestilo-pasica.tsx
  context/
    naloge-kontekst.tsx    stanje nalog, shranjevanje in obvestila
  data/
    kategorije.ts          seznam kategorij
    testni-podatki.ts      testne naloge
  utils/
    pomozne-funkcije.ts    preverjanje vnosa, razvrščanje, odstotki
    shramba.ts             branje in pisanje v AsyncStorage
  theme.ts                 barve, razmiki, pisave in skupni slogi
docs/                      dokumentacija (seznam nalog, dnevnik, testiranje, posnetki)
```

Koda je razdeljena tako, da jo je lahko razširiti: zasloni ne vedo, kako se podatki shranjujejo (to ureja `naloge-kontekst.tsx` in `shramba.ts`), zato bo kasneje mogoče shrambo zamenjati s strežnikom.

## Navodila za zagon

Potrebuješ [Node.js](https://nodejs.org/) (LTS), [Git](https://git-scm.com/) in na telefonu aplikacijo **Expo Go** (posodobljeno na zadnjo različico, projekt uporablja Expo SDK 58).

1. Kloniraj repozitorij in odpri mapo projekta:

   ```bash
   git clone https://github.com/SkyBoy9000/TaskFlow.git
   cd TaskFlow
   ```

2. Namesti odvisnosti:

   ```bash
   npm install
   ```

3. Zaženi razvojni strežnik:

   ```bash
   npx expo start
   ```

4. Na telefonu odpri Expo Go in skeniraj QR-kodo iz terminala. Računalnik in telefon naj bosta v istem Wi-Fi omrežju.

**Težave pri povezavi:**
- Če ne deluje (npr. šolsko omrežje blokira povezave med napravami), uporabi tunel: `npx expo login`, nato `npx expo start --tunnel`. Lahko pa telefon uporabi kot dostopno točko (hotspot) in nanjo poveže tudi računalnik.
- V PowerShellu lahko `npm` javi, da so skripte onemogočene. Uporabi ukazni poziv (`cmd`) ali enkrat zaženi `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

Preverjanje tipov: `npm run typecheck`.

## Uporabljene knjižnice in licence

| Knjižnica | Namen | Licenca |
| --- | --- | --- |
| Expo, Expo Router, React Native | ogrodje in navigacija | MIT |
| @react-native-async-storage/async-storage | lokalno shranjevanje | MIT |
| @expo/vector-icons (Ionicons) | ikone zavihkov | MIT |

Ikona aplikacije je izdelana za ta projekt (zelen krog s kljukico) in ne vsebuje tujih slik.

## Znane pomanjkljivosti

- Naloge nimajo datuma: aplikacija prikazuje en skupen načrt in se ne ponastavi vsak dan.
- Ura se vnese ročno v obliki HH:MM (ni izbirnika ure).
- Ni opomnikov in obvestil.
- Podatki so samo na napravi, brez sinhronizacije in varnostne kopije.
- Aplikacija še ni preizkušena na vseh velikostih zaslonov in vseh napravah.
- Aplikacija nima samodejnih testov enot.

## Načrt za naslednjo različico (v0.2)

Po zasnovi poslovnega modela (Lean Canvas) bomo dodali:

- datum pri nalogah in pregled po dnevih,
- opomnike (lokalna obvestila),
- izbirnik ure namesto ročnega vnosa,
- samodejno prilagajanje urnika, če se načrt spremeni,
- izboljšave na podlagi odzivov uporabnikov (glej `docs/testiranje.md`).

## Dokumentacija projekta

- [Seznam nalog in delitev dela](docs/seznam-nalog.md)
- [Dnevnik dela](docs/dnevnik-dela.md)
- [Testiranje z uporabniki](docs/testiranje.md)

## Oznaka različice

Ko je različica končana, se označi z oznako `v0.1`:

```bash
git tag -a v0.1 -m "Prva delujoča različica TaskFlow"
git push origin v0.1
```

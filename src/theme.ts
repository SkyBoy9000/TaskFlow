// Skupne barve, razmiki, pisave in slogi aplikacije.
// Vse vizualne vrednosti so določene na enem mestu.

import { StyleSheet } from 'react-native';

export const barve = {
  primarna: '#2E7D32',
  primarnaSvetla: '#E8F5E9',
  uspeh: '#1B5E20',
  ozadje: '#F7F8F5',
  povrsina: '#FFFFFF',
  besedilo: '#1B1F1B',
  besediloSekundarno: '#566056',
  obroba: '#C9D1C9',
  opozorilo: '#B71C1C',
  opozoriloSvetlo: '#FDECEA',
  bela: '#FFFFFF',
};

export const razmiki = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
};

export const polmeri = {
  s: 8,
  m: 12,
  l: 20,
};

export const pisava = {
  naslov: 28,
  podnaslov: 20,
  besedilo: 16,
  majhno: 14,
};

/** Najmanjša velikost tipk in vnosnih polj (priporočilo za dotik). */
export const minVisina = 48;

/** Največja širina vsebine, da je videz lep tudi na tablicah. */
export const maxSirina = 600;

export const slogi = StyleSheet.create({
  zaslon: {
    flex: 1,
    width: '100%',
    maxWidth: maxSirina,
    alignSelf: 'center',
    padding: razmiki.m,
  },
  /** Vsebina zaslona, ki se pomika (brez flex: 1). */
  stolpec: {
    width: '100%',
    maxWidth: maxSirina,
    alignSelf: 'center',
    padding: razmiki.m,
    gap: razmiki.m,
  },
  kartica: {
    backgroundColor: barve.povrsina,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: polmeri.l,
    padding: razmiki.m,
  },
  naslov: {
    fontSize: pisava.naslov,
    fontWeight: '800',
    color: barve.besedilo,
  },
  podnaslov: {
    fontSize: pisava.podnaslov,
    fontWeight: '700',
    color: barve.besedilo,
  },
  besedilo: {
    fontSize: pisava.besedilo,
    color: barve.besedilo,
    lineHeight: 24,
  },
  besediloSekundarno: {
    fontSize: pisava.majhno,
    color: barve.besediloSekundarno,
  },
  oznaka: {
    fontSize: pisava.majhno,
    fontWeight: '700',
    color: barve.besedilo,
    marginBottom: razmiki.xs,
  },
  polje: {
    minHeight: minVisina,
    backgroundColor: barve.povrsina,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: polmeri.m,
    paddingHorizontal: razmiki.m,
    fontSize: pisava.besedilo,
    color: barve.besedilo,
  },
  poljeNapaka: {
    borderColor: barve.opozorilo,
    borderWidth: 2,
  },
  napakaBesedilo: {
    fontSize: pisava.majhno,
    color: barve.opozorilo,
    marginTop: razmiki.xs,
  },
});

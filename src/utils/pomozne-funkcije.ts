import { KategorijaId } from '@/data/kategorije';

export type Naloga = {
  id: string;
  ime: string;
  opis: string;
  /** Ura v obliki "HH:MM". */
  cas: string;
  kategorija: KategorijaId;
  opravljeno: boolean;
};

/** Podatki, ki jih uporabnik vnese v obrazec. */
export type VnosNaloge = Omit<Naloga, 'id' | 'opravljeno'>;

export type NapakeObrazca = {
  ime?: string;
  cas?: string;
  opis?: string;
};

export const NAJVEC_ZNAKOV_IMENA = 40;
export const NAJVEC_ZNAKOV_OPISA = 200;

/** Ustvari preprost enolični ID za novo nalogo. */
export function ustvariId(): string {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

/** Preveri, ali je niz veljavna ura v obliki "HH:MM". */
export function jeVeljavenCas(cas: string): boolean {
  return /^([01]?\d|2[0-3]):[0-5]\d$/.test(cas.trim());
}

/** Normalizira uro, npr. "8:05" postane "08:05". */
export function normalizirajCas(cas: string): string {
  const [ure, minute] = cas.trim().split(':');
  return `${ure.padStart(2, '0')}:${minute}`;
}

/** Preveri vnos iz obrazca in vrne sporočila o napakah (prazen objekt = brez napak). */
export function preveriVnos(vnos: VnosNaloge): NapakeObrazca {
  const napake: NapakeObrazca = {};
  const ime = vnos.ime.trim();

  if (ime === '') {
    napake.ime = 'Vpiši ime naloge.';
  } else if (ime.length < 2) {
    napake.ime = 'Ime naj ima vsaj 2 znaka.';
  } else if (ime.length > NAJVEC_ZNAKOV_IMENA) {
    napake.ime = `Ime je predolgo (največ ${NAJVEC_ZNAKOV_IMENA} znakov).`;
  }

  if (vnos.cas.trim() === '') {
    napake.cas = 'Vpiši uro, npr. 08:30.';
  } else if (!jeVeljavenCas(vnos.cas)) {
    napake.cas = 'Uro vpiši v obliki HH:MM, npr. 08:30.';
  }

  if (vnos.opis.trim().length > NAJVEC_ZNAKOV_OPISA) {
    napake.opis = `Opis je predolg (največ ${NAJVEC_ZNAKOV_OPISA} znakov).`;
  }

  return napake;
}

/** Vrne očiščen vnos (brez odvečnih presledkov, z normalizirano uro). */
export function ocistiVnos(vnos: VnosNaloge): VnosNaloge {
  return {
    ime: vnos.ime.trim(),
    opis: vnos.opis.trim(),
    cas: normalizirajCas(vnos.cas),
    kategorija: vnos.kategorija,
  };
}

/** Vrne naloge, urejene po uri (od najzgodnejše), pri enaki uri po imenu. */
export function razvrstiPoCasu(naloge: Naloga[]): Naloga[] {
  return [...naloge].sort(
    (a, b) => a.cas.localeCompare(b.cas) || a.ime.localeCompare(b.ime),
  );
}

/** Prešteje opravljene naloge. */
export function prestejOpravljene(naloge: Naloga[]): number {
  return naloge.filter((naloga) => naloga.opravljeno).length;
}

/** Odstotek opravljenih nalog (0 do 100). */
export function odstotekOpravljenih(naloge: Naloga[]): number {
  if (naloge.length === 0) return 0;
  return Math.round((prestejOpravljene(naloge) / naloge.length) * 100);
}

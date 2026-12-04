import AsyncStorage from '@react-native-async-storage/async-storage';

import { Naloga } from '@/utils/pomozne-funkcije';

const KLJUC_NALOG = 'taskflow.naloge.v1';

/** Naloži shranjene naloge. Vrne null, če še ni ničesar shranjenega. */
export async function naloziNaloge(): Promise<Naloga[] | null> {
  const besedilo = await AsyncStorage.getItem(KLJUC_NALOG);
  if (besedilo === null) return null;

  const podatki: unknown = JSON.parse(besedilo);
  if (!Array.isArray(podatki)) {
    throw new Error('Shranjeni podatki niso v pričakovani obliki.');
  }
  return podatki as Naloga[];
}

/** Shrani seznam nalog na napravo. */
export async function shraniNaloge(naloge: Naloga[]): Promise<void> {
  await AsyncStorage.setItem(KLJUC_NALOG, JSON.stringify(naloge));
}

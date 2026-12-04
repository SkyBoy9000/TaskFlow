import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { kategorije, KategorijaId } from '@/data/kategorije';
import { barve, minVisina, pisava, razmiki } from '@/theme';

type Izbira = KategorijaId | 'vse';

type IzbirnikKategorijeProps = {
  izbrana: Izbira;
  onIzberi: (izbira: Izbira) => void;
  /** Če je true, je na voljo tudi možnost »Vse« (za filtriranje). */
  prikaziVse?: boolean;
};

export function IzbirnikKategorije({
  izbrana,
  onIzberi,
  prikaziVse = false,
}: IzbirnikKategorijeProps) {
  const moznosti: { id: Izbira; ime: string }[] = [
    ...(prikaziVse ? [{ id: 'vse' as const, ime: 'Vse' }] : []),
    ...kategorije,
  ];

  return (
    <ScrollView
      horizontal
      style={styles.okvir}
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.vrsta}>
      {moznosti.map((moznost) => {
        const jeIzbrana = moznost.id === izbrana;
        return (
          <Pressable
            key={moznost.id}
            onPress={() => onIzberi(moznost.id)}
            accessibilityRole="button"
            accessibilityLabel={`Kategorija ${moznost.ime}`}
            accessibilityState={{ selected: jeIzbrana }}
            style={[styles.cip, jeIzbrana && styles.cipIzbran]}>
            <Text style={[styles.besedilo, jeIzbrana && styles.besediloIzbrano]}>
              {moznost.ime}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Brez flexGrow se vodoravni seznam raztegne čez celotno višino zaslona.
  okvir: {
    flexGrow: 0,
  },
  vrsta: {
    gap: razmiki.s,
    paddingVertical: razmiki.xs,
  },
  cip: {
    minHeight: minVisina - 8,
    paddingHorizontal: razmiki.m,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: barve.primarna,
    backgroundColor: barve.povrsina,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cipIzbran: {
    backgroundColor: barve.primarna,
  },
  besedilo: {
    fontSize: pisava.majhno,
    fontWeight: '700',
    color: barve.primarna,
  },
  besediloIzbrano: {
    color: barve.bela,
  },
});

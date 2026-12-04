import { Pressable, StyleSheet, Text } from 'react-native';

import { barve, minVisina, pisava, polmeri, razmiki } from '@/theme';

type VrstaGumba = 'primarni' | 'sekundarni' | 'nevarnost';

type GumbProps = {
  naslov: string;
  onPress: () => void;
  vrsta?: VrstaGumba;
  onemogocen?: boolean;
};

export function Gumb({ naslov, onPress, vrsta = 'primarni', onemogocen = false }: GumbProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={onemogocen}
      accessibilityRole="button"
      accessibilityState={{ disabled: onemogocen }}
      style={({ pressed }) => [
        styles.gumb,
        styles[vrsta],
        pressed && styles.pritisnjen,
        onemogocen && styles.onemogocen,
      ]}>
      <Text style={[styles.besedilo, vrsta === 'sekundarni' && styles.besediloSekundarno]}>
        {naslov}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gumb: {
    minHeight: minVisina,
    paddingVertical: razmiki.s,
    paddingHorizontal: razmiki.m,
    borderRadius: polmeri.m,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  primarni: {
    backgroundColor: barve.primarna,
    borderColor: barve.primarna,
  },
  sekundarni: {
    backgroundColor: barve.povrsina,
    borderColor: barve.primarna,
  },
  nevarnost: {
    backgroundColor: barve.opozorilo,
    borderColor: barve.opozorilo,
  },
  pritisnjen: {
    opacity: 0.85,
  },
  onemogocen: {
    opacity: 0.4,
  },
  besedilo: {
    color: barve.bela,
    fontSize: pisava.besedilo,
    fontWeight: '700',
  },
  besediloSekundarno: {
    color: barve.primarna,
  },
});

import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useNaloge } from '@/context/naloge-kontekst';
import { barve, maxSirina, pisava, polmeri, razmiki } from '@/theme';

/** Pasica za povratno informacijo (uspeh ali napaka), prikazana čez zaslon. */
export function ObvestiloPasica() {
  const { obvestilo } = useNaloge();
  const vstavki = useSafeAreaInsets();

  if (obvestilo === null) return null;

  const jeNapaka = obvestilo.vrsta === 'napaka';

  return (
    <View pointerEvents="none" style={[styles.okvir, { top: vstavki.top + razmiki.s }]}>
      <View
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={[styles.pasica, jeNapaka ? styles.napaka : styles.uspeh]}>
        <Text style={styles.besedilo}>
          {jeNapaka ? '⚠ ' : '✓ '}
          {obvestilo.besedilo}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  okvir: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: razmiki.m,
    zIndex: 100,
  },
  pasica: {
    width: '100%',
    maxWidth: maxSirina,
    paddingVertical: razmiki.s + 4,
    paddingHorizontal: razmiki.m,
    borderRadius: polmeri.m,
    borderWidth: 2,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  uspeh: {
    backgroundColor: barve.uspeh,
    borderColor: barve.bela,
  },
  napaka: {
    backgroundColor: barve.opozorilo,
    borderColor: barve.bela,
  },
  besedilo: {
    color: barve.bela,
    fontSize: pisava.besedilo,
    fontWeight: '700',
  },
});

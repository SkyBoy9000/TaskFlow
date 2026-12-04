import { StyleSheet, Text, View } from 'react-native';

import { barve, pisava, razmiki } from '@/theme';
import { odstotekOpravljenih, Naloga } from '@/utils/pomozne-funkcije';

type NapredekVrsticaProps = {
  naloge: Naloga[];
};

export function NapredekVrstica({ naloge }: NapredekVrsticaProps) {
  const opravljene = naloge.filter((naloga) => naloga.opravljeno).length;
  const odstotek = odstotekOpravljenih(naloge);

  return (
    <View
      accessible
      accessibilityLabel={`Opravljeno ${opravljene} od ${naloge.length} nalog, ${odstotek} odstotkov`}>
      <Text style={styles.besedilo}>
        Opravljeno: {opravljene} / {naloge.length} ({odstotek} %)
      </Text>
      <View style={styles.ozadje}>
        <View style={[styles.polnilo, { width: `${odstotek}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  besedilo: {
    fontSize: pisava.besedilo,
    color: barve.besediloSekundarno,
    marginBottom: razmiki.s,
  },
  ozadje: {
    height: 10,
    borderRadius: 5,
    backgroundColor: barve.obroba,
    overflow: 'hidden',
  },
  polnilo: {
    height: '100%',
    backgroundColor: barve.primarna,
  },
});

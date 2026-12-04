import { StyleSheet, Text, View } from 'react-native';

import { barve, pisava, razmiki } from '@/theme';

type PraznoStanjeProps = {
  naslov: string;
  besedilo?: string;
};

export function PraznoStanje({ naslov, besedilo }: PraznoStanjeProps) {
  return (
    <View style={styles.okvir}>
      <Text style={styles.naslov}>{naslov}</Text>
      {besedilo ? <Text style={styles.besedilo}>{besedilo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  okvir: {
    alignItems: 'center',
    paddingVertical: razmiki.xl,
    paddingHorizontal: razmiki.m,
    gap: razmiki.s,
  },
  naslov: {
    fontSize: pisava.podnaslov,
    fontWeight: '700',
    color: barve.besedilo,
    textAlign: 'center',
  },
  besedilo: {
    fontSize: pisava.besedilo,
    color: barve.besediloSekundarno,
    textAlign: 'center',
  },
});

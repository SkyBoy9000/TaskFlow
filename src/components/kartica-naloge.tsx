import { Pressable, StyleSheet, Text, View } from 'react-native';

import { barve, minVisina, pisava, polmeri, razmiki } from '@/theme';

type KarticaNalogeProps = {
  ime: string;
  cas: string;
  kategorija: string;
  opravljeno: boolean;
  onOdpri: () => void;
  onPrepni: () => void;
};

export function KarticaNaloge({
  ime,
  cas,
  kategorija,
  opravljeno,
  onOdpri,
  onPrepni,
}: KarticaNalogeProps) {
  return (
    <View style={[styles.kartica, opravljeno && styles.karticaOpravljena]}>
      <Pressable
        onPress={onPrepni}
        hitSlop={4}
        accessibilityRole="checkbox"
        accessibilityLabel={`Opravljeno: ${ime}`}
        accessibilityState={{ checked: opravljeno }}
        style={styles.kljukicaOkvir}>
        <View style={[styles.kljukica, opravljeno && styles.kljukicaAktivna]}>
          {opravljeno && <Text style={styles.kljukicaZnak}>✓</Text>}
        </View>
      </Pressable>

      <Pressable
        onPress={onOdpri}
        accessibilityRole="button"
        accessibilityLabel={`Odpri podrobnosti: ${ime}, ob ${cas}`}
        style={styles.vsebina}>
        <Text style={[styles.ime, opravljeno && styles.imePrecrtano]} numberOfLines={2}>
          {ime}
        </Text>
        <Text style={styles.podrobnosti}>
          {cas} · {kategorija}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  kartica: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: barve.povrsina,
    borderWidth: 1,
    borderColor: barve.obroba,
    borderRadius: polmeri.m,
    marginBottom: razmiki.s,
    minHeight: minVisina + razmiki.m,
  },
  karticaOpravljena: {
    backgroundColor: barve.primarnaSvetla,
  },
  kljukicaOkvir: {
    width: minVisina,
    minHeight: minVisina + razmiki.m,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: razmiki.s,
  },
  kljukica: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: barve.primarna,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kljukicaAktivna: {
    backgroundColor: barve.primarna,
  },
  kljukicaZnak: {
    color: barve.bela,
    fontSize: pisava.majhno,
    fontWeight: '700',
  },
  vsebina: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: razmiki.s + 4,
    paddingHorizontal: razmiki.m,
  },
  ime: {
    fontSize: pisava.besedilo,
    fontWeight: '700',
    color: barve.besedilo,
  },
  imePrecrtano: {
    textDecorationLine: 'line-through',
    color: barve.besediloSekundarno,
  },
  podrobnosti: {
    fontSize: pisava.majhno,
    color: barve.besediloSekundarno,
    marginTop: razmiki.xs,
  },
});

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Gumb } from '@/components/gumb';
import { useNaloge } from '@/context/naloge-kontekst';
import { barve, polmeri, razmiki, slogi } from '@/theme';

export default function OAplikaciji() {
  const { naloziTestnePodatke } = useNaloge();
  const [potrditev, setPotrditev] = useState(false);

  const ponastavi = async () => {
    await naloziTestnePodatke();
    setPotrditev(false);
  };

  return (
    <ScrollView contentContainerStyle={slogi.stolpec}>
      <View style={slogi.kartica}>
        <Text style={styles.ime}>TaskFlow</Text>
        <Text style={slogi.besediloSekundarno}>Različica 0.1</Text>
        <Text style={[slogi.besedilo, styles.opis]}>
          Aplikacija za dijake in študente, ki želijo imeti organiziran dan. Naloge se lepo
          povežejo v dnevni načrt, ki ga lahko sproti prilagajaš.
        </Text>
        <Text style={slogi.besedilo}>Avtorja: Amadej Javornik in Marko Adamović (4. TRB)</Text>
      </View>

      <View style={slogi.kartica}>
        <Text style={slogi.podnaslov}>Testni podatki</Text>
        <Text style={[slogi.besedilo, styles.opis]}>
          Naloži vzorčne naloge, da lahko aplikacijo preizkusiš. Trenutne naloge bodo
          zamenjane.
        </Text>
        {potrditev ? (
          <View style={styles.potrditev}>
            <Text style={slogi.besedilo}>Trenutne naloge bodo izgubljene. Nadaljujem?</Text>
            <Gumb naslov="Da, naloži testne podatke" onPress={ponastavi} />
            <Gumb naslov="Prekliči" vrsta="sekundarni" onPress={() => setPotrditev(false)} />
          </View>
        ) : (
          <Gumb
            naslov="Naloži testne podatke"
            vrsta="sekundarni"
            onPress={() => setPotrditev(true)}
          />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ime: {
    fontSize: 32,
    fontWeight: '800',
    color: barve.primarna,
  },
  opis: {
    marginVertical: razmiki.s,
  },
  potrditev: {
    gap: razmiki.s,
    padding: razmiki.m,
    borderRadius: polmeri.m,
    backgroundColor: barve.primarnaSvetla,
  },
});

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Gumb } from '@/components/gumb';
import { ObrazecNaloge } from '@/components/obrazec-naloge';
import { PraznoStanje } from '@/components/prazno-stanje';
import { useNaloge } from '@/context/naloge-kontekst';
import { barve, polmeri, razmiki, slogi } from '@/theme';
import { VnosNaloge } from '@/utils/pomozne-funkcije';

export default function PodrobnostiNaloge() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { naloge, posodobiNalogo, prepniNalogo, odstraniNalogo } = useNaloge();
  const [potrditevBrisanja, setPotrditevBrisanja] = useState(false);

  const naloga = naloge.find((n) => n.id === id);

  if (naloga === undefined) {
    return (
      <View style={slogi.zaslon}>
        <PraznoStanje naslov="Naloge ni več." besedilo="Morda je bila odstranjena." />
        <Gumb naslov="Nazaj na seznam" onPress={() => router.back()} />
      </View>
    );
  }

  const shrani = async (vnos: VnosNaloge) => {
    await posodobiNalogo(naloga.id, vnos);
    router.back();
  };

  const odstrani = async () => {
    await odstraniNalogo(naloga.id);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.okvir}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={slogi.stolpec}>
        <View style={[styles.stanje, naloga.opravljeno && styles.stanjeOpravljeno]}>
          <Text style={styles.stanjeBesedilo}>
            {naloga.opravljeno ? 'Opravljeno ✓' : 'Še ni opravljeno'}
          </Text>
        </View>

        <Gumb
          naslov={naloga.opravljeno ? 'Označi kot neopravljeno' : 'Označi kot opravljeno'}
          vrsta="sekundarni"
          onPress={() => prepniNalogo(naloga.id)}
        />

        <Text style={slogi.podnaslov}>Uredi nalogo</Text>
        <ObrazecNaloge
          key={naloga.id}
          zacetno={{
            ime: naloga.ime,
            opis: naloga.opis,
            cas: naloga.cas,
            kategorija: naloga.kategorija,
          }}
          oznakaGumba="Shrani spremembe"
          onShrani={shrani}
        />

        {potrditevBrisanja ? (
          <View style={styles.potrditev}>
            <Text style={slogi.besedilo}>Res želiš odstraniti to nalogo?</Text>
            <Gumb naslov="Da, odstrani" vrsta="nevarnost" onPress={odstrani} />
            <Gumb
              naslov="Prekliči"
              vrsta="sekundarni"
              onPress={() => setPotrditevBrisanja(false)}
            />
          </View>
        ) : (
          <Gumb
            naslov="Odstrani nalogo"
            vrsta="nevarnost"
            onPress={() => setPotrditevBrisanja(true)}
          />
        )}

        <Gumb naslov="Nazaj" vrsta="sekundarni" onPress={() => router.back()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  okvir: {
    flex: 1,
  },
  stanje: {
    padding: razmiki.m,
    borderRadius: polmeri.m,
    backgroundColor: barve.povrsina,
    borderWidth: 1,
    borderColor: barve.obroba,
  },
  stanjeOpravljeno: {
    backgroundColor: barve.primarnaSvetla,
    borderColor: barve.primarna,
  },
  stanjeBesedilo: {
    fontSize: 18,
    fontWeight: '700',
    color: barve.besedilo,
  },
  potrditev: {
    gap: razmiki.s,
    padding: razmiki.m,
    borderRadius: polmeri.m,
    backgroundColor: barve.opozoriloSvetlo,
    borderWidth: 1,
    borderColor: barve.opozorilo,
  },
});

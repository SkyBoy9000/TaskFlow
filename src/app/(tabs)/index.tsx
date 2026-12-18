import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { Gumb } from '@/components/gumb';
import { IzbirnikKategorije } from '@/components/izbirnik-kategorije';
import { KarticaNaloge } from '@/components/kartica-naloge';
import { NapredekVrstica } from '@/components/napredek-vrstica';
import { PraznoStanje } from '@/components/prazno-stanje';
import { useNaloge } from '@/context/naloge-kontekst';
import { imeKategorije, KategorijaId } from '@/data/kategorije';
import { barve, razmiki, slogi } from '@/theme';
import { razvrstiPoCasu } from '@/utils/pomozne-funkcije';

export default function DanesZaslon() {
  const router = useRouter();
  const { naloge, nalozeno, prepniNalogo } = useNaloge();
  const [filter, setFilter] = useState<KategorijaId | 'vse'>('vse');

  if (!nalozeno) {
    return (
      <View style={styles.nalaganje}>
        <ActivityIndicator size="large" color={barve.primarna} />
        <Text style={slogi.besediloSekundarno}>Nalagam naloge ...</Text>
      </View>
    );
  }

  const prikazane = razvrstiPoCasu(
    filter === 'vse' ? naloge : naloge.filter((naloga) => naloga.kategorija === filter),
  );

  return (
    <View style={slogi.zaslon}>
      <Text style={slogi.naslov}>Današnji načrt</Text>
      <View style={styles.napredek}>
        <NapredekVrstica naloge={naloge} />
      </View>

      <Gumb naslov="+ Dodaj nalogo" onPress={() => router.push('/nova-naloga')} />

      <View style={styles.filter}>
        <IzbirnikKategorije izbrana={filter} onIzberi={setFilter} prikaziVse />
      </View>

      <FlatList
        style={styles.seznam}
        data={prikazane}
        keyExtractor={(naloga) => naloga.id}
        renderItem={({ item }) => (
          <KarticaNaloge
            ime={item.ime}
            cas={item.cas}
            kategorija={imeKategorije(item.kategorija)}
            opravljeno={item.opravljeno}
            onOdpri={() => router.push({ pathname: '/nalaga/[id]', params: { id: item.id } })}
            onPrepni={() => prepniNalogo(item.id)}
          />
        )}
        ListEmptyComponent={
          naloge.length === 0 ? (
            <PraznoStanje
              naslov="Za danes nimaš nalog."
              besedilo="Tapni »Dodaj nalogo« in dodaj prvo."
            />
          ) : (
            <PraznoStanje
              naslov="V tej kategoriji ni nalog."
              besedilo="Izberi drugo kategorijo ali dodaj novo nalogo."
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  nalaganje: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: razmiki.m,
  },
  napredek: {
    marginTop: razmiki.s,
    marginBottom: razmiki.m,
  },
  filter: {
    marginTop: razmiki.m,
  },
  seznam: {
    marginTop: razmiki.m,
  },
});

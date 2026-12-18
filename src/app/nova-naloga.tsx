import { useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';

import { ObrazecNaloge } from '@/components/obrazec-naloge';
import { useNaloge } from '@/context/naloge-kontekst';
import { slogi } from '@/theme';
import { VnosNaloge } from '@/utils/pomozne-funkcije';

export default function NovaNalogaZaslon() {
  const router = useRouter();
  const { dodajNalogo } = useNaloge();

  const shrani = async (vnos: VnosNaloge) => {
    await dodajNalogo(vnos);
    // Po shranjevanju se vrnemo na začetni zaslon, kjer je nova naloga že na seznamu.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.okvir}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={slogi.stolpec}>
        <Text style={slogi.naslov}>Nova naloga</Text>
        <ObrazecNaloge oznakaGumba="Shrani nalogo" onShrani={shrani} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  okvir: {
    flex: 1,
  },
});

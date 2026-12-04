import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Gumb } from '@/components/gumb';
import { IzbirnikKategorije } from '@/components/izbirnik-kategorije';
import { KategorijaId } from '@/data/kategorije';
import { useNaloge } from '@/context/naloge-kontekst';
import { barve, razmiki, slogi } from '@/theme';
import {
  NAJVEC_ZNAKOV_IMENA,
  NAJVEC_ZNAKOV_OPISA,
  NapakeObrazca,
  ocistiVnos,
  preveriVnos,
  VnosNaloge,
} from '@/utils/pomozne-funkcije';

type ObrazecNalogeProps = {
  /** Začetne vrednosti (pri urejanju obstoječe naloge). */
  zacetno?: VnosNaloge;
  oznakaGumba: string;
  onShrani: (vnos: VnosNaloge) => Promise<void>;
  /** Po uspešnem shranjevanju izprazni polja (pri dodajanju nove naloge). */
  izprazniPoShranjevanju?: boolean;
};

const PRAZEN_VNOS: VnosNaloge = { ime: '', opis: '', cas: '', kategorija: 'sola' };

export function ObrazecNaloge({
  zacetno = PRAZEN_VNOS,
  oznakaGumba,
  onShrani,
  izprazniPoShranjevanju = false,
}: ObrazecNalogeProps) {
  const { pokaziObvestilo } = useNaloge();
  const [ime, setIme] = useState(zacetno.ime);
  const [opis, setOpis] = useState(zacetno.opis);
  const [cas, setCas] = useState(zacetno.cas);
  const [kategorija, setKategorija] = useState<KategorijaId>(zacetno.kategorija);
  const [napake, setNapake] = useState<NapakeObrazca>({});

  const spremeniPolje = (polje: keyof NapakeObrazca, nastavi: (vrednost: string) => void) => {
    return (vrednost: string) => {
      nastavi(vrednost);
      // Napaka izgine, ko uporabnik začne popravljati polje.
      setNapake((trenutne) => ({ ...trenutne, [polje]: undefined }));
    };
  };

  const shrani = async () => {
    const vnos: VnosNaloge = { ime, opis, cas, kategorija };
    const najdeneNapake = preveriVnos(vnos);
    setNapake(najdeneNapake);

    if (Object.keys(najdeneNapake).length > 0) {
      pokaziObvestilo('napaka', 'Vnos ni veljaven. Popravi označena polja.');
      return;
    }

    await onShrani(ocistiVnos(vnos));

    if (izprazniPoShranjevanju) {
      setIme('');
      setOpis('');
      setCas('');
      setKategorija('sola');
    }
  };

  return (
    <View style={styles.obrazec}>
      <View>
        <Text style={slogi.oznaka}>Ime naloge</Text>
        <TextInput
          style={[slogi.polje, napake.ime ? slogi.poljeNapaka : null]}
          value={ime}
          onChangeText={spremeniPolje('ime', setIme)}
          placeholder="npr. Domača naloga"
          placeholderTextColor={barve.besediloSekundarno}
          maxLength={NAJVEC_ZNAKOV_IMENA + 10}
          accessibilityLabel="Ime naloge"
        />
        {napake.ime ? <Text style={slogi.napakaBesedilo}>{napake.ime}</Text> : null}
      </View>

      <View>
        <Text style={slogi.oznaka}>Ura (HH:MM)</Text>
        <TextInput
          style={[slogi.polje, napake.cas ? slogi.poljeNapaka : null]}
          value={cas}
          onChangeText={spremeniPolje('cas', setCas)}
          placeholder="npr. 08:30"
          placeholderTextColor={barve.besediloSekundarno}
          keyboardType="numbers-and-punctuation"
          maxLength={5}
          accessibilityLabel="Ura naloge"
        />
        {napake.cas ? <Text style={slogi.napakaBesedilo}>{napake.cas}</Text> : null}
      </View>

      <View>
        <Text style={slogi.oznaka}>Kategorija</Text>
        <IzbirnikKategorije izbrana={kategorija} onIzberi={(id) => id !== 'vse' && setKategorija(id)} />
      </View>

      <View>
        <Text style={slogi.oznaka}>Opis (neobvezno)</Text>
        <TextInput
          style={[slogi.polje, styles.opis, napake.opis ? slogi.poljeNapaka : null]}
          value={opis}
          onChangeText={spremeniPolje('opis', setOpis)}
          placeholder="Dodatne podrobnosti"
          placeholderTextColor={barve.besediloSekundarno}
          multiline
          maxLength={NAJVEC_ZNAKOV_OPISA + 50}
          accessibilityLabel="Opis naloge"
        />
        {napake.opis ? <Text style={slogi.napakaBesedilo}>{napake.opis}</Text> : null}
      </View>

      <Gumb naslov={oznakaGumba} onPress={shrani} />
    </View>
  );
}

const styles = StyleSheet.create({
  obrazec: {
    gap: razmiki.m,
  },
  opis: {
    minHeight: 96,
    paddingTop: razmiki.s + 4,
    textAlignVertical: 'top',
  },
});

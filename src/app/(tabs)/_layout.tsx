import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { ColorValue, Platform } from 'react-native';

import { barve, pisava } from '@/theme';

type ImeIkone = keyof typeof Ionicons.glyphMap;

function ikonaZavihka(ime: ImeIkone) {
  return function IkonaZavihka({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={ime} size={size} color={typeof color === 'string' ? color : barve.primarna} />;
  };
}

export default function ZavihkiLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: barve.primarna },
        headerTintColor: barve.bela,
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: barve.primarna,
        tabBarInactiveTintColor: barve.besediloSekundarno,
        tabBarLabelStyle: { fontSize: pisava.majhno - 2, fontWeight: '600' },
        // V spletnem pogledu je privzeta vrstica prenizka in odreže napise.
        tabBarStyle: Platform.OS === 'web' ? { height: 72, paddingTop: 6, paddingBottom: 8 } : undefined,
        sceneStyle: { backgroundColor: barve.ozadje },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Danes', tabBarIcon: ikonaZavihka('today-outline') }}
      />
      <Tabs.Screen
        name="dodaj"
        options={{ title: 'Nova naloga', tabBarIcon: ikonaZavihka('add-circle-outline') }}
      />
      <Tabs.Screen
        name="o-aplikaciji"
        options={{ title: 'O aplikaciji', tabBarIcon: ikonaZavihka('information-circle-outline') }}
      />
    </Tabs>
  );
}

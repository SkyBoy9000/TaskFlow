import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ObvestiloPasica } from '@/components/obvestilo-pasica';
import { NalogeProvider } from '@/context/naloge-kontekst';
import { barve } from '@/theme';

export default function RootLayout() {
  return (
    <NalogeProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: barve.primarna },
          headerTintColor: barve.bela,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: barve.ozadje },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="nova-naloga"
          options={{ title: 'Nova naloga', headerBackTitle: 'Nazaj' }}
        />
        <Stack.Screen
          name="nalaga/[id]"
          options={{ title: 'Podrobnosti naloge', headerBackTitle: 'Nazaj' }}
        />
      </Stack>
      <ObvestiloPasica />
    </NalogeProvider>
  );
}

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="stat-detail"
        options={{
          headerBackTitle: 'Dashboard',
          headerStyle: { backgroundColor: '#111111' },
          headerTintColor: '#F0F0F0',
          headerTitleStyle: { fontWeight: '700', letterSpacing: 1 },
        }}
      />
      <Stack.Screen
        name="dashboard"
        options={{
          title: 'HMIG.FIT',
          headerBackTitle: 'User',
          headerStyle: { backgroundColor: '#111111' },
          headerTintColor: '#F0F0F0',
          headerTitleStyle: { fontWeight: '700', letterSpacing: 1 },
        }}
      />
      <Stack.Screen
        name="LogWorkout"
        options={{
          title: 'HMIG.FIT',
          headerBackTitle: 'Dashboard',
          headerStyle: { backgroundColor: '#111111' },
          headerTintColor: '#F0F0F0',
          headerTitleStyle: { fontWeight: '700', letterSpacing: 1 },
        }}
      />
    </Stack>
  );
}

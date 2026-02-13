import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="product/[id]"
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack>
  );
}
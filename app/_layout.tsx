import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />     {/* Splash */}
      <Stack.Screen name="login" />     {/* Login */}
      <Stack.Screen name="(tabs)" />    {/* App */}
    </Stack>
  );
}
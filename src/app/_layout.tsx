
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="auth/LoginScreen" />
        <Stack.Screen name="auth/RegisterScreen" />
        <Stack.Screen name="auth/EmailverificationScreen" />
        <Stack.Screen name="legal/privacy" />
        <Stack.Screen name="legal/terms" />
        <Stack.Screen name="onboarding/stepone" />
        <Stack.Screen name="onboarding/steptwo" />
        <Stack.Screen name="onboarding/stepthree" />
        <Stack.Screen name="profile/posts" />
        <Stack.Screen name="profile/followers" />
        <Stack.Screen name="profile/following" />
      </Stack>
    </>
  );
}

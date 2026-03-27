import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="tenant/tenantlog" />
      <Stack.Screen name="tenant/dashboard/tenantHome" />
      <Stack.Screen name="landlord/landlordlog" />
    </Stack>
  );
}

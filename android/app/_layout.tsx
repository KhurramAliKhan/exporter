import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";

export default function RootLayout() {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 2 } } }));
  return <QueryClientProvider client={client}><StatusBar style="dark"/><Stack screenOptions={{ headerShadowVisible: false }}><Stack.Screen name="(tabs)" options={{ headerShown: false }}/></Stack></QueryClientProvider>;
}

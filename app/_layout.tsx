import { Tabs, Stack } from "expo-router";
import { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="(tabs)/dashboard" options={{ title: "Dashboard" }} />
        <Tabs.Screen name="(tabs)/log" options={{ title: "Log" }} />
        <Tabs.Screen name="(tabs)/calendar" options={{ title: "Calendar" }} />
        <Tabs.Screen name="(tabs)/settings" options={{ title: "Settings" }} />
      </Tabs>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}

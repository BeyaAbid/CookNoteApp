import React, { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import BootSplash from "react-native-bootsplash";
import { ThemeProvider } from "./src/theme";
import { RootNavigator } from "./src/navigation";
import { useAuthStore } from "./src/store/useAuthStore";
import { useRecipesStore } from "./src/store/useRecipesStore";
import { useFavoritesStore } from "./src/store/useFavoritesStore";
import { useShoppingStore } from "./src/store/useShoppingStore";
import { useJournalStore } from "./src/store/useJournalStore";
const stores = [
  useAuthStore.persist,
  useRecipesStore.persist,
  useFavoritesStore.persist,
  useShoppingStore.persist,
  useJournalStore.persist,
];
export default function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const check = () => {
      if (stores.every((s) => s.hasHydrated())) setReady(true);
    };
    const unsub = stores.map((s) => s.onFinishHydration(check));
    check();
    return () => unsub.forEach((fn) => fn());
  }, []);
  useEffect(() => {
    if (ready) void BootSplash.hide({ fade: true });
  }, [ready]);
  if (!ready) return null;
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

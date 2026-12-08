<<<<<<< HEAD
import './global.css';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from '@/navigation/AppNavigator';
import PlaybackTicker from '@/views/components/PlaybackTicker';
import { theme } from '@/utils/theme';
import { supabase } from '@/services/supabase';
import { initializeDatabase, getFavoriteIds } from '@/services/database';
import { useAuthStore } from '@/store/authStore';
import { usePlayerStore } from '@/store/playerStore';
import { useSettingsStore } from '@/store/settingsStore';
import { loadAppleMusicCatalog } from '@/services/appleMusicCatalog';
import { SongRepository } from '@/repositories/SongRepository';
import { configureAudioPlayback } from '@/services/audioPlayback';
import { syncFavorites } from '@/services/syncService';

const navTheme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: theme.background } };
export default function App() {
  const loading = useAuthStore((state) => state.loading);
  useEffect(() => {
    let mounted = true;
    let subscription;
    async function boot() {
      try {
        await initializeDatabase();
        try {
          const catalogue = await loadAppleMusicCatalog();
          SongRepository.setCatalogue(catalogue);
        } catch {}
        try {
          await configureAudioPlayback(
            (status) => usePlayerStore.getState().setAudioStatus(status),
            () => {
              const playerState = usePlayerStore.getState();
              if (useSettingsStore.getState().autoplay && playerState.queue.length > 1) playerState.next();
              else usePlayerStore.setState({ isPlaying: false, position: 0 });
            }
          );
        } catch {}
        const [favoriteIds] = await Promise.all([getFavoriteIds(), useSettingsStore.getState().hydrate()]);
        usePlayerStore.getState().hydrateFavorites(favoriteIds);
        const { data } = await supabase.auth.getSession();
        if (mounted) useAuthStore.getState().setUser(data.session?.user || null);
        if (data.session?.user) {
          try {
            await syncFavorites();
            const refreshedFavorites = await getFavoriteIds();
            if (mounted) usePlayerStore.getState().hydrateFavorites(refreshedFavorites);
          } catch {}
        }
        const authState = supabase.auth.onAuthStateChange((_event, session) => {
          if (mounted) useAuthStore.getState().setUser(session?.user || null);
        });
        subscription = authState.data.subscription;
      } catch {
        if (mounted) useAuthStore.getState().setUser(null);
      }
    }
    boot();
    return () => { mounted = false; subscription?.unsubscribe(); };
  }, []);
  return (
    <SafeAreaProvider>
      <View className="flex-1 items-center bg-line">
        <View className="w-full max-w-[430px] flex-1">
          {loading ? <View className="flex-1 items-center justify-center"><ActivityIndicator size="large" color={theme.accent} /></View> : <NavigationContainer theme={navTheme}><AppNavigator /></NavigationContainer>}
          {!loading && <PlaybackTicker />}
        </View>
      </View>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
=======
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
>>>>>>> origin/master

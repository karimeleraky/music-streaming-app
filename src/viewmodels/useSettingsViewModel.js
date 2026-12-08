import { Alert } from 'react-native';
import { useAuthStore } from '@/store/authStore';
import { useSettingsStore } from '@/store/settingsStore';
import { APP_VERSION, STREAM_QUALITIES } from '@/utils/constants';
import { getDeviceDetails } from '@/services/deviceInfo';
import { syncFavorites, syncPlaylists, syncSettings } from '@/services/syncService';
export default function useSettingsViewModel() {
  const user = useAuthStore((state) => state.user);
  const signOutAction = useAuthStore((state) => state.signOut);
  const autoplay = useSettingsStore((state) => state.autoplay); const wifiOnly = useSettingsStore((state) => state.wifiOnly);
  const newReleases = useSettingsStore((state) => state.newReleases); const quality = useSettingsStore((state) => state.quality);
  const setAutoplay = useSettingsStore((state) => state.setAutoplay); const setWifiOnly = useSettingsStore((state) => state.setWifiOnly);
  const setNewReleases = useSettingsStore((state) => state.setNewReleases); const setQuality = useSettingsStore((state) => state.setQuality);
  async function syncNow() {
    try { const favorites = await syncFavorites(); await syncPlaylists(); await syncSettings(); Alert.alert('Sync complete', `Favorites uploaded: ${favorites.uploaded}. Favorites downloaded: ${favorites.downloaded}.`); }
    catch (error) { Alert.alert('Sync failed', error.message || 'Please check your connection and try again.'); }
  }
  async function signOut() { try { await signOutAction(); } catch (error) { Alert.alert('Sign out failed', error.message || 'Please try again.'); } }
  return { name: user?.name ?? '', email: user?.email ?? '', version: APP_VERSION, device: getDeviceDetails(), qualities: STREAM_QUALITIES,
    autoplay, wifiOnly, newReleases, quality, setAutoplay, setWifiOnly, setNewReleases, setQuality, signOut, syncNow };
}

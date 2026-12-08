import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '@/views/components/ui/Screen';
import PlaylistCard from '@/views/components/PlaylistCard';
import { PlaylistRepository } from '@/repositories/PlaylistRepository';
import { useAuthStore } from '@/store/authStore';
import { syncPlaylists } from '@/services/syncService';
import { theme } from '@/utils/theme';

export default function PlaylistPickerScreen({ route, navigation }) {
  const { songId, songTitle } = route.params;
  const user = useAuthStore((state) => state.user);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  useFocusEffect(useCallback(() => {
    let active = true;
    PlaylistRepository.load(user?.id)
      .then((items) => { if (active) setPlaylists(items); })
      .catch(() => Alert.alert('Unable to load playlists', 'Please try again.'))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user?.id]));

  async function addToPlaylist(playlist) {
    if (playlist.songIds.map(String).includes(String(songId))) {
      Alert.alert('Already added', 'This song is already in that playlist.');
      return;
    }
    try {
      setBusyId(String(playlist.id));
      await PlaylistRepository.addSongs(playlist.id, [songId], user.id);
      try { await syncPlaylists(); } catch {}
      Alert.alert('Song added', `${songTitle} was added to ${playlist.name}.`, [
        { text: 'Done', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Unable to add song', error.message || 'Please try again.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Screen>
      <View className="flex-row items-center px-4 pt-2 pb-4">
        <Pressable onPress={() => navigation.goBack()} className="h-10 w-10 items-center justify-center">
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </Pressable>
        <View className="ml-2 flex-1">
          <Text className="text-xl font-bold text-ink">Add to playlist</Text>
          <Text numberOfLines={1} className="text-sm text-ink-secondary">{songTitle}</Text>
        </View>
      </View>
      {loading ? (
        <View className="flex-1 items-center justify-center"><ActivityIndicator color={theme.accent} size="large" /></View>
      ) : (
        <FlatList
          data={playlists}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          ListEmptyComponent={<Text className="p-4 text-center text-ink-secondary">Create a playlist first in Library.</Text>}
          renderItem={({ item }) => (
            <Pressable disabled={Boolean(busyId)} onPress={() => addToPlaylist(item)} className="mb-3 flex-row items-center rounded-2xl bg-surface p-3">
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Ionicons name="musical-notes" size={22} color={theme.accent} />
              </View>
              <View className="ml-3 flex-1">
                <Text className="font-semibold text-ink">{item.name}</Text>
                <Text className="text-sm text-ink-secondary">{item.songCount} {item.songCount === 1 ? 'song' : 'songs'}</Text>
              </View>
              {busyId === String(item.id) ? <ActivityIndicator color={theme.accent} /> : <Ionicons name="add-circle-outline" size={24} color={theme.accent} />}
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}

import { FlatList, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '@/views/components/ui/Screen';
import EmptyState from '@/views/components/ui/EmptyState';
import SongItem from '@/views/components/SongItem';
import useSongActions from '@/viewmodels/useSongActions';
import { SongRepository } from '@/repositories/SongRepository';
import { usePlayerStore } from '@/store/playerStore';
import { theme } from '@/utils/theme';

export default function QueueScreen({ navigation }) {
  const queue = usePlayerStore((state) => state.queue);
  const currentId = usePlayerStore((state) => state.currentId);
  const setQueue = usePlayerStore((state) => state.setQueue);
  const removeFromQueue = usePlayerStore((state) => state.removeFromQueue);
  const { openSong, showSongMenu } = useSongActions();
  const songs = SongRepository.getSongsByIds(queue);

  return (
    <Screen>
      <View className="flex-row items-center px-4 pt-2 pb-4">
        <Pressable onPress={() => navigation.goBack()} className="h-10 w-10 items-center justify-center">
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </Pressable>
        <View className="ml-2 flex-1">
          <Text className="text-2xl font-bold text-ink">Playing Queue</Text>
          <Text className="text-sm text-ink-secondary">{songs.length} tracks</Text>
        </View>
        {songs.length > 0 ? (
          <Pressable onPress={() => setQueue(currentId ? [String(currentId)] : [])}>
            <Text className="font-semibold text-danger">Clear</Text>
          </Pressable>
        ) : null}
      </View>
      <FlatList
        data={songs}
        keyExtractor={(song) => String(song.id)}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 }}
        ListEmptyComponent={<EmptyState icon="list-outline" title="Queue is empty" message="Use a song's three-dot menu to add it to the queue." />}
        renderItem={({ item }) => (
          <View className="flex-row items-center">
            <View className="flex-1">
              <SongItem
                song={item}
                active={String(currentId) === String(item.id)}
                onPress={() => openSong(item.id)}
                onMore={() => showSongMenu(item)}
              />
            </View>
            <Pressable onPress={() => removeFromQueue(item.id)} className="h-10 w-10 items-center justify-center">
              <Ionicons name="close-circle-outline" size={22} color={theme.textMuted} />
            </Pressable>
          </View>
        )}
      />
    </Screen>
  );
}

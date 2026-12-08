import { FlatList, Text, View, Pressable, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '@/views/components/ui/Screen';
import AppButton from '@/views/components/ui/AppButton';
import EmptyState from '@/views/components/ui/EmptyState';
import SongItem from '@/views/components/SongItem';
import usePlaylistViewModel from '@/viewmodels/usePlaylistViewModel';
import useSongActions from '@/viewmodels/useSongActions';
import { theme } from '@/utils/theme';

export default function PlaylistDetailsScreen({ route, navigation }) {
  const { playlistId } = route.params;

  const {
    playlist,
    playlistSongs,
    availableSongs,
    selectedIds,
    addMode,
    setAddMode,
    toggleSong,
    addSelectedSongs,
    removeSong,
    loading,
    saving,
    error,
    message,
    reload,
  } = usePlaylistViewModel(playlistId);

  const { openSong, currentId, showSongMenu } = useSongActions({ playlistId, onRemoved: reload });

  if (loading) {
    return (
      <Screen>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      </Screen>
    );
  }

  if (!playlist) {
    return (
      <Screen>
        <View className="p-4">
          <AppButton
            label="Go back"
            icon="arrow-back"
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
          <Text className="mt-4 text-base text-danger">
            {error || 'Playlist not found.'}
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={addMode ? availableSongs : playlistSongs}
        keyExtractor={(song) => String(song.id)}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 24,
          flexGrow: 1,
        }}
        ListHeaderComponent={
          <View className="pb-4 pt-2">
            <Pressable
              onPress={() => navigation.goBack()}
              className="mb-4 flex-row items-center"
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color={theme.text}
              />
              <Text className="ml-2 text-base text-ink">Library</Text>
            </Pressable>

            <Text className="text-3xl font-bold text-ink">
              {playlist.name}
            </Text>

            <Text className="mt-1 text-base text-ink-secondary">
              {playlist.songCount} {playlist.songCount === 1 ? 'song' : 'songs'}
            </Text>

            <AppButton
              className="mt-4"
              label={addMode ? 'Cancel adding songs' : 'Add Songs'}
              icon={addMode ? 'close' : 'add'}
              variant={addMode ? 'secondary' : 'primary'}
              onPress={() => {
                setAddMode(!addMode);
              }}
            />

            {addMode ? (
              <View className="mt-3">
                <Text className="mb-3 text-sm text-ink-secondary">
                  Select songs from your music catalogue.
                </Text>

                <AppButton
                  label={`Add selected (${selectedIds.length})`}
                  icon="checkmark"
                  disabled={saving || selectedIds.length === 0}
                  onPress={addSelectedSongs}
                />
              </View>
            ) : null}

            {error ? (
              <Text className="mt-3 text-sm text-danger">{error}</Text>
            ) : null}

            {message ? (
              <Text className="mt-3 text-sm text-ink-secondary">
                {message}
              </Text>
            ) : null}

            <Text className="mt-5 text-xl font-bold text-ink">
              {addMode ? 'Available Songs' : 'Playlist Songs'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon={addMode ? 'musical-notes-outline' : 'list-outline'}
            title={addMode ? 'No available songs' : 'Playlist is empty'}
            message={
              addMode
                ? 'All catalogue songs are already in this playlist.'
                : 'Add songs from your music catalogue to get started.'
            }
          />
        }
        renderItem={({ item }) => (
          <View className="flex-row items-center">
            {addMode ? (
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{
                  checked: selectedIds.includes(String(item.id)),
                }}
                onPress={() => toggleSong(item.id)}
                className="mr-3 h-10 w-10 items-center justify-center"
              >
                <Ionicons
                  name={
                    selectedIds.includes(String(item.id))
                      ? 'checkbox'
                      : 'square-outline'
                  }
                  size={24}
                  color={theme.accent}
                />
              </Pressable>
            ) : null}

            <View className="flex-1">
              <SongItem
                song={item}
                active={currentId === item.id}
                onPress={() => {
                  if (!addMode) openSong(item.id);
                }}
                onMore={!addMode ? () => showSongMenu(item) : undefined}
              />
            </View>

            {!addMode ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Remove ${item.title} from playlist`}
                disabled={saving}
                onPress={() => removeSong(item.id)}
                className="ml-2 h-10 w-10 items-center justify-center"
              >
                <Ionicons
                  name="trash-outline"
                  size={21}
                  color={theme.danger}
                />
              </Pressable>
            ) : null}
          </View>
        )}
      />
    </Screen>
  );
}

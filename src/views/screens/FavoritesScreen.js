import { FlatList, Text, View } from 'react-native';
import AppButton from '@/views/components/ui/AppButton';
import EmptyState from '@/views/components/ui/EmptyState';
import Screen from '@/views/components/ui/Screen';
import SongItem from '@/views/components/SongItem';
import useFavoritesViewModel from '@/viewmodels/useFavoritesViewModel';
import useSongActions from '@/viewmodels/useSongActions';

const CONTENT = { flexGrow: 1, paddingHorizontal: 16, paddingBottom: 24 };

export default function FavoritesScreen({ navigation }) {
  const { songs, countText } = useFavoritesViewModel();
  const { currentId, openSong, isFavorite, toggleFavorite, showSongMenu } = useSongActions();

  const header = (
    <View className="pb-3 pt-2">
      <Text className="text-3xl font-bold text-ink">Favorites</Text>
      <Text className="mt-1 text-base text-ink-secondary">{countText}</Text>
      {songs.length > 0 ? (
        <AppButton
          className="mt-4"
          label="Play favorites"
          icon="play"
          onPress={() => openSong(songs[0].id)}
        />
      ) : null}
    </View>
  );

  return (
    <Screen>
      <FlatList
        data={songs}
        keyExtractor={(song) => song.id}
        contentContainerStyle={CONTENT}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="No favorites yet"
            message="Tap the heart on any song to keep it here."
          >
            <AppButton
              variant="secondary"
              label="Browse music"
              icon="search"
              onPress={() => navigation.navigate('Search')}
            />
          </EmptyState>
        }
        renderItem={({ item }) => (
          <SongItem
            song={item}
            active={currentId === item.id}
            onPress={() => openSong(item.id)}
            favorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onMore={() => showSongMenu(item)}
          />
        )}
      />
    </Screen>
  );
}

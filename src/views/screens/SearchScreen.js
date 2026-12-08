import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Chip from '@/views/components/ui/Chip';
import EmptyState from '@/views/components/ui/EmptyState';
import Screen from '@/views/components/ui/Screen';
import GenreCard from '@/views/components/GenreCard';
import SongCard from '@/views/components/SongCard';
import useSearchViewModel from '@/viewmodels/useSearchViewModel';
import useSongActions from '@/viewmodels/useSongActions';
import { theme } from '@/utils/theme';

const CONTENT = { paddingHorizontal: 16, paddingBottom: 24 };
const GRID_ROW = { justifyContent: 'space-between' };

export default function SearchScreen({ navigation }) {
  const {
    query, setQuery, type, setType, types,
    genres, selectedGenre, toggleGenre, results, heading, loading, error, retry,
  } = useSearchViewModel();

  const { showSongMenu, openSong } = useSongActions();

  const header = (
    <View>
      <Text className="mb-4 mt-2 text-3xl font-bold text-ink">Find music</Text>
      <View className="h-12 flex-row items-center rounded-2xl bg-surface px-4">
        <Ionicons name="search" size={20} color={theme.textMuted} />
        <TextInput
          accessibilityLabel="Search songs, artists and albums"
          className="ml-3 h-full flex-1 text-base text-ink"
          placeholder="Songs, artists, albums"
          placeholderTextColor={theme.textMuted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          autoCorrect={false}
        />
        {query !== '' ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setQuery('')}
            hitSlop={10}
          >
            <Ionicons name="close-circle" size={20} color={theme.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <View className="mt-4 flex-row">
        {types.map((name) => (
          <Chip
            key={name}
            label={name}
            selected={type === name}
            onPress={() => setType(name)}
          />
        ))}
      </View>

      <Text className="mb-2.5 mt-5 text-lg font-bold text-ink">Genres</Text>
      <FlatList
        data={genres}
        keyExtractor={(genre) => genre.name}
        horizontal
        showsHorizontalScrollIndicator={false}
        className="grow-0"
        renderItem={({ item }) => (
          <GenreCard
            name={item.name}
            color={item.color}
            selected={selectedGenre === item.name}
            onPress={() => toggleGenre(item.name)}
          />
        )}
      />

      <Text className="mb-2.5 mt-5 text-lg font-bold text-ink">{heading}</Text>
    </View>
  );

  return (
    <Screen>
      <FlatList
        data={results}
        keyExtractor={(song) => song.id}
        numColumns={2}
        columnWrapperStyle={GRID_ROW}
        contentContainerStyle={CONTENT}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={header}
        ListEmptyComponent={
          loading ? (
            <View className="items-center py-8"><ActivityIndicator /><Text className="mt-3 text-ink-secondary">Searching YouTube…</Text></View>
          ) : error ? (
            <View className="items-center py-6">
              <EmptyState icon="search" title="Music search unavailable" message={error} />
              <Pressable accessibilityRole="button" onPress={retry} className="mt-3 rounded-xl bg-accent px-5 py-3">
                <Text className="font-semibold text-white">Retry</Text>
              </Pressable>
            </View>
          ) : (
            <EmptyState icon="search" title="No songs found" message="Try another word or clear the filters." />
          )
        }
        renderItem={({ item }) => (
          <SongCard
            song={item}
            onPress={() => openSong(item.id)}
            onMore={() => showSongMenu(item)}
          />
        )}
      />
    </Screen>
  );
}

import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import SongCard from '../components/SongCard';
import GenreCard from '../components/GenreCard';
import useSearchViewModel from '../../viewmodels/useSearchViewModel';
import { theme } from '../../utils/theme';

export default function SearchScreen({ navigation }) {
  const {
    query, setQuery, type, setType, types,
    genres, selectedGenre, toggleGenre, results, heading,
    loading, error, retry,
  } = useSearchViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find music</Text>
      <TextInput
        style={styles.input}
        placeholder="Songs, artists, albums"
        placeholderTextColor={theme.textMuted}
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.chipsRow}>
        {types.map((name) => (
          <TouchableOpacity
            key={name}
            style={[styles.chip, type === name && styles.chipSelected]}
            onPress={() => setType(name)}
          >
            <Text style={[styles.chipText, type === name && styles.chipTextSelected]}>
              {name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Genres</Text>
      <FlatList
        data={genres}
        keyExtractor={(genre) => genre.name}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.genreList}
        renderItem={({ item }) => (
          <GenreCard
            name={item.name}
            color={item.color}
            selected={selectedGenre === item.name}
            onPress={() => toggleGenre(item.name)}
          />
        )}
      />

      <Text style={styles.sectionTitle}>{heading}</Text>

      {/* Loading state */}
      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.accent} />
          <Text style={styles.empty}>Loading music...</Text>
        </View>
      )}

      {/* Error state */}
      {!loading && error !== '' && (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={retry}>
            <Text style={styles.retryText}>Try again</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Results (or "No songs found" when the list is empty) */}
      {!loading && error === '' && (
      <FlatList
        data={results}
        keyExtractor={(song) => song.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => (
          <SongCard
            song={item}
            onPress={() => navigation.navigate('Artist', { artistName: item.artist })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No songs found</Text>}
      />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    color: theme.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: theme.surface,
    color: theme.text,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  chip: {
    backgroundColor: theme.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: theme.accent,
  },
  chipText: {
    color: theme.textSecondary,
    fontSize: 14,
  },
  chipTextSelected: {
    color: theme.onAccent,
    fontWeight: '600',
  },
  sectionTitle: {
    color: theme.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  genreList: {
    flexGrow: 0,
    flexShrink: 0,
    height: 52,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  center: {
    alignItems: 'center',
    marginTop: 32,
  },
  errorText: {
    color: '#C62828',
    textAlign: 'center',
    fontSize: 16,
  },
  retryButton: {
    backgroundColor: theme.accent,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 14,
  },
  retryText: {
    color: theme.onAccent,
    fontSize: 15,
    fontWeight: '600',
  },
  empty: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
  },
});
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import SongCard from '../components/SongCard';
import GenreCard from '../components/GenreCard';
import { SONGS } from '../../utils/mockData';
import { theme } from '../../utils/theme';

const TYPES = ['All', 'Songs', 'Artists', 'Albums'];

// TEMPORARY data. Later it will come from the repository / ViewModel.
const GENRES = [
  { name: 'Pop', color: '#E5446D' },
  { name: 'Rock', color: '#F08A24' },
  { name: 'Hip-Hop', color: '#D4A017' },
  { name: 'Electronic', color: '#2BAE66' },
  { name: 'Jazz', color: '#1B9AAA' },
  { name: 'Classical', color: '#3D6FE0' },
  { name: 'Oriental', color: '#6C4DFF' },
  { name: 'Chill', color: '#B5479E' },
];

// TEMPORARY filtering inside the screen, it will move to the ViewModel
function matchesQuery(song, type, text) {
  if (text === '') return true;
  const title = song.title.toLowerCase().includes(text);
  const artist = song.artist.toLowerCase().includes(text);
  const album = song.album.toLowerCase().includes(text);
  if (type === 'Songs') return title;
  if (type === 'Artists') return artist;
  if (type === 'Albums') return album;
  return title || artist || album;
}

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState(null);

  const text = query.trim().toLowerCase();
  const results = SONGS.filter(
    (song) =>
      matchesQuery(song, type, text) &&
      (selectedGenre === null || song.genre === selectedGenre)
  );

  const heading = text !== '' ? 'Results' : selectedGenre ?? 'Trending now';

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
        {TYPES.map((name) => (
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
        data={GENRES}
        keyExtractor={(genre) => genre.name}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.genreList}
        renderItem={({ item }) => (
          <GenreCard
            name={item.name}
            color={item.color}
            selected={selectedGenre === item.name}
            onPress={() => setSelectedGenre(selectedGenre === item.name ? null : item.name)}
          />
        )}
      />

      <Text style={styles.sectionTitle}>{heading}</Text>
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
  empty: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
  },
});
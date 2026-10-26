import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import SongItem from '../components/SongItem';
import GenreCard from '../components/GenreCard';
import { theme } from '../../utils/theme';

const FILTERS = ['All', 'Songs', 'Artists', 'Albums'];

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

const SONGS = [
  { id: '1', title: 'Velvet Morning', artist: 'Jaylen Rose', artwork: 'https://picsum.photos/seed/1/200', duration: 205 },
  { id: '2', title: 'Neon Streets', artist: 'Luna Vale', artwork: 'https://picsum.photos/seed/2/200', duration: 188 },
  { id: '3', title: 'Paper Planes', artist: 'The Circuit', artwork: 'https://picsum.photos/seed/3/200', duration: 240 },
  { id: '4', title: 'Slow Tides', artist: 'Mira Sol', artwork: 'https://picsum.photos/seed/4/200', duration: 172 },
  { id: '5', title: 'Golden Hour', artist: 'Jaylen Rose', artwork: 'https://picsum.photos/seed/5/200', duration: 219 },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('All');

  // TEMPORARY filtering inside the screen, it will move to the ViewModel
  const text = query.trim().toLowerCase();
  const results = SONGS.filter(
    (song) =>
      song.title.toLowerCase().includes(text) ||
      song.artist.toLowerCase().includes(text)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>
      <TextInput
        style={styles.input}
        placeholder="Songs, artists, albums"
        placeholderTextColor={theme.textMuted}
        value={query}
        onChangeText={setQuery}
      />

      <View style={styles.chipsRow}>
        {FILTERS.map((name) => (
          <TouchableOpacity
            key={name}
            style={[styles.chip, selected === name && styles.chipSelected]}
            onPress={() => setSelected(name)}
          >
            <Text style={[styles.chipText, selected === name && styles.chipTextSelected]}>
              {name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {text === '' ? (
        <>
          <Text style={styles.sectionTitle}>Browse by genre</Text>
          <FlatList
            data={GENRES}
            keyExtractor={(genre) => genre.name}
            numColumns={2}
            renderItem={({ item }) => <GenreCard name={item.name} color={item.color} />}
          />
        </>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(song) => song.id}
          renderItem={({ item }) => <SongItem song={item} />}
          style={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No results for "{query}"</Text>}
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
    marginBottom: 8,
  },
  list: {
    marginTop: 16,
  },
  empty: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
  },
});
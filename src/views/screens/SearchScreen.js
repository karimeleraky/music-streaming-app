import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import SongItem from '../components/SongItem';

const FILTERS = ['All', 'Songs', 'Artists', 'Albums'];

// TEMPORARY data just to see the list. Later it will come from SongRepository.
const SONGS = [
  { id: '1', title: 'Velvet Morning', artist: 'Jaylen Rose', artwork: 'https://picsum.photos/seed/1/200', duration: 205 },
  { id: '2', title: 'Neon Streets', artist: 'Luna Vale', artwork: 'https://picsum.photos/seed/2/200', duration: 188 },
  { id: '3', title: 'Paper Planes', artist: 'The Circuit', artwork: 'https://picsum.photos/seed/3/200', duration: 240 },
  { id: '4', title: 'Slow Tides', artist: 'Mira Sol', artwork: 'https://picsum.photos/seed/4/200', duration: 172 },
  { id: '5', title: 'Golden Hour', artist: 'Jaylen Rose', artwork: 'https://picsum.photos/seed/5/200', duration: 219 },
];

export default function SearchScreen() {
  const [selected, setSelected] = useState('All');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search</Text>
      <TextInput
        style={styles.input}
        placeholder="Songs, artists, albums"
        placeholderTextColor="#888"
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

      <FlatList
        data={SONGS}
        keyExtractor={(song) => song.id}
        renderItem={({ item }) => <SongItem song={item} />}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  chip: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: '#8b5cf6',
  },
  chipText: {
    color: '#ddd',
    fontSize: 14,
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  list: {
    marginTop: 16,
  },
});
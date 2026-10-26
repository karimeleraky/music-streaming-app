import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const FILTERS = ['All', 'Songs', 'Artists', 'Albums'];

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
});
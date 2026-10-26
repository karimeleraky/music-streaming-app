import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Modal, StyleSheet } from 'react-native';
import PlaylistCard, { NewPlaylistCard } from '../components/PlaylistCard';
import { theme } from '../../utils/theme';

const SORTS = ['Recent', 'A-Z'];

// TEMPORARY data. Later it will come from the repository (local storage).
const INITIAL_PLAYLISTS = [
  { id: '1', name: 'Gym', songCount: 12, cover: 'https://picsum.photos/seed/gym/300' },
  { id: '2', name: 'Road Trip', songCount: 8, cover: 'https://picsum.photos/seed/road/300' },
  { id: '3', name: 'Chill', songCount: 1, cover: 'https://picsum.photos/seed/chill/300' },
];

export default function LibraryScreen() {
  const [playlists, setPlaylists] = useState(INITIAL_PLAYLISTS);
  const [sort, setSort] = useState('Recent');
  const [sheetVisible, setSheetVisible] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const sorted =
    sort === 'A-Z'
      ? [...playlists].sort((a, b) => a.name.localeCompare(b.name))
      : playlists;

  // The first grid item is always the "New playlist" card
  const gridData = [{ id: 'new', isNew: true }, ...sorted];

  function closeSheet() {
    setSheetVisible(false);
    setName('');
    setError('');
  }

  // TEMPORARY: validation inside the screen, it will move to the ViewModel
  function createPlaylist() {
    const trimmed = name.trim();
    if (trimmed === '') {
      setError('Playlist name is required');
      return;
    }
    const exists = playlists.some((p) => p.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setError('A playlist with this name already exists');
      return;
    }
    const newPlaylist = {
      id: String(Date.now()),
      name: trimmed,
      songCount: 0,
      cover: `https://picsum.photos/seed/${trimmed}/300`,
    };
    setPlaylists([newPlaylist, ...playlists]);
    closeSheet();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Playlists</Text>

      <View style={styles.chipsRow}>
        {SORTS.map((option) => (
          <TouchableOpacity
            key={option}
            style={[styles.chip, sort === option && styles.chipSelected]}
            onPress={() => setSort(option)}
          >
            <Text style={[styles.chipText, sort === option && styles.chipTextSelected]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={gridData}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        style={styles.list}
        renderItem={({ item }) =>
          item.isNew ? (
            <NewPlaylistCard onPress={() => setSheetVisible(true)} />
          ) : (
            <PlaylistCard playlist={item} />
          )
        }
      />

      <Modal visible={sheetVisible} transparent animationType="slide" onRequestClose={closeSheet}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>New playlist</Text>
            <TextInput
              style={styles.input}
              placeholder="Playlist name"
              placeholderTextColor={theme.textMuted}
              value={name}
              onChangeText={(value) => {
                setName(value);
                setError('');
              }}
              autoFocus
            />
            {error !== '' && <Text style={styles.error}>{error}</Text>}
            <View style={styles.buttonsRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={closeSheet}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createButton} onPress={createPlaylist}>
                <Text style={styles.createText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  list: {
    marginTop: 20,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(31, 27, 46, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.background,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 24,
    paddingBottom: 36,
  },
  sheetTitle: {
    color: theme.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  input: {
    backgroundColor: theme.surface,
    color: theme.text,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  error: {
    color: '#C62828',
    marginTop: 8,
    fontSize: 14,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 18,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  cancelText: {
    color: theme.textSecondary,
    fontSize: 15,
  },
  createButton: {
    backgroundColor: theme.accent,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    marginLeft: 8,
  },
  createText: {
    color: theme.onAccent,
    fontSize: 15,
    fontWeight: '600',
  },
});
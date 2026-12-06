import { View, Text, TextInput, TouchableOpacity, FlatList, Modal, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PlaylistCard, { NewPlaylistCard } from '../components/PlaylistCard';
import useLibraryViewModel from '../../viewmodels/useLibraryViewModel';
import { theme } from '../../utils/theme';

export default function LibraryScreen() {
  const {
    sorts, sort, setSort, playlists,
    sheetVisible, openSheet, closeSheet,
    name, changeName, error, createPlaylist,
    coverUri, takeCoverPhoto, pickCoverFromGallery, removeCover,
    playlistToDelete, askDelete, cancelDelete, confirmDelete,
  } = useLibraryViewModel();

  // The first grid item is always the "New playlist" card
  const gridData = [{ id: 'new', isNew: true }, ...playlists];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Playlists</Text>

      <View style={styles.chipsRow}>
        {sorts.map((option) => (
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
            <NewPlaylistCard onPress={openSheet} />
          ) : (
            <PlaylistCard playlist={item} onDelete={() => askDelete(item)} />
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
              onChangeText={changeName}
              autoFocus
            />

            {/* Cover photo: camera or gallery (device feature) */}
            <View style={styles.coverRow}>
              {coverUri !== null ? (
                <TouchableOpacity onPress={removeCover}>
                  <Image source={{ uri: coverUri }} style={styles.coverPreview} />
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              ) : (
                <View style={[styles.coverPreview, styles.coverEmpty]}>
                  <Ionicons name="image-outline" size={26} color={theme.textMuted} />
                </View>
              )}
              <View style={styles.coverButtons}>
                <TouchableOpacity style={styles.coverButton} onPress={takeCoverPhoto}>
                  <Ionicons name="camera-outline" size={18} color={theme.accent} />
                  <Text style={styles.coverButtonText}>Take photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.coverButton} onPress={pickCoverFromGallery}>
                  <Ionicons name="images-outline" size={18} color={theme.accent} />
                  <Text style={styles.coverButtonText}>Choose from gallery</Text>
                </TouchableOpacity>
              </View>
            </View>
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

      {/* Confirm deletion popup: open while a playlist is waiting to be deleted */}
      <Modal visible={playlistToDelete !== null} transparent animationType="slide" onRequestClose={cancelDelete}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Delete "{playlistToDelete?.name}"?</Text>
            <Text style={styles.message}>This playlist will be removed from your library.</Text>
            <View style={styles.buttonsRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelDelete}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={confirmDelete}>
                <Text style={styles.createText}>Delete</Text>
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
  coverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  coverPreview: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  coverEmpty: {
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: theme.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  coverButtons: {
    flex: 1,
    marginLeft: 14,
  },
  coverButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  coverButtonText: {
    color: theme.accent,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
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
  message: {
    color: theme.textSecondary,
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#C62828',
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
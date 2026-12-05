import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../utils/theme';

export default function PlaylistCard({ playlist, onPress, onDelete }) {
  const label = playlist.songCount === 1 ? 'song' : 'songs';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View>
        <Image source={{ uri: playlist.cover }} style={styles.cover} />
        {/* Trash button on the top-right corner of the cover */}
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Ionicons name="trash-outline" size={18} color={theme.onAccent} />
        </TouchableOpacity>
      </View>
      <Text style={styles.name} numberOfLines={1}>{playlist.name}</Text>
      <Text style={styles.count}>{playlist.songCount} {label}</Text>
    </TouchableOpacity>
  );
}

// The dashed card that opens the "create playlist" sheet
export function NewPlaylistCard({ onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.newBox}>
        <Text style={styles.plus}>+</Text>
        <Text style={styles.newText}>New playlist</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 16,
  },
  cover: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    backgroundColor: theme.surface,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: theme.text,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  count: {
    color: theme.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  newBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    color: theme.accent,
    fontSize: 36,
    lineHeight: 40,
  },
  newText: {
    color: theme.accent,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
});
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

export default function PlaylistCard({ playlist, onPress }) {
  const label = playlist.songCount === 1 ? 'song' : 'songs';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: playlist.cover }} style={styles.cover} />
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
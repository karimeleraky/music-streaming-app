import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

// Turns seconds (e.g. 205) into text like "3:25"
function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
}

export default function SongItem({ song, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Image source={{ uri: song.artwork }} style={styles.art} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{song.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{song.artist}</Text>
      </View>
      {/* YouTube search results have no length (0), so hide it then */}
      {song.duration > 0 && <Text style={styles.duration}>{formatDuration(song.duration)}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  art: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: theme.surface,
  },
  info: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    color: theme.text,
    fontSize: 16,
    fontWeight: '600',
  },
  artist: {
    color: theme.textSecondary,
    fontSize: 14,
    marginTop: 2,
  },
  duration: {
    color: theme.textMuted,
    fontSize: 13,
  },
});
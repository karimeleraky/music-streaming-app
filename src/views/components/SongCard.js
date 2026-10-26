import { Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

// A song shown as a big square cover with its name below (grid style)
export default function SongCard({ song, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: song.artwork }} style={styles.cover} />
      <Text style={styles.title} numberOfLines={1}>{song.title}</Text>
      <Text style={styles.artist} numberOfLines={1}>{song.artist}</Text>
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
    borderRadius: 16,
    backgroundColor: theme.surface,
  },
  title: {
    color: theme.text,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
  },
  artist: {
    color: theme.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
});
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GenreCard({ name, color, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 80,
    borderRadius: 14,
    padding: 12,
    margin: 6,
    justifyContent: 'flex-end',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
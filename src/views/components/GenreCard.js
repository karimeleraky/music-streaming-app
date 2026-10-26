import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

export default function GenreCard({ name, color, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.pill, { backgroundColor: color }, selected && styles.pillSelected]}
      onPress={onPress}
    >
      <Text style={styles.name}>{name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  pillSelected: {
    borderColor: theme.text,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
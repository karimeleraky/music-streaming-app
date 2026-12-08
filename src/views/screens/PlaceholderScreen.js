import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../utils/theme';

// Temporary screen for tabs that belong to a teammate and are not built yet
export default function PlaceholderScreen({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.note}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: theme.text,
    fontSize: 28,
    fontWeight: 'bold',
  },
  note: {
    color: theme.textMuted,
    fontSize: 16,
    marginTop: 6,
  },
});
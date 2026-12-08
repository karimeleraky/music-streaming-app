import { Pressable, Text } from 'react-native';

export default function Chip({ label, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      className={`mr-2 rounded-full px-4 py-2 active:opacity-70 ${
        selected ? 'bg-accent' : 'bg-surface'
      }`}
    >
      <Text
        className={`text-sm ${
          selected ? 'font-semibold text-on-accent' : 'text-ink-secondary'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}

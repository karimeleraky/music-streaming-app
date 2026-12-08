import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

export default function QuickAccessCard({ icon, title, subtitle, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}`}
      onPress={onPress}
      className="flex-1 rounded-3xl bg-surface p-4 active:opacity-70"
    >
      <View className="h-11 w-11 items-center justify-center rounded-full bg-accent-soft">
        <Ionicons name={icon} size={22} color={theme.accent} />
      </View>
      <Text className="mt-4 text-base font-bold text-ink">{title}</Text>
      <Text className="mt-0.5 text-sm text-ink-secondary">{subtitle}</Text>
    </Pressable>
  );
}

import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

export default function EmptyState({ icon, title, message, children }) {
  return (
    <View className="items-center px-8 py-12">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-surface">
        <Ionicons name={icon} size={28} color={theme.textSecondary} />
      </View>
      <Text className="mt-4 text-lg font-bold text-ink">{title}</Text>
      <Text className="mt-1 text-center text-base text-ink-secondary">{message}</Text>
      {children ? <View className="mt-6 self-stretch">{children}</View> : null}
    </View>
  );
}

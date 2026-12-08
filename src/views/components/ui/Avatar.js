import { Text, View } from 'react-native';
import { getInitials } from '@/utils/format';

export default function Avatar({ name, size = 'h-16 w-16' }) {
  return (
    <View className={`items-center justify-center rounded-full bg-accent ${size}`}>
      <Text className="text-xl font-bold text-on-accent">{getInitials(name)}</Text>
    </View>
  );
}

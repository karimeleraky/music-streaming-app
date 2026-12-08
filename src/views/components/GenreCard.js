import { Pressable, Text } from 'react-native';

export default function GenreCard({ name, color, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name} genre`}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{ backgroundColor: color }}
      className={`mr-2.5 rounded-3xl border-2 px-[18px] py-3 active:opacity-70 ${
        selected ? 'border-ink' : 'border-transparent'
      }`}
    >
      <Text className="text-[15px] font-semibold text-white">{name}</Text>
    </Pressable>
  );
}

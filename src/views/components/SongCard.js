import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

export default function SongCard({ song, onPress, onMore }) {
  return (
    <View className="mb-4 w-[48%]">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${song.title} by ${song.artist}`}
        onPress={onPress}
        className="active:opacity-70"
      >
        <Image
          source={{ uri: song.artwork }}
          className="aspect-square w-full rounded-2xl bg-surface"
        />
      </Pressable>
      <View className="mt-2 flex-row items-center">
        <Pressable onPress={onPress} className="flex-1">
          <Text numberOfLines={1} className="text-[15px] font-semibold text-ink">
            {song.title}
          </Text>
          <Text numberOfLines={1} className="mt-0.5 text-[13px] text-ink-secondary">
            {song.artist}
          </Text>
        </Pressable>
        {onMore ? (
          <Pressable onPress={onMore} accessibilityLabel={`More options for ${song.title}`} className="ml-1 h-9 w-8 items-center justify-center">
            <Ionicons name="ellipsis-vertical" size={20} color={theme.textMuted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

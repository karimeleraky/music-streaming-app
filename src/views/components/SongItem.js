import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDuration } from '@/utils/format';
import { theme } from '@/utils/theme';

export default function SongItem({ song, onPress, active = false, favorite, onToggleFavorite, onMore }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Play ${song.title} by ${song.artist}`}
      onPress={onPress}
      className="flex-row items-center py-2 active:opacity-70"
    >
      <Image source={{ uri: song.artwork }} className="h-14 w-14 rounded-xl bg-surface" />
      <View className="mx-3 flex-1">
        <Text
          numberOfLines={1}
          className={`text-base font-semibold ${active ? 'text-accent' : 'text-ink'}`}
        >
          {song.title}
        </Text>
        <Text numberOfLines={1} className="mt-0.5 text-sm text-ink-secondary">
          {song.artist} · {formatDuration(song.duration)}
        </Text>
      </View>
      {onMore ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`More options for ${song.title}`}
          onPress={onMore}
          hitSlop={10}
          className="h-10 w-10 items-center justify-center active:opacity-70"
        >
          <Ionicons name="ellipsis-vertical" size={21} color={theme.textMuted} />
        </Pressable>
      ) : null}
      {onToggleFavorite ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? 'Remove from favorites' : 'Add to favorites'}
          onPress={onToggleFavorite}
          hitSlop={10}
          className="h-10 w-10 items-center justify-center active:opacity-70"
        >
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={22}
            color={favorite ? theme.accent : theme.textMuted}
          />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

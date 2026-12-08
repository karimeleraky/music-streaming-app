import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

export default function PlaylistCard({ playlist, onPress }) {
  const label = playlist.songCount === 1 ? 'song' : 'songs';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open playlist ${playlist.name}`}
      onPress={onPress}
      className="mb-4 w-[48%] active:opacity-70"
    >
      <Image
        source={{ uri: playlist.cover }}
        className="aspect-square w-full rounded-3xl bg-surface"
      />

      <Text numberOfLines={1} className="mt-2 text-base font-semibold text-ink">
        {playlist.name}
      </Text>

      <Text className="mt-0.5 text-[13px] text-ink-secondary">
        {playlist.songCount} {label}
      </Text>
    </Pressable>
  );
}

export function NewPlaylistCard({ onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="New playlist"
      onPress={onPress}
      className="mb-4 w-[48%] active:opacity-70"
    >
      <View className="aspect-square w-full items-center justify-center rounded-3xl border-2 border-dashed border-accent">
        <Ionicons name="add" size={36} color={theme.accent} />
        <Text className="mt-1 text-[15px] font-semibold text-accent">
          New playlist
        </Text>
      </View>
    </Pressable>
  );
}

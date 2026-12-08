import { useMemo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SongRepository } from '@/repositories/SongRepository';
import { usePlayerStore } from '@/store/playerStore';
import IconButton from '@/views/components/ui/IconButton';

export default function MiniPlayer() {
  const navigation = useNavigation();
  const currentId = usePlayerStore((state) => state.currentId);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const position = usePlayerStore((state) => state.position);
  const toggle = usePlayerStore((state) => state.toggle);

  const song = useMemo(
    () => (currentId ? SongRepository.getSongById(currentId) : null),
    [currentId]
  );

  if (!song) return null;

  const progress = song.duration > 0 ? (position / song.duration) * 100 : 0;

  return (
    <View className="mx-4 mb-2 overflow-hidden rounded-2xl border border-line bg-surface">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open player, now playing ${song.title}`}
        onPress={() => navigation.navigate('Player')}
        className="flex-row items-center p-2 active:opacity-70"
      >
        <Image source={{ uri: song.artwork }} className="h-11 w-11 rounded-lg bg-background" />
        <View className="mx-3 flex-1">
          <Text numberOfLines={1} className="text-[15px] font-semibold text-ink">
            {song.title}
          </Text>
          <Text numberOfLines={1} className="text-[13px] text-ink-secondary">
            {song.artist}
          </Text>
        </View>
        <IconButton
          name={isPlaying ? 'pause' : 'play'}
          label={isPlaying ? 'Pause' : 'Play'}
          tone="accent"
          size={18}
          box="h-10 w-10"
          onPress={toggle}
        />
      </Pressable>
      <View className="h-0.5 bg-line">
        <View className="h-0.5 bg-accent" style={{ width: `${progress}%` }} />
      </View>
    </View>
  );
}

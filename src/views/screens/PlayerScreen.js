import { Image, Pressable, ScrollView, Text, View, useWindowDimensions, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '@/views/components/ui/AppButton';
import EmptyState from '@/views/components/ui/EmptyState';
import IconButton from '@/views/components/ui/IconButton';
import Screen from '@/views/components/ui/Screen';
import Slider from '@/views/components/ui/Slider';
import usePlayerViewModel from '@/viewmodels/usePlayerViewModel';
import useSongActions from '@/viewmodels/useSongActions';
import { theme } from '@/utils/theme';

const CONTENT = { paddingHorizontal: 24, paddingBottom: 32 };
const MAX_ARTWORK = 382;

export default function PlayerScreen({ navigation }) {
  const player = usePlayerViewModel();
  const { showSongMenu } = useSongActions();
  const { width, height } = useWindowDimensions();
  const artworkSize = Math.min(width - 48, MAX_ARTWORK, height * 0.4);
  const { song } = player;

  if (song === null) {
    return (
      <Screen className="px-6">
        <View className="flex-row">
          <IconButton
            name="chevron-down"
            label="Close player"
            onPress={() => navigation.goBack()}
          />
        </View>
        <EmptyState
          icon="musical-notes-outline"
          title="Nothing is playing"
          message="Pick a song from the catalogue to start listening."
        >
          <AppButton
            label="Browse music"
            icon="search"
            onPress={() => navigation.navigate('Tabs', { screen: 'Search' })}
          />
        </EmptyState>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={CONTENT}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View className="flex-row items-center justify-between">
          <IconButton
            name="chevron-down"
            label="Close player"
            onPress={() => navigation.goBack()}
          />
          <View className="items-center px-2">
            <Text className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Now playing
            </Text>
            <Text numberOfLines={1} className="mt-0.5 text-sm text-ink-secondary">
              {song.album}
            </Text>
          </View>
          <View className="flex-row">
            <IconButton
              name="list"
              label="Open playing queue"
              onPress={() => navigation.navigate('Queue')}
            />
            <IconButton
              name="ellipsis-vertical"
              label="More song options"
              onPress={() => showSongMenu(song)}
            />
          </View>
        </View>

        <View className="mt-6 items-center">
          <Image
            source={{ uri: song.artwork }}
            style={{ width: artworkSize, height: artworkSize }}
            className="rounded-3xl bg-surface"
          />
        </View>

        <View className="mt-6 flex-row items-center">
          <View className="mr-3 flex-1">
            <Text numberOfLines={1} className="text-2xl font-bold text-ink">
              {song.title}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Open artist ${song.artist}`}
              onPress={() => navigation.navigate('Artist', { artistName: song.artist })}
              className="mt-1 self-start active:opacity-70"
            >
              <Text numberOfLines={1} className="text-base text-ink-secondary">
                {song.artist}
              </Text>
            </Pressable>
            {song.storeUrl ? (
              <Pressable onPress={() => Linking.openURL(song.storeUrl)} className="mt-1 self-start">
                <Text className="text-xs font-semibold text-accent">View in Apple Music</Text>
              </Pressable>
            ) : null}
          </View>
          <IconButton
            name={player.isFavorite ? 'heart' : 'heart-outline'}
            label={player.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            color={player.isFavorite ? theme.accent : theme.text}
            size={24}
            onPress={player.toggleFavorite}
          />
        </View>

        {player.playbackError ? (
          <Text className="mt-3 text-sm text-danger">{player.playbackError}</Text>
        ) : null}

        <View className="mt-4">
          <Slider
            label="Track position"
            valueText={`${player.elapsedText} of ${player.durationText}`}
            value={player.progress}
            onSlidingStart={player.startScrub}
            onValueChange={player.changeScrub}
            onSlidingComplete={player.endScrub}
          />
          <View className="flex-row justify-between">
            <Text className="text-xs text-ink-muted">{player.elapsedText}</Text>
            <Text className="text-xs text-ink-muted">{player.durationText}</Text>
          </View>
        </View>

        <View className="mt-4 flex-row items-center justify-between">
          <IconButton
            family="material"
            name="rewind-10"
            label="Back 10 seconds"
            tone="plain"
            size={30}
            box="h-12 w-12"
            onPress={player.rewind}
          />
          <IconButton
            name="play-skip-back"
            label="Previous track"
            tone="plain"
            size={28}
            box="h-12 w-12"
            onPress={player.previous}
          />
          <IconButton
            name={player.isPlaying ? 'pause' : 'play'}
            label={player.isPlaying ? 'Pause' : 'Play'}
            tone="accent"
            size={32}
            box="h-[72px] w-[72px]"
            onPress={player.togglePlay}
          />
          <IconButton
            name="play-skip-forward"
            label="Next track"
            tone="plain"
            size={28}
            box="h-12 w-12"
            onPress={player.next}
          />
          <IconButton
            family="material"
            name="fast-forward-10"
            label="Forward 10 seconds"
            tone="plain"
            size={30}
            box="h-12 w-12"
            onPress={player.forward}
          />
        </View>

        <View className="mt-6 flex-row items-center">
          <IconButton
            name={player.muted ? 'volume-mute' : 'volume-low'}
            label={player.muted ? 'Unmute' : 'Mute'}
            tone="plain"
            size={22}
            box="h-10 w-10"
            onPress={player.toggleMute}
          />
          <View className="mx-2 flex-1">
            <Slider
              label="Volume"
              valueText={player.volumeText}
              value={player.volume}
              onValueChange={player.setVolume}
            />
          </View>
          <Ionicons name="volume-high" size={22} color={theme.textSecondary} />
        </View>
      </ScrollView>
    </Screen>
  );
}

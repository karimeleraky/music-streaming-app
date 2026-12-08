import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import EmptyState from '@/views/components/ui/EmptyState';
import IconButton from '@/views/components/ui/IconButton';
import Screen from '@/views/components/ui/Screen';
import QuickAccessCard from '@/views/components/QuickAccessCard';
import SongItem from '@/views/components/SongItem';
import useHomeViewModel from '@/viewmodels/useHomeViewModel';
import useSongActions from '@/viewmodels/useSongActions';
import { theme } from '@/utils/theme';

const CONTENT = { paddingHorizontal: 16, paddingBottom: 32 };

export default function HomeScreen({ navigation }) {
  const { greeting, name, featured, recentSongs, songCount, genreCount, favoritesCount } =
    useHomeViewModel();
  const { currentId, openSong, isFavorite, toggleFavorite, showSongMenu } = useSongActions();

  return (
    <Screen>
      <ScrollView contentContainerStyle={CONTENT} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between pt-2">
          <View>
            <Text className="text-sm text-ink-secondary">{greeting}</Text>
            <Text className="text-3xl font-bold text-ink">{name}</Text>
          </View>
          <IconButton
            name="settings-outline"
            label="Open settings"
            onPress={() => navigation.navigate('Settings')}
          />
        </View>

        <View className="mt-6 flex-row gap-3">
          <QuickAccessCard
            icon="musical-notes"
            title="Catalogue"
            subtitle={`${songCount} songs, ${genreCount} genres`}
            onPress={() => navigation.navigate('Search')}
          />
          <QuickAccessCard
            icon="heart"
            title="Favorites"
            subtitle={`${favoritesCount} ${favoritesCount === 1 ? 'song' : 'songs'}`}
            onPress={() => navigation.navigate('Favorites')}
          />
        </View>

        {featured ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Continue listening, ${featured.title} by ${featured.artist}`}
            onPress={() => openSong(featured.id)}
            className="mt-6 flex-row items-center rounded-3xl bg-ink p-3 active:opacity-80"
          >
            <Image source={{ uri: featured.artwork }} className="h-20 w-20 rounded-2xl bg-surface" />
            <View className="mx-4 flex-1">
              <Text className="text-xs font-semibold text-accent-light">Continue listening</Text>
              <Text numberOfLines={1} className="mt-1 text-lg font-bold text-white">
                {featured.title}
              </Text>
              <Text numberOfLines={1} className="mt-0.5 text-sm text-ink-muted">
                {featured.artist}
              </Text>
            </View>
            <View className="h-11 w-11 items-center justify-center rounded-full bg-accent">
              <Ionicons name="play" size={20} color={theme.onAccent} />
            </View>
          </Pressable>
        ) : null}

        <Text className="mb-1 mt-8 text-lg font-bold text-ink">Recently played</Text>
        {featured === null ? (
          <EmptyState
            icon="time-outline"
            title="Nothing played yet"
            message="Songs you listen to will appear here."
          />
        ) : (
          recentSongs.map((song) => (
            <SongItem
              key={song.id}
              song={song}
              active={currentId === song.id}
              onPress={() => openSong(song.id)}
              favorite={isFavorite(song.id)}
              onToggleFavorite={() => toggleFavorite(song.id)}
              onMore={() => showSongMenu(song)}
            />
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

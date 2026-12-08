import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import AppButton from '@/views/components/ui/AppButton';
import IconButton from '@/views/components/ui/IconButton';
import Screen from '@/views/components/ui/Screen';
import SongItem from '@/views/components/SongItem';
import useArtistViewModel from '@/viewmodels/useArtistViewModel';
import useSongActions from '@/viewmodels/useSongActions';

const CONTENT = { paddingHorizontal: 16, paddingBottom: 48 };

export default function ArtistScreen({ route, navigation }) {
  const { artistName } = route.params;
  const {
    artist, songs, tabs, tab, setTab,
    following, toggleFollow, followersText, loading, error, retry,
  } = useArtistViewModel(artistName);
  const { currentId, openSong, isFavorite, toggleFavorite, showSongMenu } = useSongActions();

  return (
    <Screen>
      <View className="flex-row px-4 pt-2">
        <IconButton name="arrow-back" label="Go back" onPress={() => navigation.goBack()} />
      </View>

      <ScrollView contentContainerStyle={CONTENT} showsVerticalScrollIndicator={false}>
        <View className="items-center pt-2">
          <Image source={{ uri: artist.image }} className="h-36 w-36 rounded-full bg-surface" />
          <Text className="mt-4 text-2xl font-bold text-ink">{artistName}</Text>
          <Text className="mt-1 text-sm text-ink-secondary">{followersText} followers</Text>

          <View className="mt-4 flex-row items-center">
            <AppButton
              label={following ? 'Following' : 'Follow'}
              variant={following ? 'primary' : 'secondary'}
              size="sm"
              onPress={toggleFollow}
            />
            <IconButton
              name="play"
              label={`Play ${artistName}`}
              tone="accent"
              size={20}
              box="ml-3 h-11 w-11"
              disabled={songs.length === 0}
              onPress={() => openSong(songs[0].id)}
            />
          </View>
        </View>

        <View className="mt-6 flex-row justify-around border-b border-line">
          {tabs.map((name) => (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityLabel={name}
              accessibilityState={{ selected: tab === name }}
              onPress={() => setTab(name)}
              className="items-center px-3 py-2.5 active:opacity-70"
            >
              <Text
                className={`text-[15px] font-semibold ${
                  tab === name ? 'text-ink' : 'text-ink-muted'
                }`}
              >
                {name}
              </Text>
              {tab === name ? (
                <View className="absolute -bottom-px h-[3px] w-7 rounded-full bg-accent" />
              ) : null}
            </Pressable>
          ))}
        </View>

        {tab === 'Songs' ? (
          <View className="mt-4">
            {loading ? (
              <View className="mt-6 items-center"><ActivityIndicator /><Text className="mt-2 text-ink-secondary">Loading artist songs…</Text></View>
            ) : error ? (
              <View className="mt-6 items-center">
                <Text className="text-center text-ink-secondary">{error}</Text>
                <Pressable accessibilityRole="button" onPress={retry} className="mt-3 rounded-xl bg-accent px-5 py-3"><Text className="font-semibold text-white">Retry</Text></Pressable>
              </View>
            ) : songs.length === 0 ? (
              <Text className="mt-6 text-center text-base text-ink-muted">No songs yet</Text>
            ) : (
              songs.map((song) => (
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
          </View>
        ) : null}

        {tab === 'Albums' ? (
          <View className="mt-4 flex-row flex-wrap justify-between">
            {artist.albums.length === 0 ? (
              <Text className="mt-6 w-full text-center text-base text-ink-muted">
                No albums yet
              </Text>
            ) : (
              artist.albums.map((album) => (
                <View key={album.id} className="mb-4 w-[48%]">
                  <Image
                    source={{ uri: album.cover }}
                    className="aspect-square w-full rounded-2xl bg-surface"
                  />
                  <Text numberOfLines={1} className="mt-2 text-[15px] font-semibold text-ink">
                    {album.title}
                  </Text>
                  <Text className="mt-0.5 text-[13px] text-ink-secondary">{album.year}</Text>
                </View>
              ))
            )}
          </View>
        ) : null}

        {tab === 'About' ? (
          <View className="mt-4">
            <Text className="text-base leading-6 text-ink">{artist.bio}</Text>
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

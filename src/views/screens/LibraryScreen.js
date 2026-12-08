import { FlatList, Image, Text, View } from 'react-native';
import AppButton from '@/views/components/ui/AppButton';
import AppInput from '@/views/components/ui/AppInput';
import Chip from '@/views/components/ui/Chip';
import Screen from '@/views/components/ui/Screen';
import PlaylistCard, { NewPlaylistCard } from '@/views/components/PlaylistCard';
import useLibraryViewModel from '@/viewmodels/useLibraryViewModel';

const CONTENT = { paddingHorizontal: 16, paddingBottom: 24 };
const GRID_ROW = { justifyContent: 'space-between' };

export default function LibraryScreen({ navigation }) {
  const {
    sorts,
    sort,
    setSort,
    playlists,
    formVisible,
    openForm,
    closeForm,
    name,
    changeName,
    error,
    createPlaylist,
    loading,
    coverUri,
    takeCoverPhoto,
    pickCoverFromGallery,
    removeCover,
  } = useLibraryViewModel();

  const gridData = [{ id: 'new', isNew: true }, ...playlists];

  const header = (
    <View className="pb-5">
      <Text className="mt-2 text-3xl font-bold text-ink">
        My Playlists
      </Text>

      <View className="mt-4 flex-row">
        {sorts.map((option) => (
          <Chip
            key={option}
            label={option}
            selected={sort === option}
            onPress={() => setSort(option)}
          />
        ))}
      </View>

      {formVisible ? (
        <View className="mt-5 rounded-3xl border border-line p-4">
          <Text className="text-lg font-bold text-ink">New playlist</Text>

          {coverUri ? <Image source={{ uri: coverUri }} className="mt-3 h-24 w-24 rounded-2xl" /> : null}

          <View className="mt-3 flex-row flex-wrap gap-2">
            <AppButton label="Take cover photo" variant="secondary" size="sm" onPress={takeCoverPhoto} />
            <AppButton label="Choose from gallery" variant="secondary" size="sm" onPress={pickCoverFromGallery} />
            {coverUri ? <AppButton label="Remove cover" variant="secondary" size="sm" onPress={removeCover} /> : null}
          </View>

          <AppInput
            className="mt-3"
            value={name}
            onChangeText={changeName}
            error={error}
            placeholder="Playlist name"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={createPlaylist}
          />

          <View className="mt-4 flex-row justify-end gap-3">
            <AppButton
              label="Cancel"
              variant="secondary"
              size="sm"
              onPress={closeForm}
            />

            <AppButton
              label={loading ? 'Creating...' : 'Create'}
              size="sm"
              disabled={loading}
              onPress={createPlaylist}
            />
          </View>
        </View>
      ) : null}
    </View>
  );

  return (
    <Screen>
      <FlatList
        data={gridData}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={GRID_ROW}
        contentContainerStyle={CONTENT}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={header}
        renderItem={({ item }) =>
          item.isNew ? (
            <NewPlaylistCard onPress={openForm} />
          ) : (
            <PlaylistCard
              playlist={item}
              onPress={() =>
                navigation.navigate('PlaylistDetails', {
                  playlistId: item.id,
                })
              }
            />
          )
        }
      />
    </Screen>
  );
}

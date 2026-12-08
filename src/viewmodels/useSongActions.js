import { Alert, Share } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { usePlayerStore } from '@/store/playerStore';
import { useAuthStore } from '@/store/authStore';
import { PlaylistRepository } from '@/repositories/PlaylistRepository';
import { syncPlaylists } from '@/services/syncService';

export default function useSongActions({ playlistId = null, onRemoved = null } = {}) {
  const navigation = useNavigation();
  const user = useAuthStore((state) => state.user);
  const currentId = usePlayerStore((state) => state.currentId);
  const favorites = usePlayerStore((state) => state.favorites);
  const play = usePlayerStore((state) => state.play);
  const enqueue = usePlayerStore((state) => state.enqueue);
  const toggleFavorite = usePlayerStore((state) => state.toggleFavorite);

  function openSong(id) {
    if (String(id) !== String(currentId)) play(id);
    navigation.navigate('Player');
  }

  function isFavorite(id) {
    return favorites.includes(String(id));
  }

  function showSongMenu(song) {
    const moreOptions = [];
    if (playlistId && user?.id) {
      moreOptions.push({
        text: 'Remove from this playlist',
        style: 'destructive',
        onPress: async () => {
          try {
            await PlaylistRepository.removeSong(playlistId, song.id, user.id);
            try { await syncPlaylists(); } catch {}
            if (onRemoved) await onRemoved();
            Alert.alert('Removed', `${song.title} was removed from the playlist.`);
          } catch (error) {
            Alert.alert('Unable to remove song', error.message || 'Please try again.');
          }
        },
      });
    }
    moreOptions.push({
      text: 'Share song',
      onPress: () => Share.share({
        message: `${song.title} by ${song.artist}${song.storeUrl ? `\n${song.storeUrl}` : ''}`,
      }),
    });
    moreOptions.push({ text: 'Cancel', style: 'cancel' });

    Alert.alert(song.title, `${song.artist} · ${song.album}`, [
      {
        text: 'Add to playlist',
        onPress: () => navigation.navigate('PlaylistPicker', {
          songId: String(song.id),
          songTitle: song.title,
        }),
      },
      {
        text: 'Add to queue',
        onPress: () => {
          enqueue(song.id);
          Alert.alert('Added to queue', `${song.title} was added to your queue.`);
        },
      },
      {
        text: 'More',
        onPress: () => Alert.alert(song.title, 'More song options', moreOptions),
      },
    ]);
  }

  return { currentId, openSong, isFavorite, toggleFavorite, showSongMenu, enqueue };
}

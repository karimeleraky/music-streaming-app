import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { PlaylistRepository } from '@/repositories/PlaylistRepository';
import { validatePlaylistName } from '@/utils/validators';
import { useAuthStore } from '@/store/authStore';
import { syncPlaylists } from '@/services/syncService';

const SORTS = ['Recent', 'A-Z'];

export default function useLibraryViewModel() {
  const user = useAuthStore((state) => state.user);

  const [playlists, setPlaylists] = useState([]);
  const [sort, setSort] = useState('Recent');
  const [formVisible, setFormVisible] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadLibrary = useCallback(async () => {
    try {
      let items = await PlaylistRepository.load(user?.id);
      if (user?.id) {
        await syncPlaylists();
        items = await PlaylistRepository.load(user.id);
      }
      setPlaylists(items);
    } catch (err) {
      setError(err.message || 'Unable to refresh your playlists.');
    }
  }, [user?.id]);

  useFocusEffect(
    useCallback(() => {
      loadLibrary();
    }, [loadLibrary])
  );

  const sortedPlaylists =
    sort === 'A-Z'
      ? [...playlists].sort((a, b) =>
          a.name.localeCompare(b.name)
        )
      : playlists;

  function openForm() {
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
    setName('');
    setError('');
  }

  function changeName(value) {
    setName(value);
    setError('');
  }

  async function createPlaylist() {
    const message = validatePlaylistName(
      name,
      playlists.map((playlist) => playlist.name)
    );

    if (message) {
      setError(message);
      return;
    }

    if (!user?.id) {
      setError('Please sign in to create a playlist.');
      return;
    }

    setLoading(true);

    try {
      await PlaylistRepository.add(name, user.id);

      try {
        await syncPlaylists();
      } catch {
        setError('Saved locally. Sync will retry when online.');
      }

      setPlaylists(await PlaylistRepository.load(user.id));
      closeForm();
    } catch (err) {
      setError(err.message || 'Unable to create playlist.');
    } finally {
      setLoading(false);
    }
  }

  return {
    sorts: SORTS,
    sort,
    setSort,
    playlists: sortedPlaylists,
    formVisible,
    openForm,
    closeForm,
    name,
    changeName,
    error,
    createPlaylist,
    loading,
  };
}

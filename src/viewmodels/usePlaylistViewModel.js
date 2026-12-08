import { useCallback, useEffect, useState } from 'react';
import { PlaylistRepository } from '@/repositories/PlaylistRepository';
import { SongRepository } from '@/repositories/SongRepository';
import { useAuthStore } from '@/store/authStore';
import { syncPlaylists } from '@/services/syncService';

export default function usePlaylistViewModel(playlistId) {
  const user = useAuthStore((state) => state.user);

  const [playlist, setPlaylist] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [addMode, setAddMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const catalogue = SongRepository.getAllSongs();

  const loadPlaylist = useCallback(async () => {
    if (!user?.id) {
      setError('Please sign in to access your playlists.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const item = await PlaylistRepository.getById(
        playlistId,
        user.id
      );

      setPlaylist(item);
    } catch (err) {
      setError(err.message || 'Unable to load playlist.');
    } finally {
      setLoading(false);
    }
  }, [playlistId, user?.id]);

  useEffect(() => {
    loadPlaylist();
  }, [loadPlaylist]);

  function changeAddMode(value) {
    setAddMode(value);
    if (!value) setSelectedIds([]);
    setError('');
  }

  function toggleSong(songId) {
    setSelectedIds((previous) =>
      previous.includes(String(songId))
        ? previous.filter((id) => id !== String(songId))
        : [...previous, String(songId)]
    );
  }

  async function addSelectedSongs() {
    if (!user?.id) {
      setError('Please sign in first.');
      return;
    }

    if (selectedIds.length === 0) {
      setError('Select at least one song.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const updated = await PlaylistRepository.addSongs(
        playlistId,
        selectedIds,
        user.id
      );

      setPlaylist(updated);
      setSelectedIds([]);
      setAddMode(false);

      try {
        await syncPlaylists();
        setPlaylist(await PlaylistRepository.getById(playlistId, user.id));
        setMessage('Songs added and synchronized.');
      } catch {
        setMessage('Songs saved locally. Sync will retry when online.');
      }
    } catch (err) {
      setError(err.message || 'Unable to add songs.');
    } finally {
      setSaving(false);
    }
  }

  async function removeSong(songId) {
    if (!user?.id) {
      setError('Please sign in first.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const updated = await PlaylistRepository.removeSong(
        playlistId,
        songId,
        user.id
      );

      setPlaylist(updated);

      try {
        await syncPlaylists();
        setPlaylist(await PlaylistRepository.getById(playlistId, user.id));
        setMessage('Song removed.');
      } catch {
        setMessage('Song removed locally. Sync will retry when online.');
      }
    } catch (err) {
      setError(err.message || 'Unable to remove song.');
    } finally {
      setSaving(false);
    }
  }

  const playlistSongs = playlist
    ? SongRepository.getSongsByIds(playlist.songIds)
    : [];

  const availableSongs = playlist
    ? catalogue.filter(
        (song) => !playlist.songIds.includes(String(song.id))
      )
    : catalogue;

  return {
    playlist,
    playlistSongs,
    availableSongs,
    selectedIds,
    addMode,
    setAddMode: changeAddMode,
    toggleSong,
    addSelectedSongs,
    removeSong,
    loading,
    saving,
    error,
    message,
    reload: loadPlaylist,
  };
}

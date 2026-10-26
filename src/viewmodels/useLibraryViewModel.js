import { useState } from 'react';
import { PlaylistRepository } from '../repositories/PlaylistRepository';
import { validatePlaylistName } from '../utils/validators';

const SORTS = ['Recent', 'A-Z'];

// ViewModel of the Library screen: state and rules, no UI code.
export default function useLibraryViewModel() {
  const [playlists, setPlaylists] = useState(() => PlaylistRepository.getAll());
  const [sort, setSort] = useState('Recent');
  const [sheetVisible, setSheetVisible] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const sortedPlaylists =
    sort === 'A-Z'
      ? [...playlists].sort((a, b) => a.name.localeCompare(b.name))
      : playlists;

  function openSheet() {
    setSheetVisible(true);
  }

  function closeSheet() {
    setSheetVisible(false);
    setName('');
    setError('');
  }

  // Typing clears the old error message
  function changeName(value) {
    setName(value);
    setError('');
  }

  function createPlaylist() {
    const message = validatePlaylistName(name, playlists.map((p) => p.name));
    if (message !== '') {
      setError(message);
      return;
    }
    PlaylistRepository.add(name);
    setPlaylists(PlaylistRepository.getAll());
    closeSheet();
  }

  return {
    sorts: SORTS,
    sort,
    setSort,
    playlists: sortedPlaylists,
    sheetVisible,
    openSheet,
    closeSheet,
    name,
    changeName,
    error,
    createPlaylist,
  };
}
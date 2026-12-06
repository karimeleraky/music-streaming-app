import { useState } from 'react';
import { PlaylistRepository } from '../repositories/PlaylistRepository';
import { validatePlaylistName } from '../utils/validators';
import { takePhoto, pickFromGallery } from '../services/imagePicker';

const SORTS = ['Recent', 'A-Z'];

// ViewModel of the Library screen: state and rules, no UI code.
export default function useLibraryViewModel() {
  const [playlists, setPlaylists] = useState(() => PlaylistRepository.getAll());
  const [sort, setSort] = useState('Recent');
  const [sheetVisible, setSheetVisible] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [coverUri, setCoverUri] = useState(null); // photo chosen for the new playlist
  const [playlistToDelete, setPlaylistToDelete] = useState(null); // null = popup closed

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
    setCoverUri(null);
  }

  // Shared by both buttons: open camera or gallery, keep the photo, show errors
  async function chooseCover(openPicker) {
    try {
      const uri = await openPicker();
      if (uri !== null) setCoverUri(uri); // null = user cancelled, keep the old one
    } catch (e) {
      setError(e.message); // e.g. permission denied
    }
  }

  function takeCoverPhoto() {
    chooseCover(takePhoto);
  }

  function pickCoverFromGallery() {
    chooseCover(pickFromGallery);
  }

  function removeCover() {
    setCoverUri(null);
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
    PlaylistRepository.add(name, coverUri);
    setPlaylists(PlaylistRepository.getAll());
    closeSheet();
  }

  // Trash icon pressed: remember which playlist, this opens the confirm popup
  function askDelete(playlist) {
    setPlaylistToDelete(playlist);
  }

  function cancelDelete() {
    setPlaylistToDelete(null);
  }

  // "Delete" pressed in the popup
  function confirmDelete() {
    PlaylistRepository.remove(playlistToDelete.id);
    setPlaylists(PlaylistRepository.getAll());
    setPlaylistToDelete(null);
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
    coverUri,
    takeCoverPhoto,
    pickCoverFromGallery,
    removeCover,
    playlistToDelete,
    askDelete,
    cancelDelete,
    confirmDelete,
  };
}
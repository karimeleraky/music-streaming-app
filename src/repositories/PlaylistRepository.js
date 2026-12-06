import { createPlaylist } from '../models/Playlist';

// TEMPORARY: playlists live in memory only. In Phase 2 this file will read/write
// local storage instead, and the ViewModel and screen will not need to change.
let playlists = [
  { id: '1', name: 'Gym', songCount: 12, cover: 'https://picsum.photos/seed/gym/300' },
  { id: '2', name: 'Road Trip', songCount: 8, cover: 'https://picsum.photos/seed/road/300' },
  { id: '3', name: 'Chill', songCount: 1, cover: 'https://picsum.photos/seed/chill/300' },
];

export const PlaylistRepository = {
  getAll() {
    return [...playlists];
  },

  add(name, coverUri = null) {
    const playlist = createPlaylist(name, coverUri);
    playlists = [playlist, ...playlists];
    return playlist;
  },

  // Removes the playlist with this id. Returns true if one was removed.
  remove(id) {
    const before = playlists.length;
    playlists = playlists.filter((playlist) => playlist.id !== id);
    return playlists.length < before;
  },
};
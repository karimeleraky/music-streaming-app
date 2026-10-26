import { SONGS, ARTISTS, GENRES } from '../utils/mockData';

// The only place the app gets song data from.
// In Phase 2 these functions will call the YouTube API / local storage instead,
// and the screens will not need to change.
export const SongRepository = {
  getAllSongs() {
    return SONGS;
  },

  getGenres() {
    return GENRES;
  },

  getSongsByArtist(artistName) {
    return SONGS.filter((song) => song.artist === artistName);
  },

  getArtist(artistName) {
    return ARTISTS[artistName] ?? null;
  },
};
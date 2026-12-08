import { SONGS, ARTISTS, GENRES } from '@/utils/mockData';

let catalogue = SONGS;
let artists = ARTISTS;

export const SongRepository = {
  setCatalogue(songs) {
    if (!Array.isArray(songs) || songs.length === 0) return;
    catalogue = songs;
    const artistMap = {};
    songs.forEach((song) => {
      if (!artistMap[song.artist]) {
        artistMap[song.artist] = {
          followers: 0,
          image: song.artistInfo?.image || song.artwork,
          bio: song.artistInfo?.bio || `${song.artist} artist profile.`,
          description: song.artistInfo?.description || null,
          albums: [],
        };
      }
      const artist = artistMap[song.artist];
      if (!artist.albums.some((album) => album.title === song.album)) {
        artist.albums.push({
          id: `${song.artist}-${song.album}`,
          title: song.album,
          year: null,
          cover: song.artwork,
        });
      }
    });
    artists = artistMap;
  },

  getAllSongs() {
    return catalogue;
  },

  getSongById(id) {
    return catalogue.find((song) => String(song.id) === String(id)) ?? null;
  },

  getSongsByIds(ids) {
    const wanted = new Set((ids || []).map(String));
    return catalogue.filter((song) => wanted.has(String(song.id)));
  },

  getGenres() {
    const seen = new Set();
    return GENRES.filter((genre) => catalogue.some((song) => song.genre === genre.name))
      .concat(catalogue.map((song) => song.genre).filter((name) => {
        if (seen.has(name) || GENRES.some((genre) => genre.name === name)) return false;
        seen.add(name);
        return true;
      }).map((name) => ({ name, color: '#6C4DFF' })));
  },

  getSongsByArtist(artistName) {
    return catalogue.filter((song) => song.artist === artistName);
  },

  getArtist(artistName) {
    return artists[artistName] ?? null;
  },
};

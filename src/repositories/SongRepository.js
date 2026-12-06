import { ARTISTS, GENRES } from '../utils/mockData';
import { createSong } from '../models/Song';
import { searchMusicVideos } from '../services/youtubeApi';

// YouTube sends text like "Rock &amp; Roll" or "Don&#39;t". This turns it back into normal text.
function decodeText(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

// Turns one YouTube search result into our Song shape (see models/Song.js).
function toSong(item) {
  const { snippet } = item;
  return createSong({
    id: item.id.videoId,
    title: decodeText(snippet.title),
    artist: decodeText(snippet.channelTitle).replace(' - Topic', ''),
    artwork: snippet.thumbnails?.high?.url ?? snippet.thumbnails?.default?.url ?? '',
    url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
  });
}

async function searchSongs(query) {
  const items = await searchMusicVideos(query);
  return items.map(toSong);
}

// The only place the app gets song data from.
// Songs now come from the YouTube Data API. Genres and artist details stay local,
// because YouTube does not give us followers, bios or albums.
// Every function that calls YouTube is async and can throw an Error with a friendly message.
export const SongRepository = {
  // Songs shown before the user types anything
  getTrendingSongs() {
    return searchSongs('top music hits');
  },

  // type is 'All', 'Songs', 'Artists' or 'Albums' (the chips on the Search screen)
  searchByType(query, type) {
    if (type === 'Albums') return searchSongs(`${query} full album`);
    if (type === 'Artists') return searchSongs(`${query} official artist`);
    return searchSongs(query);
  },

  getSongsByGenre(genreName) {
    return searchSongs(`${genreName} music`);
  },

  getSongsByArtist(artistName) {
    return searchSongs(artistName);
  },

  getGenres() {
    return GENRES;
  },

  // Extra artist info (followers, bio, albums) from our local data, or null if we have none
  getArtist(artistName) {
    return ARTISTS[artistName] ?? null;
  },
};

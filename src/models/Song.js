// Song model: builds a song object with a fixed shape.
// Missing fields get safe default values so the UI never gets undefined.
export function createSong({
  id,
  title = '',
  artist = '',
  album = '',
  artwork = '',
  duration = 0, // length in seconds
  url = '', // audio link, filled in Phase 2
  genre = '',
} = {}) {
  return { id, title, artist, album, artwork, duration, url, genre };
}

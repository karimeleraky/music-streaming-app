export function createSong({
  id,
  title = '',
  artist = '',
  album = '',
  artwork = '',
  duration = 0,
  url = '',
  genre = '',
} = {}) {
  return { id, title, artist, album, artwork, duration, url, genre };
}

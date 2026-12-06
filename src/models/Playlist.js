// Shape of a playlist, and the function that builds a new one.
// coverUri is the photo the user took or picked; without it we use a default image.
export function createPlaylist(name, coverUri = null) {
  const trimmed = name.trim();
  return {
    id: String(Date.now()),
    name: trimmed,
    songCount: 0,
    cover: coverUri ?? `https://picsum.photos/seed/${encodeURIComponent(trimmed)}/300`,
  };
}
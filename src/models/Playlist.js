// Shape of a playlist, and the function that builds a new one.
export function createPlaylist(name) {
  const trimmed = name.trim();
  return {
    id: String(Date.now()),
    name: trimmed,
    songCount: 0,
    cover: `https://picsum.photos/seed/${encodeURIComponent(trimmed)}/300`,
  };
}
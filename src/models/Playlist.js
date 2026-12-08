export function createPlaylist(name) {
  const trimmed = name.trim();

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: trimmed,
    songCount: 0,
    songIds: [],
    cover: `https://picsum.photos/seed/${encodeURIComponent(trimmed)}/300`,
  };
}

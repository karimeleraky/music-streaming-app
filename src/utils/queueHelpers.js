export function enqueueSongId(queue, songId) {
  const normalized = String(songId);
  return queue.map(String).includes(normalized) ? queue.map(String) : [...queue.map(String), normalized];
}

export function removeQueueSong(queue, songId) {
  return queue.map(String).filter((id) => id !== String(songId));
}

export function getNextQueueSongId(queue, currentId) {
  const normalized = queue.map(String);
  if (normalized.length === 0) return null;
  const index = normalized.indexOf(String(currentId));
  return normalized[(index + 1 + normalized.length) % normalized.length];
}

export function getPreviousQueueSongId(queue, currentId) {
  const normalized = queue.map(String);
  if (normalized.length === 0) return null;
  const index = normalized.indexOf(String(currentId));
  return normalized[index <= 0 ? normalized.length - 1 : index - 1];
}

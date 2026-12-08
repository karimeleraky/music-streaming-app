export function addSongIds(currentIds, selectedIds, availableIds) {
  if (!Array.isArray(selectedIds) || selectedIds.length === 0) {
    throw new Error('Select at least one song.');
  }

  const available = new Set(availableIds.map(String));

  if (selectedIds.some((id) => !available.has(String(id)))) {
    throw new Error('One or more selected songs are unavailable.');
  }

  const current = new Set(currentIds.map(String));
  const selected = [...new Set(selectedIds.map(String))];

  const newIds = selected.filter((id) => !current.has(id));

  if (newIds.length === 0) {
    throw new Error('All selected songs are already in this playlist.');
  }

  return [...currentIds.map(String), ...newIds];
}

export function removeSongId(currentIds, songId) {
  const exists = currentIds.some(
    (id) => String(id) === String(songId)
  );

  if (!exists) {
    throw new Error('This song is not in the playlist.');
  }

  return currentIds.filter(
    (id) => String(id) !== String(songId)
  );
}

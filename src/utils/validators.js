const MAX_NAME_LENGTH = 30;

// Checks a playlist name. Returns an error message, or '' when the name is valid.
export function validatePlaylistName(name, existingNames) {
  const trimmed = name.trim();

  if (trimmed === '') {
    return 'Playlist name is required';
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return `Playlist name must be ${MAX_NAME_LENGTH} characters or less`;
  }
  const exists = existingNames.some(
    (existing) => existing.toLowerCase() === trimmed.toLowerCase()
  );
  if (exists) {
    return 'A playlist with this name already exists';
  }
  return '';
}
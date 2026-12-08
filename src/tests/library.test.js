import { validatePlaylistName } from '../utils/validators';
import { PlaylistRepository } from '../repositories/PlaylistRepository';

// Unit tests for Karim's Library feature: playlist name validation and delete playlist.

describe('validatePlaylistName', () => {
  test('rejects an empty name (only spaces)', () => {
    const message = validatePlaylistName('   ', ['Gym', 'Chill']);
    expect(message).toBe('Playlist name is required');
  });

  test('rejects a duplicate name, ignoring upper/lower case', () => {
    const message = validatePlaylistName('gym', ['Gym', 'Chill']);
    expect(message).toBe('A playlist with this name already exists');
  });

  test('accepts a new, valid name', () => {
    const message = validatePlaylistName('Study', ['Gym', 'Chill']);
    expect(message).toBe('');
  });
});

describe('PlaylistRepository.remove', () => {
  test('deletes the playlist with the given id and keeps the others', () => {
    const created = PlaylistRepository.add('To Delete');
    const countBefore = PlaylistRepository.getAll().length;

    const removed = PlaylistRepository.remove(created.id);

    const remaining = PlaylistRepository.getAll();
    expect(removed).toBe(true);
    expect(remaining.length).toBe(countBefore - 1);
    expect(remaining.some((p) => p.id === created.id)).toBe(false);
  });
});

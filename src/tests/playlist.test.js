import {
  addSongIds,
  removeSongId,
} from '@/utils/playlistHelpers';

describe('playlist song operations', () => {
  test('adds multiple available songs to a playlist', () => {
    const result = addSongIds(
      ['1'],
      ['2', '3'],
      ['1', '2', '3', '4']
    );

    expect(result).toEqual(['1', '2', '3']);
  });

  test('prevents adding a song that already exists', () => {
    expect(() =>
      addSongIds(
        ['1', '2'],
        ['2'],
        ['1', '2', '3']
      )
    ).toThrow(
      'All selected songs are already in this playlist.'
    );
  });

  test('removes a song from a playlist', () => {
    const result = removeSongId(
      ['1', '2', '3'],
      '2'
    );

    expect(result).toEqual(['1', '3']);
  });
});

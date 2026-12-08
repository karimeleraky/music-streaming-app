import {
  enqueueSongId,
  removeQueueSong,
  getNextQueueSongId,
  getPreviousQueueSongId,
} from '@/utils/queueHelpers';

describe('queue operations', () => {
  test('adds a song to the queue without duplicates', () => {
    expect(enqueueSongId(['11', '22'], '22')).toEqual(['11', '22']);
    expect(enqueueSongId(['11'], '22')).toEqual(['11', '22']);
  });

  test('removes a song from the queue', () => {
    expect(removeQueueSong(['11', '22', '33'], '22')).toEqual(['11', '33']);
  });

  test('returns the next and previous queue entries with wraparound', () => {
    expect(getNextQueueSongId(['11', '22', '33'], '22')).toBe('33');
    expect(getNextQueueSongId(['11', '22', '33'], '33')).toBe('11');
    expect(getPreviousQueueSongId(['11', '22', '33'], '11')).toBe('33');
  });
});

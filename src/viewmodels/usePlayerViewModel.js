import { useMemo, useState } from 'react';
import { SongRepository } from '@/repositories/SongRepository';
import { usePlayerStore } from '@/store/playerStore';
import { SEEK_STEP_SECONDS } from '@/utils/constants';
import { formatDuration } from '@/utils/format';

export default function usePlayerViewModel() {
  const currentId = usePlayerStore((state) => state.currentId);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const playbackError = usePlayerStore((state) => state.playbackError);
  const position = usePlayerStore((state) => state.position);
  const audioDuration = usePlayerStore((state) => state.audioDuration);
  const volume = usePlayerStore((state) => state.volume);
  const favorites = usePlayerStore((state) => state.favorites);
  const toggle = usePlayerStore((state) => state.toggle);
  const next = usePlayerStore((state) => state.next);
  const previous = usePlayerStore((state) => state.previous);
  const seek = usePlayerStore((state) => state.seek);
  const skipBy = usePlayerStore((state) => state.skipBy);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleMute = usePlayerStore((state) => state.toggleMute);
  const toggleFavorite = usePlayerStore((state) => state.toggleFavorite);

  const [scrubValue, setScrubValue] = useState(null);

  const song = useMemo(
    () => (currentId ? SongRepository.getSongById(currentId) : null),
    [currentId]
  );

  const duration = song ? (audioDuration || song.duration) : 0;
  const progress = scrubValue ?? (duration > 0 ? position / duration : 0);
  const shownSeconds = scrubValue !== null ? Math.round(scrubValue * duration) : position;

  function endScrub(value) {
    seek(Math.round(value * duration));
    setScrubValue(null);
  }

  return {
    song,
    isPlaying,
    playbackError,
    progress,
    elapsedText: formatDuration(shownSeconds),
    durationText: formatDuration(duration),
    isFavorite: song ? favorites.includes(song.id) : false,
    volume,
    muted: volume === 0,
    volumeText: `${Math.round(volume * 100)} percent`,
    togglePlay: toggle,
    next,
    previous,
    rewind: () => skipBy(-SEEK_STEP_SECONDS),
    forward: () => skipBy(SEEK_STEP_SECONDS),
    startScrub: setScrubValue,
    changeScrub: setScrubValue,
    endScrub,
    setVolume,
    toggleMute,
    toggleFavorite: () => song && toggleFavorite(song.id),
  };
}

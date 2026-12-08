import { useMemo } from 'react';
import { SongRepository } from '@/repositories/SongRepository';
import { usePlayerStore } from '@/store/playerStore';

export default function useFavoritesViewModel() {
  const favoriteIds = usePlayerStore((state) => state.favorites);

  const songs = useMemo(() => SongRepository.getSongsByIds(favoriteIds), [favoriteIds]);
  const countText = `${songs.length} ${songs.length === 1 ? 'song' : 'songs'}`;

  return { songs, countText };
}

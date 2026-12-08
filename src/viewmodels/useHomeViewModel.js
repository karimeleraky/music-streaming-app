import { useMemo } from 'react';
import { SongRepository } from '@/repositories/SongRepository';
import { useAuthStore } from '@/store/authStore';
import { usePlayerStore } from '@/store/playerStore';
import { firstName, getGreeting } from '@/utils/format';

export default function useHomeViewModel() {
  const user = useAuthStore((state) => state.user);
  const recentIds = usePlayerStore((state) => state.recent);
  const favoriteIds = usePlayerStore((state) => state.favorites);

  const recentSongs = useMemo(() => SongRepository.getSongsByIds(recentIds), [recentIds]);

  return {
    greeting: getGreeting(),
    name: firstName(user?.name),
    featured: recentSongs[0] ?? null,
    recentSongs: recentSongs.slice(1),
    songCount: SongRepository.getAllSongs().length,
    genreCount: SongRepository.getGenres().length,
    favoritesCount: favoriteIds.length,
  };
}

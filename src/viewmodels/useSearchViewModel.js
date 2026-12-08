import { useState, useEffect } from 'react';
import { SongRepository } from '@/repositories/SongRepository';

const TYPES = ['All', 'Songs', 'Artists', 'Albums'];
const TYPING_DELAY = 600;

export default function useSearchViewModel() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [results, setResults] = useState(() => SongRepository.getAllSongs());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const text = query.trim();

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const songs = text ? await SongRepository.searchByType(text, type)
          : selectedGenre !== null ? await SongRepository.getSongsByGenre(selectedGenre)
          : await SongRepository.getTrendingSongs();
        if (!cancelled) setResults(songs);
      } catch (e) {
        if (!cancelled) {
          // Preserve local catalogue if YouTube is not configured/offline.
          setResults(text ? [] : SongRepository.getAllSongs());
          setError(e?.message || 'Unable to search music.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, TYPING_DELAY);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [text, type, selectedGenre, retryCount]);

  const heading = text !== '' ? 'Results' : selectedGenre ?? 'Trending now';
  function toggleGenre(name) { setSelectedGenre((current) => current === name ? null : name); }
  function retry() { setRetryCount((count) => count + 1); }

  return {
    query, setQuery, type, setType, types: TYPES, genres: SongRepository.getGenres(),
    selectedGenre, toggleGenre, results, heading, loading, error, retry,
  };
}

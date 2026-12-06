import { useState, useEffect } from 'react';
import { SongRepository } from '../repositories/SongRepository';

const TYPES = ['All', 'Songs', 'Artists', 'Albums'];
const TYPING_DELAY = 600; // ms to wait after the last key press before searching

// Decides which request to send, based on what the user typed / selected
function loadSongs(text, type, genre) {
  if (text !== '') return SongRepository.searchByType(text, type);
  if (genre !== null) return SongRepository.getSongsByGenre(genre);
  return SongRepository.getTrendingSongs();
}

// ViewModel of the Search screen: holds its state and rules, has no UI code.
export default function useSearchViewModel() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0); // changing it runs the search again

  const text = query.trim();

  // Runs every time the text, type, genre or retryCount changes
  useEffect(() => {
    let cancelled = false; // true if a newer search started, so ignore this one

    // Wait until the user stops typing, so we don't call YouTube on every letter
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const songs = await loadSongs(text, type, selectedGenre);
        if (!cancelled) setResults(songs);
      } catch (e) {
        if (!cancelled) {
          setResults([]);
          setError(e.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, text === '' ? 0 : TYPING_DELAY);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, type, selectedGenre, retryCount]);

  const heading = text !== '' ? 'Results' : selectedGenre ?? 'Trending now';

  // Tapping the selected genre again clears the filter
  function toggleGenre(name) {
    setSelectedGenre(selectedGenre === name ? null : name);
  }

  // "Try again" button after an error
  function retry() {
    setRetryCount(retryCount + 1);
  }

  return {
    query,
    setQuery,
    type,
    setType,
    types: TYPES,
    genres: SongRepository.getGenres(),
    selectedGenre,
    toggleGenre,
    results,
    heading,
    loading,
    error,
    retry,
  };
}

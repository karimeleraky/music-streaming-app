import { useState } from 'react';
import { SongRepository } from '../repositories/SongRepository';

const TYPES = ['All', 'Songs', 'Artists', 'Albums'];

// Does this song match the typed text for the selected type?
function matchesQuery(song, type, text) {
  if (text === '') return true;
  const title = song.title.toLowerCase().includes(text);
  const artist = song.artist.toLowerCase().includes(text);
  const album = song.album.toLowerCase().includes(text);
  if (type === 'Songs') return title;
  if (type === 'Artists') return artist;
  if (type === 'Albums') return album;
  return title || artist || album;
}

// ViewModel of the Search screen: holds its state and rules, has no UI code.
export default function useSearchViewModel() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState(null);

  const text = query.trim().toLowerCase();
  const results = SongRepository.getAllSongs().filter(
    (song) =>
      matchesQuery(song, type, text) &&
      (selectedGenre === null || song.genre === selectedGenre)
  );

  const heading = text !== '' ? 'Results' : selectedGenre ?? 'Trending now';

  // Tapping the selected genre again clears the filter
  function toggleGenre(name) {
    setSelectedGenre(selectedGenre === name ? null : name);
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
  };
}
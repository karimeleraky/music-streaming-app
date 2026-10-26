import { createSong } from '../models/Song';

// Fake network delay in milliseconds.
const DELAY_MS = 300;

const GENRES = ['Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Electronic', 'Classical', 'R&B', 'Indie'];

// Mock catalogue: fictional artists and albums only.
const MOCK_SONGS = [
  { id: '1', title: 'Neon Rivers', artist: 'Luna Vale', album: 'City Glow', duration: 214, genre: 'Pop' },
  { id: '2', title: 'Paper Skies', artist: 'Luna Vale', album: 'City Glow', duration: 198, genre: 'Pop' },
  { id: '3', title: 'Broken Engines', artist: 'The Rust Owls', album: 'Iron Hearts', duration: 245, genre: 'Rock' },
  { id: '4', title: 'Midnight Highway', artist: 'The Rust Owls', album: 'Iron Hearts', duration: 262, genre: 'Rock' },
  { id: '5', title: 'Concrete Dreams', artist: 'MC Orbit', album: 'Gravity Talk', duration: 187, genre: 'Hip-Hop' },
  { id: '6', title: 'Blue Lantern', artist: 'Sami Noor Quartet', album: 'Late Night Sessions', duration: 312, genre: 'Jazz' },
  { id: '7', title: 'Pixel Heartbeat', artist: 'Volt Garden', album: 'Circuit Bloom', duration: 228, genre: 'Electronic' },
  { id: '8', title: 'Static Waves', artist: 'Volt Garden', album: 'Circuit Bloom', duration: 241, genre: 'Electronic' },
  { id: '9', title: 'Winter Sonata No. 3', artist: 'Elena Marsh', album: 'Quiet Strings', duration: 356, genre: 'Classical' },
  { id: '10', title: 'Velvet Morning', artist: 'Jaylen Rose', album: 'Soft Gold', duration: 205, genre: 'R&B' },
  { id: '11', title: 'Garage Lights', artist: 'Paper Foxes', album: 'Small Rooms', duration: 193, genre: 'Indie' },
  { id: '12', title: 'Golden Hour', artist: 'Paper Foxes', album: 'Small Rooms', duration: 219, genre: 'Indie' },
].map((song) =>
  createSong({ ...song, artwork: `https://picsum.photos/seed/${song.id}/300` })
);

// Returns a Promise that resolves after ms milliseconds.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const SongRepository = {
  // Search the mock songs. type: 'all' | 'songs' | 'artists' | 'albums'.
  async searchSongs(query, type = 'all') {
    await wait(DELAY_MS);

    const q = (query ?? '').trim().toLowerCase();
    if (!q) return [];

    const has = (text) => text.toLowerCase().includes(q);

    return MOCK_SONGS.filter((song) => {
      switch (type) {
        case 'songs':
          return has(song.title);
        case 'artists':
          return has(song.artist);
        case 'albums':
          return has(song.album);
        default: // 'all'
          return has(song.title) || has(song.artist) || has(song.album);
      }
    });
  },

  // List of genres for the browse section.
  getGenres() {
    return [...GENRES];
  },
};

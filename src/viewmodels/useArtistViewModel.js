import { useState, useEffect } from 'react';
import { SongRepository } from '@/repositories/SongRepository';

const TABS = ['Songs', 'Albums', 'About'];
const UNKNOWN_ARTIST = {
  followers: 0, image: 'https://picsum.photos/seed/unknown/400',
  bio: 'No information about this artist yet.', albums: [],
};
function formatFollowers(count) { return count >= 1000 ? `${(count / 1000).toFixed(1)}K` : String(count); }

export default function useArtistViewModel(artistName) {
  const [tab, setTab] = useState('Songs');
  const [following, setFollowing] = useState(false);
  const [songs, setSongs] = useState(() => SongRepository.getSongsByArtist(artistName));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const artist = SongRepository.getArtist(artistName) ?? UNKNOWN_ARTIST;

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true); setError('');
      try {
        const result = await SongRepository.getYouTubeSongsByArtist(artistName);
        if (!cancelled) setSongs(result);
      } catch (e) {
        if (!cancelled) {
          setSongs(SongRepository.getSongsByArtist(artistName));
          setError(e?.message || 'Unable to load artist songs.');
        }
      } finally { if (!cancelled) setLoading(false); }
    }
    load();
    return () => { cancelled = true; };
  }, [artistName, retryCount]);

  const followersText = artist.followers > 0 ? formatFollowers(artist.followers + (following ? 1 : 0)) : '—';
  function toggleFollow() { setFollowing((value) => !value); }
  function retry() { setRetryCount((count) => count + 1); }

  return { artist, songs, tabs, tab, setTab, following, toggleFollow, followersText, loading, error, retry };
}

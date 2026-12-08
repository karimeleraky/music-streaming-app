import { useState } from 'react';
import { SongRepository } from '@/repositories/SongRepository';

const TABS = ['Songs', 'Albums', 'About'];

const UNKNOWN_ARTIST = {
  followers: 0,
  image: 'https://picsum.photos/seed/unknown/400',
  bio: 'No information about this artist yet.',
  albums: [],
};

function formatFollowers(count) {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}K` : String(count);
}

export default function useArtistViewModel(artistName) {
  const [tab, setTab] = useState('Songs');
  const [following, setFollowing] = useState(false);

  const artist = SongRepository.getArtist(artistName) ?? UNKNOWN_ARTIST;
  const songs = SongRepository.getSongsByArtist(artistName);

  const followersText = artist.followers > 0 ? formatFollowers(artist.followers + (following ? 1 : 0)) : '—';

  function toggleFollow() {
    setFollowing(!following);
  }

  return {
    artist,
    songs,
    tabs: TABS,
    tab,
    setTab,
    following,
    toggleFollow,
    followersText,
  };
}

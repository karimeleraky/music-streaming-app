async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

const ARTISTS_TO_SEARCH = [
  'Amr Diab',
  'Nancy Ajram',
  'Tamer Hosny',
  'Mohamed Hamaki',
  'Umm Kulthum',
  'The Weeknd',
  'Adele',
  'Ed Sheeran',
  'Taylor Swift',
  'Coldplay',
  'Billie Eilish',
];

function normalizeTrack(track) {
  const artwork = (track.artworkUrl100 || '').replace('100x100', '600x600').replace(/^http:/, 'https:');
  return {
    id: String(track.trackId),
    title: track.trackName,
    artist: track.artistName,
    album: track.collectionName || 'Single',
    genre: track.primaryGenreName || 'Pop',
    artwork,
    duration: Math.max(1, Math.round((track.trackTimeMillis || 180000) / 1000)),
    previewUrl: track.previewUrl ? track.previewUrl.replace(/^http:/, 'https:') : null,
    storeUrl: (track.trackViewUrl || track.collectionViewUrl || null)?.replace(/^http:/, 'https:'),
  };
}

export async function loadAppleMusicCatalog() {
  const requests = ARTISTS_TO_SEARCH.map(async (artist) => {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=20&country=US`;
      const response = await fetchWithTimeout(url, 8000);
      if (!response.ok) throw new Error('Unable to load the music catalogue.');
      const result = await response.json();
      return (result.results || []).filter(
        (track) => track.artistName.toLowerCase().includes(artist.toLowerCase()) &&
          track.previewUrl && track.trackId && track.trackName
      ).slice(0, 5).map(normalizeTrack);
    });
  const responses = await Promise.allSettled(requests);

  const unique = new Map();
  responses.filter((item) => item.status === 'fulfilled')
    .flatMap((item) => item.value)
    .forEach((song) => unique.set(song.id, song));
  const songs = [...unique.values()];
  if (songs.length < 10) throw new Error('The music catalogue returned too few songs.');

  const artistNames = [...new Set(songs.map((song) => song.artist))].slice(0, 12);
  const artistResults = await Promise.allSettled(artistNames.map(async (artistName) => {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(artistName)}`;
    const response = await fetchWithTimeout(url, 5000);
    if (!response.ok) return [artistName, null];
    const info = await response.json();
    return [artistName, {
      bio: info.extract || `${artistName} artist profile.`,
      image: info.thumbnail?.source || null,
      description: info.description || null,
    }];
  }));
  const artistInfo = Object.fromEntries(
    artistResults.filter((result) => result.status === 'fulfilled')
      .map((result) => result.value).filter((entry) => entry[1])
  );

  return songs.map((song) => ({ ...song, artistInfo: artistInfo[song.artist] || null }));
}

// The only file that talks to the YouTube Data API v3.
// It returns YouTube's raw results; SongRepository turns them into Song objects.

const API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY; // read from the .env file
const BASE_URL = 'https://www.googleapis.com/youtube/v3';
const MUSIC_CATEGORY = '10'; // YouTube's category id for "Music"

// Searches YouTube for music videos that match `query`.
// Throws an Error with a user-friendly message when something goes wrong.
export async function searchMusicVideos(query, maxResults = 20) {
  if (!API_KEY || API_KEY === 'PASTE_YOUR_KEY_HERE') {
    throw new Error('YouTube API key is missing. Add it to the .env file.');
  }

  const params = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    videoCategoryId: MUSIC_CATEGORY,
    maxResults: String(maxResults),
    q: query,
    key: API_KEY,
  });

  let response;
  try {
    response = await fetch(`${BASE_URL}/search?${params}`);
  } catch (error) {
    // fetch only fails like this when there is no connection
    throw new Error('No internet connection. Please check your network and try again.');
  }

  if (!response.ok) {
    if (response.status === 403) {
      throw new Error('YouTube daily limit reached or the API key is not allowed.');
    }
    throw new Error('Could not load music from YouTube. Please try again.');
  }

  const data = await response.json();
  return data.items ?? [];
}

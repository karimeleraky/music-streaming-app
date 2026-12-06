// Quick manual test for src/services/youtubeApi.js (not part of the app).
// Run:  node --env-file=.env scripts/try-youtube.mjs "amr diab"
import { searchMusicVideos } from '../src/services/youtubeApi.js';

const query = process.argv[2] ?? 'amr diab';
try {
  const items = await searchMusicVideos(query, 5);
  console.log(`Found ${items.length} results for "${query}":`);
  for (const item of items) {
    console.log(`- ${item.snippet.title}  |  ${item.snippet.channelTitle}`);
  }
} catch (error) {
  console.log('Error message shown to the user:', error.message);
}

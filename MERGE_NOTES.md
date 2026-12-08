# Merge candidate notes

This project uses Farid's Phase 2 application as the foundation and incorporates the YouTube discovery implementation from the `search-library-artist` branch.

## Integrated
- YouTube Data API v3 service (`src/services/youtubeApi.js`)
- YouTube result mapping into the existing Song model/repository
- Search ViewModel asynchronous YouTube searches with debounce, loading/error/retry states
- Artist ViewModel asynchronous YouTube artist-song loading with loading/error/retry states
- Existing Farid app UI, authentication, favorites, player, playlist management, SQLite and Supabase sync retained
- Friend's camera/gallery image-picker service for playlist cover selection
- Local SQLite playlist cover URI column with migration for existing databases

## Setup
1. Run `npm install`
2. Configure `.env` or `.env.local` with `EXPO_PUBLIC_YOUTUBE_API_KEY` using a YouTube Data API v3 key.
3. Run `npx expo install --check`
4. Run `npm test`
5. Run `npx expo start --clear`

## Verification caveat
This is a merge candidate, not yet runtime-verified. Dependency installation was not completed in the build environment. Playlist cover image URIs are saved locally in SQLite; current Supabase playlist schema only synchronizes playlist name and song IDs, so cover image synchronization across devices is not included. Friend's Library delete workflow remains to be reconciled with Farid's authenticated repository design before claiming every branch feature is complete.

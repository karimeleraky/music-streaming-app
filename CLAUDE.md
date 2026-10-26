# Project context (read this first)

## What this is
University coursework: module 26CSCI38H "Mobile Application Development" (The British University in Egypt).
Team of 2 students (me + my teammate Fared). Project = a **music streaming app** built with **React Native (Expo, blank template)**.
Folder: `music-app`. OS: Windows. I preview the app in the browser in mobile view (`npx expo start --web`) and sometimes on a phone with Expo Go.

I am a beginner. Explain things simply (Egyptian Arabic is fine, code and identifiers in English).

## Current phase: Phase 1 (Analysis, Architecture, Prototype)
Phase 1 needs UI implementation only: screens with **mock data**, no real API, no real storage yet.
Phase 2 (later): real persistent storage, a Google API (YouTube Data API), a device feature (e.g. camera for profile picture), form validation, error handling, 3 unit tests, and a full AI engineering log.

## Screens split
- Me: **Search / Music Catalogue**, **Library** (playlists), **Artist Page**, plus **Profile** as an optional bonus screen.
- Fared: Home, Full-screen Player, Favorites.
- Do NOT edit or create Fared's screens.

## Functional requirements (mine)
1. Search for songs, artists, and albums and filter the results by type.
2. Browse the music catalogue by genre.
3. Create a playlist with a unique name; reject empty or duplicate names.
4. Delete an existing playlist.
5. View an artist's page, including popular songs and albums.

Supporting use cases: Fetch results from API (included by search, browse, artist page), Filter by type and Save recent search (extend Search), Validate playlist name (included by Create playlist), Confirm deletion (included by Delete playlist).

## Architecture: MVVM + Repository (mandatory, a monolithic project gets zero)
```
src/
  models/          Song, Playlist, Artist (plain data shapes)
  views/screens/   screens (UI only, no business logic)
  views/components/ reusable UI pieces (SongItem, PlaylistCard, GenreCard)
  viewmodels/      one custom hook per screen (state + validation + actions)
  repositories/    data access (mock now, API/storage in Phase 2)
  services/        youtubeApi.js, storage.js (Phase 2)
  navigation/      React Navigation (bottom tabs + stack)
  utils/           validators, constants
```
Rules: views never contain validation or data access; viewmodels never contain JSX; repositories hide where data comes from.
Shared Song shape (to confirm with Fared): `id, title, artist, album, artwork, duration, url`.

## Style
Dark theme (background `#121212`, inputs `#2a2a2a`, white text), like Spotify.
Already created: `src/views/screens/SearchScreen.js` (title + search input only).

## Git
Mandatory: one branch per member, commits from each member's own account. My branch name: `search-library-artist`. (I am still on `master` and need to switch.) Do not commit or push unless I ask.

## Rules for you (course AI policy)
- Work in **small pieces**: one component or function per request. Never generate the whole app or a whole module in one go.
- Explain every piece you write in simple words, so I can answer questions about it in the viva.
- After each piece, tell me in one line what was generated so I can log it in `ai-log.md` (prompt, output, my changes, how I verified it, why I used AI).
- Never write text for my report; only help with code.
- Prefer teaching me over doing it silently. If I ask for something too big, split it and ask me to confirm.

## Open items
- Not yet confirmed with the instructor whether Expo is accepted or plain React Native CLI is required.
- Song model and navigation structure not yet agreed with Fared.

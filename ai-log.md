# AI Engineering Log – Karim Abo el Naser (235551)

Module: 26CSCI38H Mobile Application Development – Phase 2
Tool used: Claude (Anthropic), connected to my project folder in VS Code, so it could read and edit the files directly.
How I worked: I asked for one small piece at a time (one file or one function), read the explanation of every piece, tested it myself in the browser (`npx expo start --web`) and committed each finished feature from my own GitHub account.

The conversation with the AI was in Egyptian Arabic. For each entry, "Request" states in English what I asked the AI to do; the step was first explained to me, and I approved it before any code was written.

---

## Entry 1 – Protect the API key (.gitignore)
- **Date:** 2026-12-06
- **File:** `.gitignore`
- **Request:** Add the `.env` file to `.gitignore` so that the YouTube API key is never committed to GitHub.
- **AI output:** Added one line `.env` above the existing `.env*.local` rule.
- **My changes:** None.
- **How I verified:** `git diff` showed only one added line. Later, after creating `.env`, it never appeared in `git status`, so Git ignores it.
- **Critical analysis:** The original Expo `.gitignore` only had `.env*.local`, which ignores files like `.env.local` but not a plain `.env`. Without this fix my YouTube key would have been pushed to a public repository, which the module rules forbid.
- **Why I used AI:** I did not know how `.gitignore` patterns work.

---

## Entry 2 – Delete playlist: `remove` in PlaylistRepository
- **Date:** 2026-12-06
- **File:** `src/repositories/PlaylistRepository.js`
- **Request:** Explain how a delete-playlist feature should work in MVVM, then add a `remove(id)` function to `PlaylistRepository`.
- **AI output:** `remove(id)` keeps every playlist except the one with that id using `filter`, and returns `true` if one was removed.
- **My changes:** None.
- **How I verified:** Tested through the full delete flow (Entry 5) and by unit test (Entry 15).
- **Critical analysis:** Using `filter` creates a new array instead of changing the old one, which matches how React state is updated. Returning true/false makes the function easy to test.
- **Why I used AI:** To build the feature step by step in the same MVVM layers as the rest of my code.

---

## Entry 3 – Delete playlist: ViewModel logic
- **Date:** 2026-12-06
- **File:** `src/viewmodels/useLibraryViewModel.js`
- **Request:** Add the delete-playlist logic to `useLibraryViewModel`: remember the selected playlist, open/close a confirmation popup, and delete on confirm.
- **AI output:** New state `playlistToDelete` (null = popup closed) and three actions: `askDelete(playlist)`, `cancelDelete()`, `confirmDelete()` (calls `PlaylistRepository.remove`, reloads the list, closes the popup).
- **My changes:** None.
- **How I verified:** Tested in the browser (Entry 5).
- **Critical analysis:** One state variable does two jobs: it decides if the confirm popup is visible and remembers which playlist to delete. The ViewModel has no JSX, so the MVVM rule is respected.
- **Why I used AI:** I was not sure where the "confirm deletion" logic should live in MVVM.

---

## Entry 4 – Delete playlist: trash button on the card
- **Date:** 2026-12-06
- **File:** `src/views/components/PlaylistCard.js`
- **Request:** Add a trash button to `PlaylistCard` that reports the press to the screen through an `onDelete` prop.
- **AI output:** New `onDelete` prop and a round trash icon (Ionicons `trash-outline`) on the top-right of the cover using `position: 'absolute'`.
- **My changes:** None.
- **How I verified:** Saw the trash icon on every playlist card in the browser.
- **Critical analysis:** The card does not know how deleting works; it only reports the press through `onDelete`, so the component stays reusable.
- **Why I used AI:** I did not know how to place a button on top of an image.

---

## Entry 5 – Delete playlist: confirm popup on the Library screen
- **Date:** 2026-12-06
- **File:** `src/views/screens/LibraryScreen.js`
- **Request:** Connect the trash button on the Library screen and show a confirmation popup (Cancel / Delete) before deleting a playlist.
- **AI output:** Each card gets `onDelete={() => askDelete(item)}`. A second `Modal` shows `Delete "<name>"?` with Cancel and a red Delete button.
- **My changes:** None.
- **How I verified:** Ran the app in the browser: pressed the trash icon, Cancel kept the playlist, Delete removed it. Committed as "Add delete playlist with confirmation".
- **Critical analysis:** A `Modal` was used instead of `Alert.alert` because `Alert` does not work in the web preview I use for testing. Limitation: deleted playlists come back after a refresh, because playlists are not saved to storage yet.
- **Why I used AI:** To finish FR4 quickly before the deadline.

---

## Entry 6 – Google API: YouTube service
- **Date:** 2026-12-06
- **File:** new `src/services/youtubeApi.js`
- **Request:** Create a service in `src/services/youtubeApi.js` that searches YouTube Data API v3 for music videos using the key in `.env`, with user-friendly error messages.
- **AI output:** `searchMusicVideos(query, maxResults)` calls the YouTube Data API v3 `search` endpoint (type video, category 10 = Music) with the key from `.env` (`EXPO_PUBLIC_YOUTUBE_API_KEY`). Throws friendly errors for: missing key, no internet, 403 (quota/key problem), other failures.
- **My changes:** None.
- **How I verified:** Ran a small script (`scripts/try-youtube.mjs`) and the app without a key: the app showed "YouTube API key is missing. Add it to the .env file." with a Try again button. After adding the key, real songs appeared.
- **Critical analysis:** Only this file knows about YouTube, so the API could be replaced without touching the screens. YouTube search results do not include song length or album name.
- **Why I used AI:** I had never called a REST API from React Native before.

---

## Entry 7 – Google API: SongRepository uses YouTube
- **Date:** 2026-12-06
- **File:** `src/repositories/SongRepository.js`
- **Request:** Update `SongRepository` so songs come from the YouTube service and are converted into our `Song` model, keeping genres and artist details local.
- **AI output:** `toSong` converts each YouTube result into our Song model with `createSong` (videoId → id, title, channel → artist, thumbnail → artwork, watch link → url). `decodeText` fixes codes like `&#39;`. New async functions: `getTrendingSongs`, `searchByType`, `getSongsByGenre`, `getSongsByArtist`. Genres and artist details (followers, bio, albums) stay local.
- **My changes:** None.
- **How I verified:** Trending songs from YouTube appeared on the Search screen with titles and pictures.
- **Critical analysis:** The type chips (Songs/Artists/Albums) now change the search words (for example "… full album"), because YouTube cannot filter by album. The channel name is not always the real artist name.
- **Why I used AI:** Converting the API's JSON into my own Song model was new to me.

---

## Entry 8 – Search ViewModel: loading and error states
- **Date:** 2026-12-06
- **File:** `src/viewmodels/useSearchViewModel.js`
- **Request:** Update `useSearchViewModel` to load songs from the repository asynchronously, with loading and error states, a retry action, and a delay after typing to save API quota.
- **AI output:** Results are loaded in `useEffect` when the text, type, genre or retry counter changes. Waits 600 ms after typing stops before calling YouTube. New `loading`, `error`, `retry()`. A `cancelled` flag ignores old responses.
- **My changes:** None.
- **How I verified:** Saw the spinner, then the error message without a key, and results with the key.
- **Critical analysis:** The 600 ms delay matters because the YouTube API has a daily quota (search costs 100 units of 10,000), so searching on every letter would use it up quickly.
- **Why I used AI:** I did not know `useEffect` or how to handle async data in a hook.

---

## Entry 9 – Search screen: loading, error and retry UI
- **Date:** 2026-12-06
- **File:** `src/views/screens/SearchScreen.js`
- **Request:** Show loading, error (with a Try again button) and empty states on the Search screen.
- **AI output:** The screen shows a spinner with "Loading music...", or the error in red with "Try again", or the results grid ("No songs found" when empty).
- **My changes:** None.
- **How I verified:** Saw the red error and Try again button without a key (screenshot in report), and the results with the key.
- **Critical analysis:** Covers the brief's requirement for clear loading, empty and error states.
- **Why I used AI:** To finish the UI states quickly and consistently.

---

## Entry 10 – Artist page: songs from YouTube
- **Date:** 2026-12-06
- **Files:** `src/viewmodels/useArtistViewModel.js`, `src/views/screens/ArtistScreen.js`, `src/views/components/SongItem.js`
- **Request:** Load the artist's songs from YouTube on the Artist page with the same loading/error/retry pattern, and hide the song length when it is unknown.
- **AI output:** Same loading/error/retry pattern as Search for the artist's songs. `SongItem` hides the duration when it is 0.
- **My changes:** None.
- **How I verified:** Opened an artist page from a search result.
- **Critical analysis:** Without the fix, every YouTube song would show "0:00" because search results have no length.
- **Why I used AI:** Repeating an existing pattern on a second screen.

---

## Entry 11 – Device feature: camera / gallery service
- **Date:** 2026-12-06
- **File:** new `src/services/imagePicker.js` (installed `expo-image-picker`)
- **Request:** Create a service in `src/services/imagePicker.js` that takes a photo with the camera or picks one from the gallery, with permission handling.
- **AI output:** `takePhoto()` and `pickFromGallery()`: ask for permission, open the camera or gallery with square cropping, return the photo uri or `null` if cancelled, throw a friendly error if permission is denied.
- **My changes:** None.
- **How I verified:** Function names checked against the installed library; tested through the Library screen (Entry 14).
- **Critical analysis:** Permission handling is part of error handling: if the user refuses, a clear message appears instead of a crash.
- **Why I used AI:** First time using a device hardware feature.

---

## Entry 12 – Device feature: playlist cover photo in the model
- **Date:** 2026-12-06
- **Files:** `src/models/Playlist.js`, `src/repositories/PlaylistRepository.js`
- **Request:** Allow a playlist to have a cover photo in the `Playlist` model and in `PlaylistRepository.add`, falling back to the default image.
- **AI output:** `createPlaylist(name, coverUri = null)` uses the user's photo as cover, or the default image (`??`). `PlaylistRepository.add` passes the photo.
- **My changes:** None.
- **How I verified:** `git diff`; the default value keeps old calls working (unit tests still pass).
- **Critical analysis:** The default parameter avoids breaking any existing code.
- **Why I used AI:** Small change, done to keep the feature consistent across MVVM layers.

---

## Entry 13 – Device feature: Library ViewModel handles the cover
- **Date:** 2026-12-06
- **File:** `src/viewmodels/useLibraryViewModel.js`
- **Request:** Add cover-photo state and actions to `useLibraryViewModel`, showing an error message if the user denies permission.
- **AI output:** New state `coverUri`; `takeCoverPhoto()` and `pickCoverFromGallery()` share `chooseCover(openPicker)` with `try/catch` that shows errors in the existing error message; `removeCover()`; the photo is passed to `PlaylistRepository.add`.
- **My changes:** None.
- **How I verified:** Tested through the screen (Entry 14).
- **Critical analysis:** Passing the picker function as a parameter avoids duplicating the same try/catch code for camera and gallery.
- **Why I used AI:** I did not know how to handle errors from async functions.

---

## Entry 14 – Device feature: camera and gallery buttons
- **Date:** 2026-12-06
- **File:** `src/views/screens/LibraryScreen.js`
- **Request:** Add Take photo / Choose from gallery buttons and a cover preview to the New Playlist sheet on the Library screen.
- **AI output:** The "New playlist" sheet has a cover preview (with "Remove") and two buttons: "Take photo" and "Choose from gallery".
- **My changes:** None.
- **How I verified:** Created a playlist with a cover photo and it appeared as the playlist cover. Committed as "Add playlist cover photo from camera or gallery".
- **Critical analysis:** In the browser, "Take photo" may open a file picker instead of the camera; the real camera works on a phone with Expo Go.
- **Why I used AI:** To finish the device feature before the deadline.

---

## Entry 15 – Unit tests for the Library feature
- **Date:** 2026-12-07
- **Files:** new `src/tests/library.test.js`; `package.json` (`"test": "jest"`, preset `jest-expo`)
- **Request:** Write Jest unit tests for my part of the app: playlist name validation and deleting a playlist.
- **AI output:** 4 Jest tests: `validatePlaylistName` rejects a name with only spaces, rejects a duplicate ignoring case, accepts a valid name; `PlaylistRepository.remove` deletes the right playlist.
- **My changes:** None.
- **How I verified:** Ran `npm test` on my laptop: 1 test suite passed, 4 tests passed, 4 total (3.84 s). Screenshot in the report.
- **Critical analysis:** The tests cover pure logic (validator and repository), not the YouTube API, because API calls need the internet and a key and would make the tests unreliable.
- **Why I used AI:** I had never written Jest tests before.

---

## Summary
- 15 AI interactions, all on my own screens (Search, Library, Artist) and my Phase 2 parts (YouTube API, camera feature, delete playlist, error handling, unit tests).
- I tested every feature in the browser and committed each one from my own account.
- What I learned: MVVM layers (service → repository → ViewModel → View), `useEffect` and async data loading, error handling with `try/catch`, and Jest tests.

# AI Engineering Log – Karim Abo el Naser (235551)

Module: 26CSCI38H Mobile Application Development – Phase 2
Tool used: Claude (Anthropic), working directly on the project files.

For each entry: Prompt → Output → My changes + how I verified → Why I used AI.
Sections marked "TODO (me)" must be written in my own words.

---

## Entry 1 – Protect the API key (.gitignore)
- **Date:** 2026-12-06
- **Feature / file:** `.gitignore`
- **Prompt (verbatim):** TODO (me) – I asked what to do first in Phase 2; Claude suggested adding `.env` to `.gitignore` and I agreed.
- **AI output:** Added one line `.env` above `.env*.local` in `.gitignore`.
- **My changes:** None.
- **How I verified:** Opened `.gitignore` and ran `git diff` – only one line was added.
- **Critical analysis:** TODO (me) – e.g. the old rule `.env*.local` only ignored files like `.env.local`, not `.env`, so the key would have been pushed.
- **Why I used AI:** TODO (me)

---

## Entry 2 – Delete playlist: `remove` in the repository
- **Date:** 2026-12-06
- **Feature / file:** Delete playlist (FR4) – `src/repositories/PlaylistRepository.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** New function `remove(id)` that keeps every playlist except the one with that id (`filter`) and returns `true` if one was removed.
- **My changes:** None yet.
- **How I verified:** TODO (me) – checked with `git diff` that only `remove` was added; will test the full delete flow once the button is added.
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 3 – Delete playlist: ViewModel logic
- **Date:** 2026-12-06
- **Feature / file:** Delete playlist (FR4) – `src/viewmodels/useLibraryViewModel.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** New state `playlistToDelete` (null = confirm popup closed) and three actions: `askDelete(playlist)` opens the popup, `cancelDelete()` closes it, `confirmDelete()` calls `PlaylistRepository.remove`, reloads the list and closes the popup. All returned to the screen.
- **My changes:** None yet.
- **How I verified:** TODO (me) – `git diff` shows only additions; existing create-playlist code untouched.
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 4 – Delete playlist: trash button on the card
- **Date:** 2026-12-06
- **Feature / file:** Delete playlist (FR4) – `src/views/components/PlaylistCard.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** New `onDelete` prop and a round trash icon (Ionicons `trash-outline`) placed with `position: 'absolute'` on the top-right of the cover; pressing it calls `onDelete`.
- **My changes:** None yet.
- **How I verified:** TODO (me) – will check in the browser once the screen passes `onDelete`.
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 5 – Delete playlist: confirm popup on the Library screen
- **Date:** 2026-12-06
- **Feature / file:** Delete playlist (FR4) + Confirm deletion – `src/views/screens/LibraryScreen.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** Each `PlaylistCard` now gets `onDelete={() => askDelete(item)}`. A second `Modal` is visible while `playlistToDelete !== null`, shows `Delete "<name>"?` with Cancel (`cancelDelete`) and a red Delete button (`confirmDelete`). Reuses the existing sheet styles; added `message` and `deleteButton` styles.
- **My changes:** TODO (me)
- **How I verified:** All 4 changed files parse without syntax errors. TODO (me) – ran `npx expo start --web`, deleted a playlist, checked Cancel keeps it and Delete removes it.
- **Critical analysis:** TODO (me) – e.g. used a Modal instead of `Alert.alert` because Alert does not work in the web preview.
- **Why I used AI:** TODO (me)


---

## Entry 6 – Google API: YouTube service
- **Date:** 2026-12-06
- **Feature / file:** Google API (YouTube Data API v3) – new file `src/services/youtubeApi.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** `searchMusicVideos(query, maxResults)` builds a `search` request (type=video, category 10 = Music) with the key from `.env` (`EXPO_PUBLIC_YOUTUBE_API_KEY`), calls it with `fetch`, and returns the raw `items`. Throws friendly errors for: missing key, no internet, 403 (quota/key problem), any other failed response.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me) – test once the API key is added.
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 7 – Google API: SongRepository uses YouTube
- **Date:** 2026-12-06
- **Feature / file:** `src/repositories/SongRepository.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** Repository now gets songs from `searchMusicVideos` instead of mock data. `toSong` converts each YouTube result into our Song model with `createSong` (videoId → id, title, channel name → artist, thumbnail → artwork, watch link → url); `decodeText` fixes HTML codes like `&#39;`. New async functions: `getTrendingSongs`, `searchByType(query, type)`, `getSongsByGenre`, `getSongsByArtist`. `getGenres` and `getArtist` stay local (YouTube has no followers/bio/albums). Removed `getAllSongs`.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me) – test after ViewModels are updated and key is added.
- **Critical analysis:** TODO (me) – e.g. search results have no album or duration; type filter is done by changing the search words.
- **Why I used AI:** TODO (me)

---

## Entry 8 – Search ViewModel: load from YouTube with loading/error states
- **Date:** 2026-12-06
- **Feature / file:** `src/viewmodels/useSearchViewModel.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** Results are now state loaded inside `useEffect` whenever the text, type, genre or retry counter changes. `loadSongs` picks the request (typed text → `searchByType`, genre → `getSongsByGenre`, nothing → `getTrendingSongs`). Waits 600 ms after typing stops (`setTimeout`) so YouTube is not called on every letter (saves API quota). New `loading`, `error` and `retry()` for the screen; a `cancelled` flag ignores old responses if a newer search started. Removed the old local `matchesQuery` filter.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 9 – Search screen: loading, error and retry UI
- **Date:** 2026-12-06
- **Feature / file:** `src/views/screens/SearchScreen.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** Screen now shows one of three states: a spinner (`ActivityIndicator`) with "Loading music..." while `loading`; the error message in red with a "Try again" button (calls `retry`) when `error` is set; otherwise the results grid (still shows "No songs found" when empty). Added `center`, `errorText`, `retryButton`, `retryText` styles.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 10 – Artist page: songs from YouTube with loading/error states
- **Date:** 2026-12-06
- **Feature / file:** `src/viewmodels/useArtistViewModel.js`, `src/views/screens/ArtistScreen.js`, `src/views/components/SongItem.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** ViewModel loads the artist's songs with `SongRepository.getSongsByArtist` inside `useEffect` (same pattern as Search: `loading`, `error`, `retry`, `cancelled` flag). Followers/bio/albums still come from local data. Songs tab shows a spinner while loading, the error message + "Try again" on failure, "No songs yet" when empty. `SongItem` hides the duration when it is 0 (YouTube search results have no length).
- **My changes:** None yet.
- **How I verified:** Files parse without errors. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 11 – Device feature: camera / gallery service
- **Date:** 2026-12-06
- **Feature / file:** Device feature (camera + photo gallery) – new file `src/services/imagePicker.js` (installed `expo-image-picker` 58.0.10 with `npx expo install`)
- **Prompt (verbatim):** TODO (me)
- **AI output:** `takePhoto()` asks for camera permission then opens the camera; `pickFromGallery()` asks for gallery permission then opens the photo library. Both use square cropping (`aspect: [1, 1]`, `quality: 0.7`), return the photo `uri` or `null` if cancelled, and throw a friendly error if permission is denied.
- **My changes:** None yet.
- **How I verified:** File parses without errors; checked function names against the installed library's type definitions. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 12 – Device feature: playlist can have a cover photo
- **Date:** 2026-12-06
- **Feature / file:** `src/models/Playlist.js`, `src/repositories/PlaylistRepository.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** `createPlaylist(name, coverUri = null)` uses the user's photo as `cover`, or the old default image when there is none (`??`). `PlaylistRepository.add(name, coverUri = null)` passes the photo to the model. Default value keeps old calls working.
- **My changes:** None yet.
- **How I verified:** `git diff` shows only these lines changed. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 13 – Device feature: Library ViewModel handles the cover photo
- **Date:** 2026-12-06
- **Feature / file:** `src/viewmodels/useLibraryViewModel.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** New state `coverUri`. `takeCoverPhoto()` / `pickCoverFromGallery()` both go through `chooseCover(openPicker)`, which awaits the picker, keeps the photo (ignores `null` = cancelled) and puts any error (e.g. permission denied) into the existing `error` message. `removeCover()` clears it; `closeSheet()` resets it; `createPlaylist` now passes `coverUri` to `PlaylistRepository.add`.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me)
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 14 – Device feature: camera/gallery buttons on the Library screen
- **Date:** 2026-12-06
- **Feature / file:** `src/views/screens/LibraryScreen.js`
- **Prompt (verbatim):** TODO (me)
- **AI output:** The "New playlist" sheet now has a cover row under the name input: a 72×72 preview (empty image icon, or the chosen photo with "Remove" which calls `removeCover`) and two buttons, "Take photo" (`takeCoverPhoto`) and "Choose from gallery" (`pickCoverFromGallery`), with Ionicons. Added the matching styles.
- **My changes:** None yet.
- **How I verified:** File parses without errors. TODO (me) – tested creating a playlist with a gallery photo in the browser / with the camera in Expo Go.
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

---

## Entry 15 – Unit tests for the Library feature
- **Date:** 2026-12-07
- **Feature / file:** new file `src/tests/library.test.js`; `package.json` (`"test": "jest"`, `"jest": { "preset": "jest-expo" }`; installed `jest` and `jest-expo` with `npx expo install`)
- **Prompt (verbatim):** TODO (me)
- **AI output:** 4 Jest tests: `validatePlaylistName` rejects a name with only spaces, rejects a duplicate ignoring case ("gym" vs "Gym"), accepts a valid new name; `PlaylistRepository.remove` deletes the right playlist (returns true, list shrinks by one, id no longer present).
- **My changes:** None yet.
- **How I verified:** Ran `npm test` on my laptop: 1 test suite passed, 4 tests passed, 4 total (3.84 s).
- **Critical analysis:** TODO (me)
- **Why I used AI:** TODO (me)

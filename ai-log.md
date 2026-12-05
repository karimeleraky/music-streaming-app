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

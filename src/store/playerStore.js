import { create } from 'zustand';
import { SongRepository } from '@/repositories/SongRepository';
import { useSettingsStore } from '@/store/settingsStore';
import { setFavorite } from '@/services/database';
import { syncFavorite } from '@/services/syncService';
import { enqueueSongId, removeQueueSong, getNextQueueSongId, getPreviousQueueSongId } from '@/utils/queueHelpers';
import { playPreview, pausePreview, resumePreview, seekPreview, setPreviewVolume, stopPreview } from '@/services/audioPlayback';

const MAX_RECENT = 10;
function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
function pushRecent(recent, id) { return [String(id), ...recent.filter((item) => String(item) !== String(id))].slice(0, MAX_RECENT); }
function durationOf(id) { const song = id ? SongRepository.getSongById(id) : null; return song ? song.duration : 0; }

export const usePlayerStore = create((set, get) => ({
  queue: [],
  currentId: null,
  isPlaying: false,
  position: 0,
  audioDuration: 0,
  volume: 0.8,
  lastVolume: 0.8,
  favorites: [],
  recent: [],
  hydrateFavorites: (ids) => set({ favorites: ids.map(String) }),
  setAudioStatus: (status) => set((state) => ({
    position: status.position,
    audioDuration: status.duration,
    playbackError: status.error,
    isPlaying: status.isPlaying,
    volume: state.volume,
  })),
  play: (id) => {
    const song = SongRepository.getSongById(id);
    if (!song) return;
    set((state) => ({
      currentId: String(id),
      isPlaying: true,
      position: 0,
      audioDuration: 0,
      playbackError: null,
      recent: pushRecent(state.recent, id),
      queue: state.queue.length === 0 ? [String(id)] : enqueueSongId(state.queue, id),
    }));
    setPreviewVolume(get().volume);
    playPreview(song).catch((error) => set({ isPlaying: false, playbackError: error.message }));
  },
  stop: () => { stopPreview(); set({ currentId: null, isPlaying: false, position: 0, audioDuration: 0 }); },
  toggle: () => {
    if (get().currentId === null) return;
    if (get().isPlaying) { pausePreview(); set({ isPlaying: false }); }
    else { resumePreview(); set({ isPlaying: true }); }
  },
  setQueue: (ids) => set({ queue: [...new Set(ids.map(String))].filter((id) => SongRepository.getSongById(id)) }),
  enqueue: (id) => set((state) => ({ queue: enqueueSongId(state.queue, id) })),
  removeFromQueue: (id) => set((state) => ({ queue: removeQueueSong(state.queue, id) })),
  playQueue: (ids, startId) => {
    const queue = [...new Set(ids.map(String))].filter((id) => SongRepository.getSongById(id));
    set({ queue });
    get().play(startId || queue[0]);
  },
  next: () => {
    const { queue, currentId, play } = get();
    if (!queue.length) return;
    const nextId = getNextQueueSongId(queue, currentId);
    if (nextId !== null) play(nextId);
  },
  previous: () => {
    const { queue, currentId, position, play } = get();
    if (!queue.length) return;
    if (position > 3) { seekPreview(0); set({ position: 0 }); return; }
    const previousId = getPreviousQueueSongId(queue, currentId);
    if (previousId !== null) play(previousId);
  },
  seek: (seconds) => {
    const position = clamp(Math.round(seconds), 0, get().audioDuration || durationOf(get().currentId));
    seekPreview(position);
    set({ position });
  },
  skipBy: (delta) => {
    const { currentId, position, next } = get();
    const duration = get().audioDuration || durationOf(currentId);
    const target = position + delta;
    if (target >= duration) { next(); return; }
    get().seek(clamp(target, 0, duration));
  },
  setVolume: (value) => {
    const volume = clamp(value, 0, 1);
    setPreviewVolume(volume);
    set((state) => ({ volume, lastVolume: volume > 0 ? volume : state.lastVolume }));
  },
  toggleMute: () => {
    const state = get();
    if (state.volume > 0) { setPreviewVolume(0); set({ volume: 0, lastVolume: state.volume }); }
    else {
      const volume = state.lastVolume > 0 ? state.lastVolume : 0.5;
      setPreviewVolume(volume);
      set({ volume });
    }
  },
  toggleFavorite: (id) => {
    const currentlyFavorite = get().favorites.includes(String(id));
    const favorite = !currentlyFavorite;
    set((state) => ({ favorites: favorite ? [String(id), ...state.favorites] : state.favorites.filter((item) => item !== String(id)) }));
    setFavorite(String(id), favorite).catch(() => {});
    syncFavorite(String(id), favorite).catch(() => {});
  },
  tick: () => {},
  playbackError: null,
}));

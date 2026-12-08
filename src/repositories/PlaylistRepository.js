import { createPlaylist } from '@/models/Playlist';
import {
  getPlaylists,
  savePlaylist,
  adoptLegacyPlaylists,
} from '@/services/database';
import { SongRepository } from '@/repositories/SongRepository';
import { addSongIds, removeSongId } from '@/utils/playlistHelpers';

let playlists = [];

function decoratePlaylist(playlist) {
  return {
    ...playlist,
    songCount: Array.isArray(playlist.songIds) ? playlist.songIds.length : 0,
    cover: playlist.coverUri || `https://picsum.photos/seed/${encodeURIComponent(
      playlist.name
    )}/300`,
  };
}

function validateSongIds(songIds) {
  if (!Array.isArray(songIds) || songIds.length === 0) {
    throw new Error('Select at least one song.');
  }

  const availableIds = new Set(
    SongRepository.getAllSongs().map((song) => String(song.id))
  );

  for (const id of songIds) {
    if (!availableIds.has(String(id))) {
      throw new Error('One or more selected songs are unavailable.');
    }
  }
}

export const PlaylistRepository = {
  getAll() {
    return [...playlists];
  },

  async load(userId) {
    if (!userId) {
      playlists = [];
      return [];
    }

    await adoptLegacyPlaylists(userId);

    const saved = await getPlaylists(userId);
    const availableIds = new Set(
      SongRepository.getAllSongs().map((song) => String(song.id))
    );

    const cleaned = [];
    for (const item of saved) {
      const songIds = (Array.isArray(item.songIds) ? item.songIds : [])
        .map(String)
        .filter((id) => availableIds.has(id));
      if (songIds.length !== (item.songIds || []).length) {
        const updated = await savePlaylist({ ...item, songIds }, userId);
        cleaned.push({ ...item, songIds, updatedAt: updated.updatedAt });
      } else {
        cleaned.push({ ...item, songIds });
      }
    }

    playlists = cleaned.map(decoratePlaylist);

    return [...playlists];
  },

  async add(name, userId, coverUri = null) {
    if (!userId) {
      throw new Error('Please sign in to create a playlist.');
    }

    const playlist = {
      ...createPlaylist(name),
      songIds: [],
      songCount: 0,
      userId,
      coverUri,
      cover: coverUri || `https://picsum.photos/seed/${encodeURIComponent(name)}/300`,
    };

    await savePlaylist(playlist, userId);

    playlists = [playlist, ...playlists];

    return playlist;
  },

  async getById(playlistId, userId) {
    const items = await getPlaylists(userId);

    const playlist = items.find(
      (item) => String(item.id) === String(playlistId)
    );

    if (!playlist) {
      throw new Error('Playlist not found.');
    }

    return decoratePlaylist(playlist);
  },

  async addSongs(playlistId, songIds, userId) {
    validateSongIds(songIds);

    const playlist = await this.getById(playlistId, userId);

    const availableIds = SongRepository.getAllSongs().map(
      (song) => String(song.id)
    );

    const updatedPlaylist = {
      ...playlist,
      songIds: addSongIds(playlist.songIds, songIds, availableIds),
    };

    await savePlaylist(updatedPlaylist, userId);

    playlists = playlists.map((item) =>
      String(item.id) === String(playlistId)
        ? decoratePlaylist(updatedPlaylist)
        : item
    );

    return decoratePlaylist(updatedPlaylist);
  },

  async removeSong(playlistId, songId, userId) {
    const playlist = await this.getById(playlistId, userId);

    const updatedPlaylist = {
      ...playlist,
      songIds: removeSongId(playlist.songIds, songId),
    };

    await savePlaylist(updatedPlaylist, userId);

    playlists = playlists.map((item) =>
      String(item.id) === String(playlistId)
        ? decoratePlaylist(updatedPlaylist)
        : item
    );

    return decoratePlaylist(updatedPlaylist);
  },
};

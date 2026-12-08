import { supabase } from '@/services/supabase';
import { SongRepository } from '@/repositories/SongRepository';
import { getFavoriteIds, setFavorite, initializeDatabase, getPlaylists, savePlaylist, getPendingPlaylistSync, removePendingSync } from '@/services/database';
async function currentUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!data.user) throw new Error('Sign in to synchronize your library.');
  return data.user;
}
export async function syncFavorite(songId, favorite) {
  const user = await currentUser();
  if (favorite) {
    const { error } = await supabase.from('music_favorites').upsert({ user_id: user.id, song_id: String(songId) }, { onConflict: 'user_id,song_id' });
    if (error) throw error;
  } else {
    const { error } = await supabase.from('music_favorites').delete().eq('user_id', user.id).eq('song_id', String(songId));
    if (error) throw error;
  }
}
export async function syncFavorites() {
  const user = await currentUser();
  const allLocalIds = await getFavoriteIds();
  const validIds = new Set(SongRepository.getAllSongs().map((song) => String(song.id)));

  for (const id of allLocalIds.filter((value) => !validIds.has(String(value)))) {
    await setFavorite(id, false);
  }

  const localIds = allLocalIds.map(String).filter((id) => validIds.has(id));
  const { data: cloudRows, error } = await supabase
    .from('music_favorites')
    .select('song_id')
    .eq('user_id', user.id);
  if (error) throw error;

  const cloudIds = (cloudRows || []).map((row) => String(row.song_id));
  for (const id of cloudIds.filter((value) => !validIds.has(value))) {
    const { error: deleteError } = await supabase
      .from('music_favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('song_id', id);
    if (deleteError) throw deleteError;
  }

  const cleanCloudIds = cloudIds.filter((id) => validIds.has(id));
  const upload = localIds.filter((id) => !cleanCloudIds.includes(id));
  const download = cleanCloudIds.filter((id) => !localIds.includes(id));

  if (upload.length) {
    const { error: uploadError } = await supabase
      .from('music_favorites')
      .upsert(upload.map((song_id) => ({ user_id: user.id, song_id })), {
        onConflict: 'user_id,song_id',
      });
    if (uploadError) throw uploadError;
  }

  for (const id of download) await setFavorite(id, true);
  await initializeDatabase();
  return { uploaded: upload.length, downloaded: download.length };
}
export async function syncPlaylists() {
  const user = await currentUser();
  const local = await getPlaylists(user.id);
  const { data: cloud, error } = await supabase
    .from('music_playlists')
    .select('id, name, song_ids, updated_at')
    .eq('user_id', user.id);

  if (error) throw error;

  const cloudById = new Map(
    (cloud || []).map((playlist) => [String(playlist.id), playlist])
  );

  for (const playlist of local) {
    const remote = cloudById.get(String(playlist.id));

    if (!remote || new Date(playlist.updatedAt) >= new Date(remote.updated_at)) {
      const { error: upsertError } = await supabase
        .from('music_playlists')
        .upsert({
          user_id: user.id,
          id: String(playlist.id),
          name: playlist.name,
          song_ids: playlist.songIds,
          updated_at: playlist.updatedAt,
        }, { onConflict: 'user_id,id' });

      if (upsertError) throw upsertError;
      cloudById.set(String(playlist.id), {
        id: String(playlist.id),
        name: playlist.name,
        song_ids: playlist.songIds,
        updated_at: playlist.updatedAt,
      });
    } else {
      await savePlaylist({
        id: remote.id,
        name: remote.name,
        songIds: remote.song_ids || [],
      }, user.id, { queueSync: false });
    }
  }

  for (const remote of cloud || []) {
    if (!local.some((playlist) => String(playlist.id) === String(remote.id))) {
      await savePlaylist({
        id: remote.id,
        name: remote.name,
        songIds: remote.song_ids || [],
      }, user.id, { queueSync: false });
    }
  }

  const pending = await getPendingPlaylistSync(user.id);
  let pendingUploaded = 0;

  for (const item of pending) {
    const payload = JSON.parse(item.payload);
    const remote = cloudById.get(String(payload.id));

    if (!remote || new Date(payload.updated_at) >= new Date(remote.updated_at)) {
      const { error: uploadError } = await supabase
        .from('music_playlists')
        .upsert({
          user_id: user.id,
          id: String(payload.id),
          name: payload.name,
          song_ids: payload.song_ids,
          updated_at: payload.updated_at,
        }, { onConflict: 'user_id,id' });

      if (uploadError) throw uploadError;
      pendingUploaded += 1;
    }

    await removePendingSync(item.id);
  }

  return { synchronized: local.length, pendingUploaded };
}

export async function syncSettings() {
  const user = await currentUser();
  const { data: rows, error } = await supabase.from('music_settings').select('setting_key,setting_value').eq('user_id', user.id);
  if (error) throw error;
  const localValues = await Promise.all(['autoplay','wifiOnly','newReleases','quality'].map(async (key) => [key, await (await import('@/services/database')).readSetting(key, null)]));
  const local = Object.fromEntries(localValues);
  const cloud = Object.fromEntries((rows || []).map((row) => [row.setting_key, row.setting_value]));
  for (const key of Object.keys(local)) {
    const value = local[key] === null || local[key] === undefined ? cloud[key] : local[key];
    if (value !== undefined && value !== null) {
      const { error: saveError } = await supabase.from('music_settings').upsert({ user_id: user.id, setting_key: key, setting_value: value, updated_at: new Date().toISOString() }, { onConflict: 'user_id,setting_key' });
      if (saveError) throw saveError;
      await (await import('@/services/database')).saveSetting(key, value);
    }
  }
}

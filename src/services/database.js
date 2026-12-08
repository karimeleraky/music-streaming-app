import * as SQLite from 'expo-sqlite';

const databasePromise = SQLite.openDatabaseAsync('music-app.db');

export async function initializeDatabase() {
  const db = await databasePromise;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS favorites (
      song_id TEXT PRIMARY KEY NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS playlists (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      song_ids TEXT NOT NULL DEFAULT '[]',
      cover_uri TEXT,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      setting_key TEXT PRIMARY KEY NOT NULL,
      setting_value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sync_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      table_name TEXT NOT NULL,
      record_id TEXT NOT NULL,
      operation TEXT NOT NULL,
      payload TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  const columns = await db.getAllAsync('PRAGMA table_info(playlists)');
  const hasUserId = columns.some((column) => column.name === 'user_id');
  const hasCoverUri = columns.some((column) => column.name === 'cover_uri');

  if (!hasCoverUri) {
    await db.execAsync('ALTER TABLE playlists ADD COLUMN cover_uri TEXT');
  }

  if (!hasUserId) {
    await db.execAsync(
      'ALTER TABLE playlists ADD COLUMN user_id TEXT'
    );
  }

  return db;
}

export async function saveSetting(key, value) {
  const db = await initializeDatabase();

  await db.runAsync(
    `INSERT INTO app_settings
      (setting_key, setting_value, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(setting_key) DO UPDATE SET
       setting_value = excluded.setting_value,
       updated_at = excluded.updated_at`,
    key,
    JSON.stringify(value),
    new Date().toISOString()
  );
}

export async function readSetting(key, fallback = null) {
  const db = await initializeDatabase();

  const row = await db.getFirstAsync(
    'SELECT setting_value FROM app_settings WHERE setting_key = ?',
    key
  );

  if (!row) return fallback;

  try {
    return JSON.parse(row.setting_value);
  } catch {
    return fallback;
  }
}

export async function setFavorite(songId, isFavorite) {
  const db = await initializeDatabase();

  if (isFavorite) {
    await db.runAsync(
      `INSERT INTO favorites (song_id, updated_at)
       VALUES (?, ?)
       ON CONFLICT(song_id) DO UPDATE SET
         updated_at = excluded.updated_at`,
      String(songId),
      new Date().toISOString()
    );
  } else {
    await db.runAsync(
      'DELETE FROM favorites WHERE song_id = ?',
      String(songId)
    );
  }
}

export async function getFavoriteIds() {
  const db = await initializeDatabase();

  const rows = await db.getAllAsync(
    'SELECT song_id FROM favorites ORDER BY updated_at DESC'
  );

  return rows.map((row) => row.song_id);
}

export async function adoptLegacyPlaylists(userId) {
  if (!userId) throw new Error('A signed-in user is required.');

  const db = await initializeDatabase();

  await db.runAsync(
    'UPDATE playlists SET user_id = ? WHERE user_id IS NULL',
    String(userId)
  );
}

export async function savePlaylist(
  playlist,
  userId,
  { queueSync = true } = {}
) {
  if (!userId) {
    throw new Error('A signed-in user is required to save playlists.');
  }

  if (!playlist?.id || !playlist?.name) {
    throw new Error('Invalid playlist data.');
  }

  const db = await initializeDatabase();
  const existing = await db.getFirstAsync(
    'SELECT user_id FROM playlists WHERE id = ?',
    String(playlist.id)
  );

  if (existing?.user_id && existing.user_id !== String(userId)) {
    throw new Error('You do not have permission to modify this playlist.');
  }

  const updatedAt = new Date().toISOString();
  const songIds = JSON.stringify(playlist.songIds ?? []);

  await db.runAsync(
    `INSERT INTO playlists
      (id, user_id, name, song_ids, cover_uri, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       user_id = excluded.user_id,
       name = excluded.name,
       song_ids = excluded.song_ids,
       cover_uri = COALESCE(excluded.cover_uri, playlists.cover_uri),
       updated_at = excluded.updated_at`,
    String(playlist.id),
    String(userId),
    playlist.name,
    songIds,
    playlist.coverUri ?? null,
    updatedAt
  );

  if (queueSync) {
    await db.runAsync(
      `INSERT INTO sync_queue
        (table_name, record_id, operation, payload, created_at)
       VALUES (?, ?, ?, ?, ?)`,
      'music_playlists',
      String(playlist.id),
      'upsert',
      JSON.stringify({
        user_id: String(userId),
        id: String(playlist.id),
        name: playlist.name,
        song_ids: playlist.songIds ?? [],
        updated_at: updatedAt,
      }),
      updatedAt
    );
  }

  return {
    ...playlist,
    userId: String(userId),
    updatedAt,
  };
}

export async function getPlaylists(userId) {
  if (!userId) return [];

  const db = await initializeDatabase();

  const rows = await db.getAllAsync(
    `SELECT id, name, song_ids, cover_uri, updated_at, user_id
     FROM playlists
     WHERE user_id = ?
     ORDER BY updated_at DESC`,
    String(userId)
  );

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    songIds: JSON.parse(row.song_ids || '[]'),
    coverUri: row.cover_uri ?? null,
    updatedAt: row.updated_at,
    userId: row.user_id,
  }));
}

export async function getPendingPlaylistSync(userId) {
  const db = await initializeDatabase();

  const rows = await db.getAllAsync(
    `SELECT id, record_id, operation, payload
     FROM sync_queue
     WHERE table_name = ?
     ORDER BY created_at ASC`,
    'music_playlists'
  );

  return rows.filter((row) => {
    try {
      return JSON.parse(row.payload).user_id === String(userId);
    } catch {
      return false;
    }
  });
}

export async function removePendingSync(queueId) {
  const db = await initializeDatabase();

  await db.runAsync(
    'DELETE FROM sync_queue WHERE id = ?',
    queueId
  );
}

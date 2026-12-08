create table if not exists public.music_favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  song_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, song_id)
);

create table if not exists public.music_playlists (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  song_ids jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.music_settings (
  user_id uuid not null references auth.users(id) on delete cascade,
  setting_key text not null,
  setting_value jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, setting_key)
);

alter table public.music_favorites enable row level security;
alter table public.music_playlists enable row level security;
alter table public.music_settings enable row level security;

create policy "Users manage own music favorites"
on public.music_favorites for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own music playlists"
on public.music_playlists for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own music settings"
on public.music_settings for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update, delete on public.music_favorites to authenticated;
grant select, insert, update, delete on public.music_playlists to authenticated;
grant select, insert, update, delete on public.music_settings to authenticated;

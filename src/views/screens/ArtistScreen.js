import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SongItem from '../components/SongItem';
import { SONGS, ARTISTS } from '../../utils/mockData';
import { theme } from '../../utils/theme';

const TABS = ['Songs', 'Albums', 'About'];

// 12400 -> "12.4K"
function formatFollowers(count) {
  return count >= 1000 ? `${(count / 1000).toFixed(1)}K` : String(count);
}

export default function ArtistScreen({ route, navigation }) {
  const { artistName } = route.params;
  const artist = ARTISTS[artistName] ?? {
    followers: 0,
    image: 'https://picsum.photos/seed/unknown/400',
    bio: 'No information about this artist yet.',
    albums: [],
  };
  const songs = SONGS.filter((song) => song.artist === artistName);

  const [tab, setTab] = useState('Songs');
  const [following, setFollowing] = useState(false);

  const followers = artist.followers + (following ? 1 : 0);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: artist.image }} style={styles.avatar} />
        <Text style={styles.name}>{artistName}</Text>
        <Text style={styles.followers}>{formatFollowers(followers)} followers</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.followButton, following && styles.followButtonOn]}
            onPress={() => setFollowing(!following)}
          >
            <Text style={[styles.followText, following && styles.followTextOn]}>
              {following ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playButton}>
            <Ionicons name="play" size={20} color={theme.onAccent} />
          </TouchableOpacity>
        </View>

        <View style={styles.tabsRow}>
          {TABS.map((name) => (
            <TouchableOpacity key={name} style={styles.tab} onPress={() => setTab(name)}>
              <Text style={[styles.tabText, tab === name && styles.tabTextActive]}>{name}</Text>
              {tab === name && <View style={styles.tabLine} />}
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'Songs' && (
          <View style={styles.section}>
            {songs.length === 0 && <Text style={styles.empty}>No songs yet</Text>}
            {songs.map((song) => (
              <SongItem key={song.id} song={song} />
            ))}
          </View>
        )}

        {tab === 'Albums' && (
          <View style={[styles.section, styles.albumsGrid]}>
            {artist.albums.length === 0 && <Text style={styles.empty}>No albums yet</Text>}
            {artist.albums.map((album) => (
              <View key={album.id} style={styles.albumCard}>
                <Image source={{ uri: album.cover }} style={styles.albumCover} />
                <Text style={styles.albumTitle} numberOfLines={1}>{album.title}</Text>
                <Text style={styles.albumYear}>{album.year}</Text>
              </View>
            ))}
          </View>
        )}

        {tab === 'About' && (
          <View style={styles.section}>
            <Text style={styles.bio}>{artist.bio}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  back: {
    position: 'absolute',
    top: 56,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: theme.surface,
  },
  name: {
    color: theme.text,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 14,
  },
  followers: {
    color: theme.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  followButton: {
    borderWidth: 2,
    borderColor: theme.accent,
    paddingHorizontal: 26,
    paddingVertical: 9,
    borderRadius: 22,
  },
  followButtonOn: {
    backgroundColor: theme.accent,
  },
  followText: {
    color: theme.accent,
    fontSize: 15,
    fontWeight: '600',
  },
  followTextOn: {
    color: theme.onAccent,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  tabsRow: {
    flexDirection: 'row',
    marginTop: 24,
    alignSelf: 'stretch',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  tab: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  tabText: {
    color: theme.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
  tabTextActive: {
    color: theme.text,
  },
  tabLine: {
    height: 3,
    width: 28,
    borderRadius: 2,
    backgroundColor: theme.accent,
    marginTop: 6,
    position: 'absolute',
    bottom: -1,
  },
  section: {
    alignSelf: 'stretch',
    marginTop: 16,
  },
  albumsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  albumCard: {
    width: '48%',
    marginBottom: 16,
  },
  albumCover: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: theme.surface,
  },
  albumTitle: {
    color: theme.text,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
  },
  albumYear: {
    color: theme.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  bio: {
    color: theme.text,
    fontSize: 16,
    lineHeight: 24,
  },
  empty: {
    color: theme.textMuted,
    textAlign: 'center',
    marginTop: 24,
    fontSize: 16,
  },
});
export const SONGS = [
  { id: '1', title: 'Velvet Morning', artist: 'Jaylen Rose', album: 'Soft Light', genre: 'Chill', artwork: 'https://picsum.photos/seed/1/600', duration: 205 },
  { id: '2', title: 'Neon Streets', artist: 'Luna Vale', album: 'Circuit Dreams', genre: 'Electronic', artwork: 'https://picsum.photos/seed/2/600', duration: 188 },
  { id: '3', title: 'Paper Planes', artist: 'The Circuit', album: 'Circuit Dreams', genre: 'Rock', artwork: 'https://picsum.photos/seed/3/600', duration: 240 },
  { id: '4', title: 'Slow Tides', artist: 'Mira Sol', album: 'Harbor', genre: 'Jazz', artwork: 'https://picsum.photos/seed/4/600', duration: 172 },
  { id: '5', title: 'Golden Hour', artist: 'Jaylen Rose', album: 'Soft Light', genre: 'Pop', artwork: 'https://picsum.photos/seed/5/600', duration: 219 },
  { id: '6', title: 'Desert Wind', artist: 'Nour Adel', album: 'Sahara', genre: 'Oriental', artwork: 'https://picsum.photos/seed/6/600', duration: 231 },
  { id: '7', title: 'Midnight Drive', artist: 'Luna Vale', album: 'Circuit Dreams', genre: 'Electronic', artwork: 'https://picsum.photos/seed/7/600', duration: 214 },
  { id: '8', title: 'Harbor Lights', artist: 'Mira Sol', album: 'Harbor', genre: 'Jazz', artwork: 'https://picsum.photos/seed/8/600', duration: 196 },
  { id: '9', title: 'Sand and Silk', artist: 'Nour Adel', album: 'Sahara', genre: 'Oriental', artwork: 'https://picsum.photos/seed/9/600', duration: 247 },
  { id: '10', title: 'Static Hearts', artist: 'The Circuit', album: 'Circuit Dreams', genre: 'Rock', artwork: 'https://picsum.photos/seed/10/600', duration: 203 },
];

export const ARTISTS = {
  'Jaylen Rose': {
    followers: 12400,
    image: 'https://picsum.photos/seed/jaylen/400',
    bio: 'Soft vocals and warm production. Jaylen Rose writes late-night songs about city mornings.',
    albums: [
      { id: 'a1', title: 'Soft Light', year: 2024, cover: 'https://picsum.photos/seed/softlight/300' },
      { id: 'a2', title: 'Evenings', year: 2022, cover: 'https://picsum.photos/seed/evenings/300' },
    ],
  },
  'Luna Vale': {
    followers: 8300,
    image: 'https://picsum.photos/seed/luna/400',
    bio: 'Electronic producer mixing neon synths with dreamy vocals.',
    albums: [
      { id: 'a3', title: 'Circuit Dreams', year: 2025, cover: 'https://picsum.photos/seed/circuitdreams/300' },
    ],
  },
  'Mira Sol': {
    followers: 5100,
    image: 'https://picsum.photos/seed/mira/400',
    bio: 'Jazz singer inspired by the sea and slow evenings.',
    albums: [
      { id: 'a4', title: 'Harbor', year: 2023, cover: 'https://picsum.photos/seed/harbor/300' },
    ],
  },
  'Nour Adel': {
    followers: 21700,
    image: 'https://picsum.photos/seed/nour/400',
    bio: 'Oriental fusion artist blending traditional instruments with modern beats.',
    albums: [
      { id: 'a5', title: 'Sahara', year: 2024, cover: 'https://picsum.photos/seed/sahara/300' },
    ],
  },
  'The Circuit': {
    followers: 15900,
    image: 'https://picsum.photos/seed/circuit/400',
    bio: 'A four-piece rock band known for loud guitars and sing-along choruses.',
    albums: [
      { id: 'a6', title: 'Circuit Dreams', year: 2025, cover: 'https://picsum.photos/seed/circuitdreams/300' },
    ],
  },
};

export const GENRES = [
  { name: 'Pop', color: '#E5446D' },
  { name: 'Rock', color: '#F08A24' },
  { name: 'Hip-Hop', color: '#D4A017' },
  { name: 'Electronic', color: '#2BAE66' },
  { name: 'Jazz', color: '#1B9AAA' },
  { name: 'Classical', color: '#3D6FE0' },
  { name: 'Oriental', color: '#6C4DFF' },
  { name: 'Chill', color: '#B5479E' },
];
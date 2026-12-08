import { View } from 'react-native';
import { BottomTabBar, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ArtistScreen from '@/views/screens/ArtistScreen';
import FavoritesScreen from '@/views/screens/FavoritesScreen';
import HomeScreen from '@/views/screens/HomeScreen';
import LibraryScreen from '@/views/screens/LibraryScreen';
import PlaylistDetailsScreen from '@/views/screens/PlaylistDetailsScreen';
import PlaylistPickerScreen from '@/views/screens/PlaylistPickerScreen';
import QueueScreen from '@/views/screens/QueueScreen';
import PlayerScreen from '@/views/screens/PlayerScreen';
import SearchScreen from '@/views/screens/SearchScreen';
import SettingsScreen from '@/views/screens/SettingsScreen';
import SignInScreen from '@/views/screens/SignInScreen';
import SignUpScreen from '@/views/screens/SignUpScreen';
import MiniPlayer from '@/views/components/MiniPlayer';
import { useAuthStore } from '@/store/authStore';
import { theme } from '@/utils/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const ICONS = {
  Home: 'home',
  Search: 'search',
  Library: 'library',
  Favorites: 'heart',
};

const tabBarStyle = {
  backgroundColor: theme.tabBar,
  marginHorizontal: 16,
  marginBottom: 12,
  height: 64,
  borderRadius: 32,
  borderTopWidth: 0,
  paddingTop: 6,
  paddingBottom: 6,
};

const tabBarLabelStyle = {
  fontSize: 11,
  fontWeight: '600',
};

function renderTabBar(props) {
  return (
    <View style={{ backgroundColor: theme.background }}>
      <MiniPlayer />
      <BottomTabBar {...props} />
    </View>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={renderTabBar}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.tabActive,
        tabBarInactiveTintColor: theme.tabInactive,
        tabBarStyle,
        tabBarLabelStyle,
        tabBarIcon: ({ focused, color }) => (
          <Ionicons
            name={focused ? ICONS[route.name] : `${ICONS[route.name]}-outline`}
            size={22}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const user = useAuthStore((state) => state.user);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen
            name="PlaylistDetails"
            component={PlaylistDetailsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="PlaylistPicker" component={PlaylistPickerScreen} />
          <Stack.Screen name="Queue" component={QueueScreen} />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{ presentation: 'fullScreenModal' }}
          />
          <Stack.Screen name="Artist" component={ArtistScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

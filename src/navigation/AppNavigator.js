import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import SearchScreen from '../views/screens/SearchScreen';
import LibraryScreen from '../views/screens/LibraryScreen';
import ArtistScreen from '../views/screens/ArtistScreen';
import PlaceholderScreen from '../views/screens/PlaceholderScreen';
import { theme } from '../utils/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// TEMPORARY: these two belong to the teammate and will be replaced by his real screens
const HomeScreen = () => <PlaceholderScreen title="Home" />;
const FavoritesScreen = () => <PlaceholderScreen title="Favorites" />;

const ICONS = {
  Home: 'home',
  Search: 'search',
  Library: 'library',
  Favorites: 'heart',
};

function Tabs() {
  return (
    <Tab.Navigator
      initialRouteName="Search"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.tabActive,
        tabBarInactiveTintColor: theme.tabInactive,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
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

// The Artist page opens on top of the tabs
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="Artist" component={ArtistScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.tabBar,
    marginHorizontal: 16,
    marginBottom: 12,
    height: 64,
    borderRadius: 32,
    borderTopWidth: 0,
    paddingTop: 6,
    paddingBottom: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
});
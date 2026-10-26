import { View, StyleSheet } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { theme } from './src/utils/theme';

// Make the navigation background match our cream color
const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: theme.background },
};

export default function App() {
  return (
    <View style={styles.page}>
      <View style={styles.phone}>
        <NavigationContainer theme={navTheme}>
          <AppNavigator />
        </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: theme.border,
    alignItems: 'center',
  },
  phone: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
  },
});
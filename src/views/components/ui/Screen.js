import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Screen({ children, className = '' }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={`flex-1 bg-background ${className}`}
      style={{ paddingTop: insets.top + 8 }}
    >
      {children}
    </View>
  );
}

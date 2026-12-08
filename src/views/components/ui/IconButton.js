import { Pressable } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

const TONES = {
  surface: { container: 'bg-surface', color: theme.text },
  accent: { container: 'bg-accent', color: theme.onAccent },
  plain: { container: '', color: theme.text },
};

export default function IconButton({
  name,
  label,
  onPress,
  tone = 'surface',
  size = 22,
  box = 'h-11 w-11',
  color,
  family = 'ionicons',
  disabled = false,
  className = '',
}) {
  const style = TONES[tone];
  const Icon = family === 'material' ? MaterialCommunityIcons : Ionicons;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`items-center justify-center rounded-full active:opacity-70 disabled:opacity-40 ${box} ${style.container} ${className}`}
    >
      <Icon name={name} size={size} color={color ?? style.color} />
    </Pressable>
  );
}

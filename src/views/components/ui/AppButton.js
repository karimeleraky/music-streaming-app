import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

const VARIANTS = {
  primary: {
    container: 'bg-accent',
    label: 'text-on-accent',
    icon: theme.onAccent,
  },
  secondary: {
    container: 'bg-surface',
    label: 'text-ink',
    icon: theme.text,
  },
  danger: {
    container: 'border border-danger',
    label: 'text-danger',
    icon: theme.danger,
  },
};

const SIZES = {
  lg: 'h-14 rounded-2xl px-6',
  sm: 'h-11 rounded-full px-6',
};

export default function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  icon,
  disabled = false,
  className = '',
}) {
  const style = VARIANTS[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`flex-row items-center justify-center active:opacity-70 disabled:opacity-40 ${SIZES[size]} ${style.container} ${className}`}
    >
      {icon ? (
        <Ionicons name={icon} size={20} color={style.icon} style={{ marginRight: 8 }} />
      ) : null}
      <Text className={`text-base font-semibold ${style.label}`}>{label}</Text>
    </Pressable>
  );
}

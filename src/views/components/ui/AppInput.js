import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/utils/theme';

export default function AppInput({
  label,
  value,
  onChangeText,
  error = '',
  secure = false,
  className = '',
  ...rest
}) {
  const [hidden, setHidden] = useState(secure);

  return (
    <View className={className}>
      {label ? (
        <Text className="mb-2 text-sm font-medium text-ink-secondary">{label}</Text>
      ) : null}
      <View
        className={`h-14 flex-row items-center rounded-2xl border bg-surface px-4 ${
          error ? 'border-danger' : 'border-surface'
        }`}
      >
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          placeholderTextColor={theme.textMuted}
          className="h-full flex-1 text-base text-ink"
          {...rest}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            onPress={() => setHidden(!hidden)}
            hitSlop={10}
          >
            <Ionicons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={theme.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text className="mt-2 text-sm text-danger">{error}</Text> : null}
    </View>
  );
}

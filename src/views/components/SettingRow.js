import { Switch, Text, View } from 'react-native';
import { theme } from '@/utils/theme';

export function SettingGroup({ title, children }) {
  return (
    <View className="mt-6">
      <Text className="mb-2 px-1 text-sm font-semibold text-ink-secondary">{title}</Text>
      <View className="rounded-3xl bg-surface px-4">{children}</View>
    </View>
  );
}

export function SettingRow({ title, subtitle, last = false, stacked = false, children }) {
  return (
    <View className={`py-4 ${last ? '' : 'border-b border-line'}`}>
      <View className="flex-row items-center">
        <View className="mr-3 flex-1">
          <Text className="text-base font-medium text-ink">{title}</Text>
          {subtitle ? (
            <Text className="mt-0.5 text-sm text-ink-secondary">{subtitle}</Text>
          ) : null}
        </View>
        {stacked ? null : children}
      </View>
      {stacked ? <View className="mt-3 flex-row">{children}</View> : null}
    </View>
  );
}

export function SettingSwitch({ title, subtitle, value, onChange, last }) {
  return (
    <SettingRow title={title} subtitle={subtitle} last={last}>
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={onChange}
        trackColor={{ false: theme.border, true: theme.accent }}
        thumbColor="#FFFFFF"
      />
    </SettingRow>
  );
}

import { ScrollView, Text, View } from 'react-native';
import AppButton from '@/views/components/ui/AppButton';
import Avatar from '@/views/components/ui/Avatar';
import Chip from '@/views/components/ui/Chip';
import IconButton from '@/views/components/ui/IconButton';
import Screen from '@/views/components/ui/Screen';
import { SettingGroup, SettingRow, SettingSwitch } from '@/views/components/SettingRow';
import useSettingsViewModel from '@/viewmodels/useSettingsViewModel';

const CONTENT = { paddingHorizontal: 16, paddingBottom: 32 };

export default function SettingsScreen({ navigation }) {
  const settings = useSettingsViewModel();

  return (
    <Screen>
      <ScrollView contentContainerStyle={CONTENT} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center pt-2">
          <IconButton name="arrow-back" label="Go back" onPress={() => navigation.goBack()} />
          <Text className="ml-4 text-2xl font-bold text-ink">Settings</Text>
        </View>

        <View className="mt-6 flex-row items-center rounded-3xl bg-surface p-4">
          <Avatar name={settings.name} />
          <View className="ml-4 flex-1">
            <Text numberOfLines={1} className="text-lg font-bold text-ink">
              {settings.name}
            </Text>
            <Text numberOfLines={1} className="mt-0.5 text-sm text-ink-secondary">
              {settings.email}
            </Text>
          </View>
        </View>

        <SettingGroup title="Playback">
          <SettingSwitch
            title="Autoplay"
            subtitle="Start the next track when a song ends"
            value={settings.autoplay}
            onChange={settings.setAutoplay}
          />
          <SettingRow title="Streaming quality" stacked last>
            {settings.qualities.map((option) => (
              <Chip
                key={option}
                label={option}
                selected={settings.quality === option}
                onPress={() => settings.setQuality(option)}
              />
            ))}
          </SettingRow>
        </SettingGroup>

        <SettingGroup title="Downloads and alerts">
          <SettingSwitch
            title="Wi-Fi only"
            subtitle="Download music only on Wi-Fi"
            value={settings.wifiOnly}
            onChange={settings.setWifiOnly}
          />
          <SettingSwitch
            title="New releases"
            subtitle="Hear about new music from artists you follow"
            value={settings.newReleases}
            onChange={settings.setNewReleases}
            last
          />
        </SettingGroup>

        <SettingGroup title="About">
          <SettingRow title="Version">
            <Text className="text-base text-ink-secondary">{settings.version}</Text>
          </SettingRow>
          <SettingRow title="Device" subtitle={`${settings.device.brand} ${settings.device.modelName}`}>
            <Text className="text-base text-ink-secondary">{settings.device.osName} {settings.device.osVersion}</Text>
          </SettingRow>
        </SettingGroup>

        <AppButton className="mt-6" label="Sync with cloud" icon="cloud-upload-outline" onPress={settings.syncNow} />
        <AppButton
          className="mt-4"
          variant="danger"
          label="Sign out"
          icon="log-out-outline"
          onPress={settings.signOut}
        />
      </ScrollView>
    </Screen>
  );
}

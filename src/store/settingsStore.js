import { create } from 'zustand';
import { readSetting, saveSetting } from '@/services/database';
const persist = (key, value) => saveSetting(key, value).catch(() => {});
export const useSettingsStore = create((set) => ({
  autoplay: true, wifiOnly: false, newReleases: true, quality: 'High',
  hydrate: async () => {
    const values = await Promise.all([readSetting('autoplay', true), readSetting('wifiOnly', false), readSetting('newReleases', true), readSetting('quality', 'High')]);
    set({ autoplay: values[0], wifiOnly: values[1], newReleases: values[2], quality: values[3] });
  },
  setAutoplay: (value) => { set({ autoplay: value }); persist('autoplay', value); },
  setWifiOnly: (value) => { set({ wifiOnly: value }); persist('wifiOnly', value); },
  setNewReleases: (value) => { set({ newReleases: value }); persist('newReleases', value); },
  setQuality: (value) => { set({ quality: value }); persist('quality', value); },
}));

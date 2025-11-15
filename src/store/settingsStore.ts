import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserSettings } from '@/types';

interface SettingsStore {
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: UserSettings = {
  theme: 'light',
  accentColor: 'pink',
  fontSize: 'medium',
  fontFamily: 'system',
  editorMode: 'split',
  autoSaveInterval: 30,
  showGreetings: true,
  showEncouragement: true,
  enableFormatAssistant: true,
  autoOptimizeOnSave: false,
  specialDates: [],
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
      resetSettings: () => set({ settings: defaultSettings }),
    }),
    {
      name: 'settings-storage',
    }
  )
);


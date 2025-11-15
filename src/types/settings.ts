export interface UserSettings {
  theme: 'light' | 'dark' | 'auto';
  accentColor: 'pink' | 'blue' | 'purple' | 'green';
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: 'system' | 'serif' | 'sans-serif';
  editorMode: 'split' | 'edit' | 'preview';
  autoSaveInterval: number;
  showGreetings: boolean;
  showEncouragement: boolean;
  enableFormatAssistant: boolean;
  autoOptimizeOnSave: boolean;
  specialDates: SpecialDate[];
}

export interface SpecialDate {
  date: string;
  name: string;
  message: string;
}


import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  primaryColor: string;
  backgroundColor: string;
  sidebarColor: string;
  cardColor: string;
  textColor: string;
  language: string;
  setPrimaryColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setSidebarColor: (color: string) => void;
  setCardColor: (color: string) => void;
  setTextColor: (color: string) => void;
  setLanguage: (lang: string) => void;
  applyTheme: (theme: Partial<SettingsState>) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      primaryColor: '#ea580c', // orange-600
      backgroundColor: '#f5f5f4', // stone-100
      sidebarColor: '#1c1917', // stone-900
      cardColor: '#ffffff',
      textColor: '#1c1917',
      language: 'en',
      setPrimaryColor: (color) => set({ primaryColor: color }),
      setBackgroundColor: (color) => set({ backgroundColor: color }),
      setSidebarColor: (color) => set({ sidebarColor: color }),
      setCardColor: (color) => set({ cardColor: color }),
      setTextColor: (color) => set({ textColor: color }),
      setLanguage: (lang) => set({ language: lang }),
      applyTheme: (theme) => set((state) => ({ ...state, ...theme })),
    }),
    {
      name: 'settings-storage',
    }
  )
);

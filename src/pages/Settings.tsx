import React from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, CreditCard, User, Palette, Languages, Check } from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';
import { useTranslation } from 'react-i18next';

const Settings = () => {
  const { 
    primaryColor, setPrimaryColor,
    backgroundColor, setBackgroundColor,
    sidebarColor, setSidebarColor,
    cardColor, setCardColor,
    textColor, setTextColor,
    language, setLanguage,
    applyTheme
  } = useSettingsStore();
  
  const { t } = useTranslation();

  const themes = [
    {
      name: 'Safari Classic',
      colors: { primaryColor: '#ea580c', backgroundColor: '#f5f5f4', sidebarColor: '#1c1917', cardColor: '#ffffff', textColor: '#1c1917' }
    },
    {
      name: 'Midnight Luxury',
      colors: { primaryColor: '#d4af37', backgroundColor: '#0f172a', sidebarColor: '#020617', cardColor: '#1e293b', textColor: '#e2e8f0' }
    },
    {
      name: 'Ocean Breeze',
      colors: { primaryColor: '#0ea5e9', backgroundColor: '#f0f9ff', sidebarColor: '#0c4a6e', cardColor: '#ffffff', textColor: '#0f172a' }
    },
    {
      name: 'Forest Retreat',
      colors: { primaryColor: '#16a34a', backgroundColor: '#f0fdf4', sidebarColor: '#14532d', cardColor: '#ffffff', textColor: '#1c1917' }
    },
    {
      name: 'Sunset Savanna',
      colors: { primaryColor: '#dc2626', backgroundColor: '#fff7ed', sidebarColor: '#431407', cardColor: '#ffffff', textColor: '#1c1917' }
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: textColor }}>{t('settings')}</h1>
        <p className="text-sm mt-1 opacity-70" style={{ color: textColor }}>Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <div className="col-span-1 space-y-1">
          <button 
            className="w-full text-left px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2"
            style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}
          >
            <Palette className="w-4 h-4" /> {t('appearance')}
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors opacity-70 hover:opacity-100" style={{ color: textColor }}>
            <User className="w-4 h-4" /> Profile
          </button>
          <button className="w-full text-left px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors opacity-70 hover:opacity-100" style={{ color: textColor }}>
            <Languages className="w-4 h-4" /> {t('language')}
          </button>
        </div>

        {/* Content */}
        <div className="col-span-1 md:col-span-3 space-y-6">
          
          {/* Theme Presets */}
          <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: textColor }}>
              <Palette className="w-5 h-5" style={{ color: primaryColor }} /> Theme Presets
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => applyTheme(theme.colors)}
                  className="p-4 rounded-lg border border-stone-200 hover:border-stone-300 transition-all text-left group relative overflow-hidden"
                  style={{ backgroundColor: theme.colors.cardColor }}
                >
                  <div className="flex gap-2 mb-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primaryColor }}></div>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.sidebarColor }}></div>
                    <div className="w-4 h-4 rounded-full border border-stone-200" style={{ backgroundColor: theme.colors.backgroundColor }}></div>
                  </div>
                  <span className="font-medium text-sm" style={{ color: theme.colors.textColor }}>{theme.name}</span>
                  {primaryColor === theme.colors.primaryColor && backgroundColor === theme.colors.backgroundColor && (
                    <div className="absolute top-2 right-2 text-green-500">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: textColor }}>
              Custom Colors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80" style={{ color: textColor }}>{t('primaryColor')}</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-none"
                  />
                  <span className="text-sm font-mono opacity-60" style={{ color: textColor }}>{primaryColor}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80" style={{ color: textColor }}>{t('backgroundColor')}</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-none"
                  />
                  <span className="text-sm font-mono opacity-60" style={{ color: textColor }}>{backgroundColor}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80" style={{ color: textColor }}>{t('sidebarColor')}</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={sidebarColor}
                    onChange={(e) => setSidebarColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-none"
                  />
                  <span className="text-sm font-mono opacity-60" style={{ color: textColor }}>{sidebarColor}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80" style={{ color: textColor }}>Card Color</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={cardColor}
                    onChange={(e) => setCardColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-none"
                  />
                  <span className="text-sm font-mono opacity-60" style={{ color: textColor }}>{cardColor}</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium opacity-80" style={{ color: textColor }}>Text Color</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="color" 
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border-none"
                  />
                  <span className="text-sm font-mono opacity-60" style={{ color: textColor }}>{textColor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Language Settings */}
          <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: textColor }}>
              <Languages className="w-5 h-5" style={{ color: primaryColor }} /> {t('language')}
            </h2>
            <div className="max-w-xs">
              <label className="text-sm font-medium mb-2 block opacity-80" style={{ color: textColor }}>Select System Language</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 outline-none text-sm"
                style={{ 
                  backgroundColor: cardColor, 
                  color: textColor,
                  borderColor: `${textColor}20`,
                  '--tw-ring-color': primaryColor 
                } as React.CSSProperties}
              >
                <option value="en">English</option>
                <option value="sw">Kiswahili</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

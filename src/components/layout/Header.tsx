import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../store/settingsStore';

const Header = () => {
  const { t } = useTranslation();
  const { primaryColor } = useSettingsStore();

  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-40 shadow-sm">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent text-sm transition-shadow duration-300"
            style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          className="relative p-2 text-stone-500 hover:text-orange-600 transition-colors"
          style={{ ':hover': { color: primaryColor } } as React.CSSProperties}
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-stone-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-stone-800">Admin User</p>
            <p className="text-xs text-stone-500">Manager</p>
          </div>
          <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            <User className="w-6 h-6 text-stone-500" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Compass, 
  CalendarCheck, 
  Truck, 
  UserCheck, 
  DollarSign, 
  Settings, 
  LogOut,
  FileText
} from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../../store/settingsStore';

const Sidebar = () => {
  const { t } = useTranslation();
  const { sidebarColor, primaryColor } = useSettingsStore();

  const navItems = [
    { name: t('dashboard'), icon: LayoutDashboard, path: '/' },
    { name: t('quoteBuilder'), icon: FileText, path: '/quote-builder' },
    { name: t('clients'), icon: Users, path: '/clients' },
    { name: t('packages'), icon: Compass, path: '/packages' },
    { name: t('bookings'), icon: CalendarCheck, path: '/bookings' },
    { name: t('vehicles'), icon: Truck, path: '/vehicles' },
    { name: t('guides'), icon: UserCheck, path: '/guides' },
    { name: t('finance'), icon: DollarSign, path: '/finance' },
    { name: t('settings'), icon: Settings, path: '/settings' },
  ];

  return (
    <div 
      className="h-screen w-64 text-white flex flex-col fixed left-0 top-0 shadow-xl z-50 transition-colors duration-300"
      style={{ backgroundColor: sidebarColor }}
    >
      <div className="p-6 border-b border-white/10 flex items-center gap-3">
        <div 
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300"
          style={{ backgroundColor: primaryColor }}
        >
          <Compass className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold tracking-wide" style={{ color: primaryColor }}>
          TOMS<span className="text-white text-sm font-normal ml-1">Tanzania</span>
        </h1>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive
                  ? 'text-white shadow-md'
                  : 'text-stone-400 hover:bg-white/10 hover:text-white'
              )
            }
            style={({ isActive }) => isActive ? { backgroundColor: primaryColor } : {}}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-stone-400 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t('signOut')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import { useSettingsStore } from '../../store/settingsStore';

const AppLayout = () => {
  const { backgroundColor } = useSettingsStore();

  return (
    <div 
      className="flex min-h-screen font-sans text-stone-800 transition-colors duration-300"
      style={{ backgroundColor: backgroundColor }}
    >
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-8 mt-16 min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;

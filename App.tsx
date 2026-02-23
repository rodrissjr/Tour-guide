import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Packages from './pages/Packages';
import Bookings from './pages/Bookings';
import QuoteBuilder from './pages/QuoteBuilder';
import Vehicles from './pages/Vehicles';
import Guides from './pages/Guides';
import Finance from './pages/Finance';
import Settings from './pages/Settings';
import './i18n'; // Initialize i18n
import { useSettingsStore } from './store/settingsStore';

function App() {
  const { primaryColor, backgroundColor, sidebarColor, cardColor, textColor, language } = useSettingsStore();
  
  // Apply theme colors
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', primaryColor);
    document.documentElement.style.setProperty('--bg-color', backgroundColor);
    document.documentElement.style.setProperty('--sidebar-color', sidebarColor);
    document.documentElement.style.setProperty('--card-bg', cardColor);
    document.documentElement.style.setProperty('--card-fg', textColor);
  }, [primaryColor, backgroundColor, sidebarColor, cardColor, textColor]);

  // Apply language
  useEffect(() => {
    import('./i18n').then(({ default: i18n }) => {
      if (i18n.language !== language) {
        i18n.changeLanguage(language);
      }
    });
  }, [language]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="clients" element={<Clients />} />
          <Route path="packages" element={<Packages />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="quote-builder" element={<QuoteBuilder />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="guides" element={<Guides />} />
          <Route path="finance" element={<Finance />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

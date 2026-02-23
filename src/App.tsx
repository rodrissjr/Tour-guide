
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import QuoteBuilder from './pages/QuoteBuilder';
import Clients from './pages/Clients';
import Packages from './pages/Packages';
import Bookings from './pages/Bookings';
import Vehicles from './pages/Vehicles';
import Guides from './pages/Guides';
import Finance from './pages/Finance';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="quote-builder" element={<QuoteBuilder />} />
          <Route path="clients" element={<Clients />} />
          <Route path="packages" element={<Packages />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="guides" element={<Guides />} />
          <Route path="finance" element={<Finance />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

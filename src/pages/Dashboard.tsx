import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  CreditCard, 
  ArrowUpRight,
  MapPin
} from 'lucide-react';
import { mockStats, mockBookings } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../store/settingsStore';

const Dashboard = () => {
  const { t } = useTranslation();
  const { primaryColor, cardColor, textColor } = useSettingsStore();

  const data = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 2000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
    { name: 'Jul', revenue: 3490 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ color: textColor }}>{t('dashboard')} Overview</h1>
        <div className="flex gap-2">
          <select 
            className="border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2"
            style={{ 
              backgroundColor: cardColor, 
              color: textColor,
              borderColor: `${textColor}20`,
              '--tw-ring-color': primaryColor 
            } as React.CSSProperties}
          >
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
          <button 
            className="text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: primaryColor }}
          >
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +12%
            </span>
          </div>
          <h3 className="text-sm font-medium opacity-70" style={{ color: textColor }}>{t('totalBookings')}</h3>
          <p className="text-2xl font-bold" style={{ color: textColor }}>{mockStats.totalBookings}</p>
        </div>

        <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-green-50 rounded-lg">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" /> +8%
            </span>
          </div>
          <h3 className="text-sm font-medium opacity-70" style={{ color: textColor }}>{t('totalRevenue')}</h3>
          <p className="text-2xl font-bold" style={{ color: textColor }}>${mockStats.totalRevenue.toLocaleString()}</p>
        </div>

        <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-50 rounded-lg">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2 py-1 rounded-full">
              Active
            </span>
          </div>
          <h3 className="text-sm font-medium opacity-70" style={{ color: textColor }}>{t('activeTrips')}</h3>
          <p className="text-2xl font-bold" style={{ color: textColor }}>{mockStats.activeTrips}</p>
        </div>

        <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full flex items-center gap-1">
              -2%
            </span>
          </div>
          <h3 className="text-sm font-medium opacity-70" style={{ color: textColor }}>{t('pendingInquiries')}</h3>
          <p className="text-2xl font-bold" style={{ color: textColor }}>{mockStats.pendingInquiries}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <h3 className="text-lg font-bold mb-6" style={{ color: textColor }}>Revenue Overview</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={`${textColor}20`} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12, opacity: 0.7 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 12, opacity: 0.7 }} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{ fill: `${textColor}10` }}
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    backgroundColor: cardColor,
                    color: textColor
                  }}
                />
                <Bar dataKey="revenue" fill={primaryColor} radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="p-6 rounded-xl shadow-sm border border-stone-100 transition-colors duration-300" style={{ backgroundColor: cardColor }}>
          <h3 className="text-lg font-bold mb-6" style={{ color: textColor }}>{t('recentBookings')}</h3>
          <div className="space-y-4">
            {mockBookings.slice(0, 4).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 hover:bg-stone-50/50 rounded-lg transition-colors border border-transparent hover:border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 font-bold text-sm">
                    {booking.clientName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: textColor }}>{booking.clientName}</p>
                    <p className="text-xs opacity-60" style={{ color: textColor }}>{booking.packageName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold" style={{ color: textColor }}>${booking.totalAmount}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                    booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    booking.status === 'Completed' ? 'bg-blue-100 text-blue-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button 
            className="w-full mt-6 py-2 text-sm font-medium border-t border-stone-100 transition-colors hover:opacity-80"
            style={{ color: primaryColor }}
          >
            {t('viewAll')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

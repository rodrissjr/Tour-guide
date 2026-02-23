import React from 'react';
import { User, Flag, Mail, Phone, FileText, Heart, Users, Calendar } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const ClientDetails = () => {
  const { client, setClient } = useQuoteStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <User className="w-5 h-5 text-orange-600" /> Client Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="text" 
              value={client.name}
              onChange={(e) => setClient({ name: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="Client Name"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Nationality</label>
          <div className="relative">
            <Flag className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="text" 
              value={client.nationality}
              onChange={(e) => setClient({ nationality: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="Nationality"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Passport Number (Optional)</label>
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="text" 
              value={client.passport}
              onChange={(e) => setClient({ passport: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="Passport No."
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="email" 
              value={client.email}
              onChange={(e) => setClient({ email: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="client@example.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Phone</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="tel" 
              value={client.phone}
              onChange={(e) => setClient({ phone: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="+1 234 567 890"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Emergency Contact</label>
          <div className="relative">
            <Heart className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="text" 
              value={client.emergencyContact}
              onChange={(e) => setClient({ emergencyContact: e.target.value })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="Name & Phone"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Adults</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              min="1"
              value={client.adults}
              onChange={(e) => setClient({ adults: parseInt(e.target.value) || 0 })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Children</label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              min="0"
              value={client.children}
              onChange={(e) => setClient({ children: parseInt(e.target.value) || 0 })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-stone-100">
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Start Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="date" 
                value={client.startDate}
                onChange={(e) => setClient({ startDate: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">End Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="date" 
                value={client.endDate}
                onChange={(e) => setClient({ endDate: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              />
            </div>
          </div>

          <div className="flex items-center pt-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={client.flexibleDates}
                onChange={(e) => setClient({ flexibleDates: e.target.checked })}
                className="w-4 h-4 text-orange-600 rounded border-stone-300 focus:ring-orange-500"
              />
              <span className="text-sm text-stone-600">Dates are flexible (+/- 3 days)</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;

import React from 'react';
import { Ticket, TreePine, Tent, FileCheck } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const ParkFees = () => {
  const { fees, setFees } = useQuoteStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <Ticket className="w-5 h-5 text-orange-600" /> Park Fees & Permits
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Total Park Entry Fees ($)</label>
          <div className="relative">
            <TreePine className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={fees.parkFees}
              onChange={(e) => setFees({ parkFees: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Conservation Fees ($)</label>
          <div className="relative">
            <TreePine className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={fees.conservationFees}
              onChange={(e) => setFees({ conservationFees: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Camping Fees ($)</label>
          <div className="relative">
            <Tent className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={fees.campingFees}
              onChange={(e) => setFees({ campingFees: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Special Permits ($)</label>
          <div className="relative">
            <FileCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={fees.permitFees}
              onChange={(e) => setFees({ permitFees: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 pt-4 border-t border-stone-100">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              checked={fees.visaRequired}
              onChange={(e) => setFees({ visaRequired: e.target.checked })}
              className="w-4 h-4 text-orange-600 rounded border-stone-300 focus:ring-orange-500"
            />
            <span className="text-sm text-stone-600">Visa Required for Clients</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ParkFees;

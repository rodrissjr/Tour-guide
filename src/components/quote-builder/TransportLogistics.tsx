import React from 'react';
import { Truck, Fuel, UserCheck, Plane, Ship, Car } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const TransportLogistics = () => {
  const { transport, setTransport } = useQuoteStore();

  const getIcon = () => {
    switch (transport.vehicleType) {
      case '4x4 Land Cruiser': return <Car className="w-5 h-5 text-orange-600" />;
      case 'Safari Van': return <Truck className="w-5 h-5 text-orange-600" />;
      case 'Domestic Flight': return <Plane className="w-5 h-5 text-orange-600" />;
      case 'Ferry': return <Ship className="w-5 h-5 text-orange-600" />;
      default: return <Car className="w-5 h-5 text-orange-600" />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <Truck className="w-5 h-5 text-orange-600" /> Transport & Logistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Vehicle Type</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              {getIcon()}
            </div>
            <select 
              value={transport.vehicleType}
              onChange={(e) => setTransport({ vehicleType: e.target.value as any })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm appearance-none bg-white"
            >
              <option>4x4 Land Cruiser</option>
              <option>Safari Van</option>
              <option>Domestic Flight</option>
              <option>Private Transfer</option>
              <option>Ferry</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Vehicle Cost per Day ($)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">$</span>
            <input 
              type="number" 
              value={transport.costPerDay}
              onChange={(e) => setTransport({ costPerDay: Number(e.target.value) })}
              className="w-full pl-8 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Estimated Fuel Cost ($)</label>
          <div className="relative">
            <Fuel className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={transport.fuelCost}
              onChange={(e) => setTransport({ fuelCost: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Driver/Guide Fees per Day ($)</label>
          <div className="relative">
            <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="number" 
              value={transport.driverFees}
              onChange={(e) => setTransport({ driverFees: Number(e.target.value) })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 space-y-1">
          <label className="text-xs font-medium text-stone-500">Transfer Notes</label>
          <textarea 
            value={transport.notes}
            onChange={(e) => setTransport({ notes: e.target.value })}
            className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm min-h-[80px]"
            placeholder="e.g., Pick up from Kilimanjaro Airport at 10:00 AM..."
          />
        </div>
      </div>
    </div>
  );
};

export default TransportLogistics;

import React from 'react';
import { 
  Plus, 
  MapPin, 
  Clock, 
  DollarSign, 
  Calendar,
  MoreHorizontal
} from 'lucide-react';
import { mockPackages } from '../data/mockData';

const Packages = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Safari Packages</h1>
          <p className="text-stone-500 text-sm mt-1">Manage tour itineraries and pricing</p>
        </div>
        <button className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Create New Package
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockPackages.map((pkg) => (
          <div key={pkg.id} className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={pkg.image} 
                alt={pkg.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-stone-800 shadow-sm">
                {pkg.duration}
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-stone-800 line-clamp-1">{pkg.name}</h3>
                <button className="text-stone-400 hover:text-stone-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-stone-500 text-sm mb-4 line-clamp-2">{pkg.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-stone-600">
                  <MapPin className="w-3 h-3 text-orange-500" />
                  <span className="truncate">{pkg.destinations.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-600">
                  <Calendar className="w-3 h-3 text-orange-500" />
                  <span>Best Season: June - October</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div>
                  <p className="text-xs text-stone-400 uppercase font-semibold">Starting From</p>
                  <p className="text-lg font-bold text-orange-600">${pkg.price.toLocaleString()}</p>
                </div>
                <button className="px-3 py-1.5 text-sm font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add New Placeholder Card */}
        <button className="border-2 border-dashed border-stone-200 rounded-xl flex flex-col items-center justify-center p-8 text-stone-400 hover:border-orange-300 hover:text-orange-500 hover:bg-orange-50/50 transition-all group h-full min-h-[380px]">
          <div className="w-12 h-12 rounded-full bg-stone-100 group-hover:bg-orange-100 flex items-center justify-center mb-3 transition-colors">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-medium">Create New Package</span>
        </button>
      </div>
    </div>
  );
};

export default Packages;

import React, { useState } from 'react';
import { Truck, Plus, Search, Filter, MoreVertical, Wrench, CheckCircle, AlertTriangle } from 'lucide-react';
import { mockVehicles } from '../data/mockData';
import { Vehicle } from '../types';

const Vehicles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredVehicles = vehicles.filter(v => 
    v.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-700 border-green-200';
      case 'On Safari': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Maintenance': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Vehicle Management</h1>
          <p className="text-stone-500 text-sm mt-1">Track fleet status and maintenance</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Vehicle
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search by reg number or model..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-600 hover:bg-stone-100">
            <Filter className="w-4 h-4" /> Filter Status
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center text-stone-600">
                <Truck className="w-6 h-6" />
              </div>
              <span className={`text-xs px-2 py-1 rounded-full border font-medium ${getStatusColor(vehicle.status)}`}>
                {vehicle.status}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-stone-800 mb-1">{vehicle.model}</h3>
            <p className="text-sm text-stone-500 font-mono bg-stone-50 px-2 py-1 rounded w-fit mb-4">
              {vehicle.registrationNumber}
            </p>

            <div className="space-y-2 text-sm text-stone-600 mb-6">
              <div className="flex justify-between">
                <span>Capacity</span>
                <span className="font-medium">{vehicle.capacity} Seats</span>
              </div>
              <div className="flex justify-between">
                <span>Next Service</span>
                <span className="font-medium text-orange-600">In 2,000 km</span>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-stone-100">
              <button className="flex-1 py-2 text-sm font-medium text-stone-600 bg-stone-50 hover:bg-stone-100 rounded-lg transition-colors">
                View History
              </button>
              <button className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-50 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Simple Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg text-stone-800">Add New Vehicle</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-600">&times;</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-500">Model</label>
                <input type="text" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Toyota Land Cruiser" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-500">Registration Number</label>
                <input type="text" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="T 123 ABC" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-500">Capacity</label>
                <input type="number" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="7" />
              </div>
            </div>
            <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-stone-600 hover:bg-stone-200 rounded-lg text-sm font-medium">Cancel</button>
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium">Save Vehicle</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vehicles;

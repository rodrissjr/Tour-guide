import React, { useState } from 'react';
import { Bed, Plus, Trash2, Home } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const Accommodation = () => {
  const { destinations, accommodations, addAccommodation, removeAccommodation } = useQuoteStore();
  const [newAcc, setNewAcc] = useState({
    destinationId: '',
    name: '',
    type: 'Lodge',
    roomType: 'Double',
    mealPlan: 'FB',
    costPerNight: 0,
    nights: 1
  });

  const handleAdd = () => {
    if (newAcc.destinationId && newAcc.name && newAcc.costPerNight > 0) {
      addAccommodation(newAcc as any);
      setNewAcc({ ...newAcc, name: '', costPerNight: 0 });
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <Bed className="w-5 h-5 text-orange-600" /> Accommodation Management
      </h2>

      {/* Add New Accommodation Form */}
      <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-6">
        <h3 className="text-sm font-bold text-stone-700 mb-3">Add Accommodation</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Destination</label>
            <select 
              value={newAcc.destinationId}
              onChange={(e) => setNewAcc({ ...newAcc, destinationId: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
            >
              <option value="">Select Destination</option>
              {destinations.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-medium text-stone-500">Hotel/Lodge Name</label>
            <input 
              type="text" 
              value={newAcc.name}
              onChange={(e) => setNewAcc({ ...newAcc, name: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="e.g. Four Seasons Safari Lodge"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Type</label>
            <select 
              value={newAcc.type}
              onChange={(e) => setNewAcc({ ...newAcc, type: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
            >
              <option>Lodge</option>
              <option>Tented Camp</option>
              <option>Budget Hotel</option>
              <option>Luxury Camp</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Room Type</label>
            <select 
              value={newAcc.roomType}
              onChange={(e) => setNewAcc({ ...newAcc, roomType: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
            >
              <option>Single</option>
              <option>Double</option>
              <option>Triple</option>
              <option>Family</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Meal Plan</label>
            <select 
              value={newAcc.mealPlan}
              onChange={(e) => setNewAcc({ ...newAcc, mealPlan: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
            >
              <option>BB</option>
              <option>HB</option>
              <option>FB</option>
              <option>All Inclusive</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Cost/Night ($)</label>
            <input 
              type="number" 
              value={newAcc.costPerNight}
              onChange={(e) => setNewAcc({ ...newAcc, costPerNight: Number(e.target.value) })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
            />
          </div>

          <div className="flex items-end">
            <button 
              onClick={handleAdd}
              className="w-full bg-stone-800 text-white p-2 rounded-lg hover:bg-stone-900 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
        </div>
      </div>

      {/* Accommodation List */}
      <div className="space-y-3">
        {accommodations.length === 0 ? (
          <div className="text-center text-stone-400 text-sm py-4">No accommodations added yet.</div>
        ) : (
          accommodations.map((acc) => {
            const destName = destinations.find(d => d.id === acc.destinationId)?.name || 'Unknown';
            return (
              <div key={acc.id} className="flex items-center justify-between p-4 bg-white border border-stone-200 rounded-xl hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-stone-100 rounded-lg flex items-center justify-center text-stone-500">
                    <Home className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-800 text-sm">{acc.name}</h4>
                    <p className="text-xs text-stone-500">{destName} • {acc.type} • {acc.roomType} • {acc.mealPlan}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-stone-400">Total Cost</p>
                    <p className="font-bold text-stone-800">${(acc.costPerNight * acc.nights).toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => removeAccommodation(acc.id)}
                    className="text-stone-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Accommodation;

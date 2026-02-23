import React from 'react';
import { MapPin, Plus, Trash2, Clock } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';
import { locations } from '../../data/locations';
import Map from '../Map';

const DestinationPlanning = () => {
  const { destinations, addDestination, removeDestination, updateDestination } = useQuoteStore();

  // Map store destinations (which only have name/id) to full location objects with coordinates
  const selectedLocations = destinations
    .map(dest => locations.find(l => l.name === dest.name))
    .filter((l): l is typeof locations[0] => !!l);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-orange-600" /> Destination & Park Planning
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Selection & List */}
        <div>
          <div className="mb-6">
            <label className="text-xs font-medium text-stone-500 mb-2 block">Add Destination</label>
            <div className="flex gap-2 flex-wrap">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => addDestination(loc.name)}
                  disabled={destinations.some(d => d.name === loc.name)}
                  className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                    destinations.some(d => d.name === loc.name)
                      ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
                      : 'bg-white text-stone-600 border-stone-300 hover:border-orange-500 hover:text-orange-600'
                  }`}
                >
                  + {loc.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {destinations.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-stone-200 rounded-xl text-center text-stone-400">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Select destinations to start planning the route</p>
              </div>
            ) : (
              destinations.map((dest, index) => (
                <div key={dest.id} className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl border border-stone-200 group hover:border-orange-200 transition-colors">
                  <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                    {index + 1}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-stone-800">{dest.name}</h3>
                    <p className="text-xs text-stone-500">National Park / Conservation Area</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-stone-400" />
                    <input 
                      type="number" 
                      min="1"
                      value={dest.nights}
                      onChange={(e) => updateDestination(dest.id, { nights: parseInt(e.target.value) || 1 })}
                      className="w-16 p-1 text-center border border-stone-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <span className="text-sm text-stone-500">Nights</span>
                  </div>

                  <button 
                    onClick={() => removeDestination(dest.id)}
                    className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Map Visualization */}
        <div>
          <label className="text-xs font-medium text-stone-500 mb-2 block">Route Visualization</label>
          <Map selectedLocations={selectedLocations} />
          <p className="text-xs text-stone-400 mt-2 text-center">
            {selectedLocations.length > 0 
              ? `Route: ${selectedLocations.map(l => l.name).join(' ➝ ')}` 
              : 'Map will update as you add destinations'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DestinationPlanning;

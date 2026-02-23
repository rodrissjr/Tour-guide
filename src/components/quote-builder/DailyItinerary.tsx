import React from 'react';
import { Calendar, Plus, Trash2, MapPin, Sun, Moon, Coffee } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const DailyItinerary = () => {
  const { itinerary, addDay, updateDay, removeDay } = useQuoteStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-600" /> Day-by-Day Itinerary
        </h2>
        <button 
          onClick={addDay}
          className="bg-stone-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-stone-900 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Day
        </button>
      </div>

      <div className="space-y-6">
        {itinerary.length === 0 ? (
          <div className="text-center text-stone-400 py-8 border-2 border-dashed border-stone-200 rounded-xl">
            Start building your itinerary by adding days.
          </div>
        ) : (
          itinerary.map((day, index) => (
            <div key={day.id} className="border border-stone-200 rounded-xl overflow-hidden bg-stone-50">
              <div className="bg-white p-4 border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="bg-orange-100 text-orange-700 font-bold px-3 py-1 rounded-lg text-sm">Day {index + 1}</span>
                  <input 
                    type="text" 
                    value={day.title}
                    onChange={(e) => updateDay(day.id, { title: e.target.value })}
                    className="font-bold text-stone-800 border-none bg-transparent focus:ring-0 p-0 placeholder-stone-400 w-64"
                    placeholder="Day Title (e.g. Arrival in Arusha)"
                  />
                </div>
                <button 
                  onClick={() => removeDay(day.id)}
                  className="text-stone-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Location
                  </label>
                  <input 
                    type="text" 
                    value={day.location}
                    onChange={(e) => updateDay(day.id, { location: e.target.value })}
                    className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
                    placeholder="e.g. Serengeti National Park"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
                    <Sun className="w-3 h-3" /> Morning Activity
                  </label>
                  <input 
                    type="text" 
                    value={day.morningActivity}
                    onChange={(e) => updateDay(day.id, { morningActivity: e.target.value })}
                    className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
                    placeholder="e.g. Game Drive"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
                    <Sun className="w-3 h-3" /> Afternoon Activity
                  </label>
                  <input 
                    type="text" 
                    value={day.afternoonActivity}
                    onChange={(e) => updateDay(day.id, { afternoonActivity: e.target.value })}
                    className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
                    placeholder="e.g. Picnic Lunch"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
                    <Moon className="w-3 h-3" /> Evening Activity
                  </label>
                  <input 
                    type="text" 
                    value={day.eveningActivity}
                    onChange={(e) => updateDay(day.id, { eveningActivity: e.target.value })}
                    className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white"
                    placeholder="e.g. Sundowner & Dinner"
                  />
                </div>

                <div className="col-span-1 md:col-span-2 space-y-1">
                  <label className="text-xs font-medium text-stone-500">Notes</label>
                  <textarea 
                    value={day.notes}
                    onChange={(e) => updateDay(day.id, { notes: e.target.value })}
                    className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm bg-white min-h-[60px]"
                    placeholder="Additional details..."
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DailyItinerary;

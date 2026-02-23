import React from 'react';
import { HeartPulse, ShieldAlert, Stethoscope } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const HealthSafety = () => {
  const { health, setHealth } = useQuoteStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <HeartPulse className="w-5 h-5 text-orange-600" /> Health & Safety
      </h2>

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <input 
            type="checkbox" 
            checked={health.insurance}
            onChange={(e) => setHealth({ insurance: e.target.checked })}
            className="w-4 h-4 text-orange-600 rounded border-stone-300 focus:ring-orange-500"
          />
          <span className="text-sm font-medium text-stone-700">Include Travel Insurance Information</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
              <Stethoscope className="w-3 h-3" /> Vaccination Notes
            </label>
            <textarea 
              value={health.vaccinationNotes}
              onChange={(e) => setHealth({ vaccinationNotes: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm min-h-[80px]"
              placeholder="e.g. Yellow Fever vaccination required..."
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> Emergency Evacuation Plan
            </label>
            <textarea 
              value={health.evacuationPlan}
              onChange={(e) => setHealth({ evacuationPlan: e.target.value })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm min-h-[80px]"
              placeholder="e.g. Flying Doctors coverage included..."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthSafety;

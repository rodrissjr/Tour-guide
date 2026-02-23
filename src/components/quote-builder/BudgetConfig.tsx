import React from 'react';
import { DollarSign, Tag, CreditCard } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const BudgetConfig = () => {
  const { packageConfig, setPackageConfig } = useQuoteStore();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-orange-600" /> Budget & Package Configuration
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Package Category</label>
          <div className="relative">
            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <select 
              value={packageConfig.category}
              onChange={(e) => setPackageConfig({ category: e.target.value as any })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm appearance-none bg-white"
            >
              <option>Budget</option>
              <option>Mid-Range</option>
              <option>Luxury</option>
              <option>Ultra-Luxury</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Pricing Mode</label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
            <select 
              value={packageConfig.pricingMode}
              onChange={(e) => setPackageConfig({ pricingMode: e.target.value as any })}
              className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm appearance-none bg-white"
            >
              <option>Per Person</option>
              <option>Per Group</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-stone-500">Currency</label>
          <div className="flex gap-2">
            {['USD', 'EUR', 'TZS'].map((curr) => (
              <button
                key={curr}
                onClick={() => setPackageConfig({ currency: curr as any })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  packageConfig.currency === curr 
                    ? 'bg-orange-600 text-white border-orange-600' 
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 grid grid-cols-2 gap-6 pt-4 border-t border-stone-100">
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Min Budget ({packageConfig.currency})</label>
            <input 
              type="number" 
              value={packageConfig.budgetMin}
              onChange={(e) => setPackageConfig({ budgetMin: Number(e.target.value) })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="0"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Max Budget ({packageConfig.currency})</label>
            <input 
              type="number" 
              value={packageConfig.budgetMax}
              onChange={(e) => setPackageConfig({ budgetMax: Number(e.target.value) })}
              className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
              placeholder="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetConfig;

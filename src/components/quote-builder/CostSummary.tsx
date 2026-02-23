import React from 'react';
import { useQuoteStore } from '../../store/quoteStore';

const CostSummary = () => {
  const { 
    client, 
    packageConfig, 
    transport, 
    accommodations, 
    fees, 
    pricing,
    destinations
  } = useQuoteStore();

  // Calculations
  const totalDays = destinations.reduce((acc, d) => acc + d.nights, 0);
  const totalPax = client.adults + client.children;
  
  const accommodationTotal = accommodations.reduce((acc, item) => acc + (item.costPerNight * item.nights), 0);
  const transportTotal = (transport.costPerDay * totalDays) + transport.fuelCost + (transport.driverFees * totalDays);
  const feesTotal = (fees.parkFees + fees.conservationFees + fees.campingFees + fees.permitFees) * totalPax;
  
  const subtotal = accommodationTotal + transportTotal + feesTotal;
  
  const vatAmount = subtotal * (pricing.vatRate / 100);
  const markupAmount = subtotal * (pricing.markup / 100);
  const discountAmount = subtotal * (pricing.discount / 100);
  
  const grandTotal = subtotal + vatAmount + markupAmount - discountAmount;
  const perPerson = totalPax > 0 ? grandTotal / totalPax : 0;

  return (
    <div className="bg-stone-900 text-white p-6 rounded-xl shadow-lg sticky top-24">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        Financial Summary
      </h2>

      <div className="space-y-3 text-sm border-b border-stone-700 pb-4 mb-4">
        <div className="flex justify-between">
          <span className="text-stone-400">Accommodation</span>
          <span>${accommodationTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-400">Transport & Logistics</span>
          <span>${transportTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-400">Park Fees & Permits</span>
          <span>${feesTotal.toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-3 text-sm border-b border-stone-700 pb-4 mb-4">
        <div className="flex justify-between">
          <span className="text-stone-400">Subtotal</span>
          <span className="font-medium">${subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-stone-500">VAT ({pricing.vatRate}%)</span>
          <span className="text-stone-500">+${vatAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-stone-500">Markup ({pricing.markup}%)</span>
          <span className="text-stone-500">+${markupAmount.toLocaleString()}</span>
        </div>
        {pricing.discount > 0 && (
          <div className="flex justify-between text-xs text-green-400">
            <span>Discount ({pricing.discount}%)</span>
            <span>-${discountAmount.toLocaleString()}</span>
          </div>
        )}
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-end mb-1">
          <span className="text-stone-300 font-medium">Grand Total</span>
          <span className="text-3xl font-bold text-orange-500">${grandTotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-stone-400">
          <span>Per Person ({totalPax})</span>
          <span>${perPerson.toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2">
          Generate Quote PDF
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-stone-800 hover:bg-stone-700 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
            Save Draft
          </button>
          <button className="bg-stone-800 hover:bg-stone-700 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
            Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default CostSummary;

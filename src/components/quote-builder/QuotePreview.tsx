import React from 'react';
import { useQuoteStore } from '../../store/quoteStore';
import { MapPin, Calendar, CheckCircle, XCircle } from 'lucide-react';
import Map from '../Map';
import { locations } from '../../data/locations';

const QuotePreview = () => {
  const { 
    company, 
    client, 
    itinerary, 
    packageConfig,
    destinations,
    pricing,
    transport,
    accommodations,
    fees
  } = useQuoteStore();

  // Map store destinations to full location objects for the map
  const selectedLocations = destinations
    .map(dest => locations.find(l => l.name === dest.name))
    .filter((l): l is typeof locations[0] => !!l);

  // Calculations for display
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

  return (
    <div className="bg-white p-12 rounded-xl shadow-lg border border-stone-200 max-w-5xl mx-auto my-8 font-serif">
      {/* 1. Header & Branding */}
      <div className="flex justify-between items-start border-b-2 border-orange-600 pb-8 mb-8">
        <div>
          {company.logo && (
            <img src={company.logo} alt="Company Logo" className="h-20 object-contain mb-4" />
          )}
          <h1 className="text-3xl font-bold text-stone-900">{company.name || 'Your Company Name'}</h1>
          <div className="text-sm text-stone-600 mt-2 space-y-1">
            <p>{company.address}</p>
            <p>{company.email} | {company.phone}</p>
            <p className="text-orange-600">{company.website}</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-5xl font-bold text-stone-200 mb-2">QUOTE</h2>
          <p className="text-stone-500 font-medium text-lg">#{Math.floor(Math.random() * 10000)}</p>
          <p className="text-sm text-stone-400 mt-1">Date: {new Date().toLocaleDateString()}</p>
          <div className="mt-4 bg-orange-50 p-3 rounded-lg inline-block text-left">
            <p className="text-xs font-bold text-orange-800 uppercase">Valid Until</p>
            <p className="text-sm text-orange-900 font-medium">
              {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Client & Trip Summary */}
      <div className="grid grid-cols-2 gap-12 mb-10">
        <div>
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Prepared For</h3>
          <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
            <p className="font-bold text-stone-900 text-xl mb-1">{client.name}</p>
            <p className="text-stone-600">{client.nationality}</p>
            <p className="text-stone-600">{client.email}</p>
            <p className="text-stone-600">{client.phone}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Trip Overview</h3>
          <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
            <div className="flex justify-between mb-2">
              <span className="text-stone-500">Destinations</span>
              <span className="font-medium text-stone-900">{destinations.length} Parks</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-stone-500">Duration</span>
              <span className="font-medium text-stone-900">{totalDays} Days / {totalDays - 1} Nights</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-stone-500">Travelers</span>
              <span className="font-medium text-stone-900">{client.adults} Adults, {client.children} Children</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Style</span>
              <span className="font-medium text-orange-600">{packageConfig.category} Safari</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Route Map */}
      <div className="mb-12">
        <h3 className="text-lg font-bold text-stone-800 mb-4 border-b border-stone-100 pb-2 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-orange-600" /> Safari Route Map
        </h3>
        <div className="h-[400px] rounded-xl overflow-hidden border border-stone-200 shadow-inner">
          <Map selectedLocations={selectedLocations} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {selectedLocations.map((loc, i) => (
            <div key={loc.id} className="flex items-center text-sm text-stone-600">
              <span className="w-5 h-5 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-2">
                {i + 1}
              </span>
              {loc.name}
              {i < selectedLocations.length - 1 && (
                <span className="mx-3 text-stone-300">➝</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4. Detailed Itinerary */}
      <div className="mb-12">
        <h3 className="text-lg font-bold text-stone-800 mb-6 border-b border-stone-100 pb-2 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-600" /> Day-by-Day Itinerary
        </h3>
        <div className="space-y-8">
          {itinerary.map((day) => (
            <div key={day.id} className="flex gap-6 relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-stone-200 -z-10"></div>
              
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 bg-stone-800 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                  {day.dayNumber}
                </div>
              </div>
              
              <div className="flex-1 bg-white border border-stone-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-stone-800 text-xl">{day.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-medium mt-1">
                      <MapPin className="w-4 h-4" /> {day.location}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-stone-600 bg-stone-50 p-4 rounded-lg border border-stone-100 mb-4">
                  <div>
                    <span className="font-bold block text-stone-400 text-xs uppercase mb-1">Morning</span>
                    {day.morningActivity || 'Leisure / Travel'}
                  </div>
                  <div>
                    <span className="font-bold block text-stone-400 text-xs uppercase mb-1">Afternoon</span>
                    {day.afternoonActivity || 'Game Drive'}
                  </div>
                  <div>
                    <span className="font-bold block text-stone-400 text-xs uppercase mb-1">Evening</span>
                    {day.eveningActivity || 'Dinner & Rest'}
                  </div>
                </div>
                
                {day.notes && (
                  <p className="text-sm text-stone-500 italic border-l-2 border-orange-200 pl-3">
                    "{day.notes}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Cost Breakdown & Inclusions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Inclusions */}
          <div className="bg-green-50 p-6 rounded-xl border border-green-100">
            <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" /> Included in Price
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-stone-700">
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> All park fees and conservation charges</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> Accommodation as specified</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> Professional English-speaking guide</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> 4x4 Safari Land Cruiser with pop-up roof</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> All meals during the safari</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> Bottled water during game drives</li>
              <li className="flex items-start gap-2"><span className="text-green-500">✓</span> Flying Doctors emergency evacuation</li>
            </ul>
          </div>

          {/* Exclusions */}
          <div className="bg-red-50 p-6 rounded-xl border border-red-100">
            <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5" /> Not Included
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-stone-700">
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> International flights</li>
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> Visa fees</li>
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> Travel insurance</li>
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> Tips for guide and staff</li>
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> Personal items and souvenirs</li>
              <li className="flex items-start gap-2"><span className="text-red-400">•</span> Alcoholic beverages (unless specified)</li>
            </ul>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="bg-stone-900 text-white p-8 rounded-xl shadow-lg h-fit">
          <h3 className="text-xl font-bold mb-6 border-b border-stone-700 pb-4">Investment Summary</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-stone-400 text-sm">
              <span>Package Category</span>
              <span className="text-white font-medium">{packageConfig.category}</span>
            </div>
            <div className="flex justify-between text-stone-400 text-sm">
              <span>Total Travelers</span>
              <span className="text-white font-medium">{totalPax}</span>
            </div>
            <div className="flex justify-between text-stone-400 text-sm">
              <span>Total Duration</span>
              <span className="text-white font-medium">{totalDays} Days</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-stone-400 text-sm mb-1">Total Trip Cost</p>
            <p className="text-4xl font-bold text-orange-500">${grandTotal.toLocaleString()}</p>
          </div>

          <div className="bg-stone-800 p-4 rounded-lg mb-6">
            <p className="text-stone-400 text-xs uppercase font-bold mb-1">Price Per Person</p>
            <p className="text-xl font-bold text-white">${(totalPax > 0 ? grandTotal / totalPax : 0).toLocaleString()}</p>
          </div>

          <p className="text-xs text-stone-500 text-center">
            *Prices are subject to change based on availability and exchange rates.
          </p>
        </div>
      </div>

      {/* 6. Footer & Signature */}
      <div className="border-t-2 border-stone-100 pt-12 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="text-sm text-stone-500 max-w-md">
            <h4 className="font-bold text-stone-800 mb-2">Terms & Conditions</h4>
            <p>A deposit of 30% is required to confirm this booking. The balance is due 45 days prior to arrival. Cancellation policies apply as per our standard terms.</p>
          </div>
          
          <div className="flex gap-12">
            <div className="text-center">
              <div className="w-48 h-12 border-b border-stone-300 mb-2"></div>
              <p className="text-xs font-bold text-stone-400 uppercase">Authorized Signature</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-12 border-b border-stone-300 mb-2"></div>
              <p className="text-xs font-bold text-stone-400 uppercase">Date</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12 pt-8 border-t border-stone-100">
          <p className="text-stone-400 text-sm font-medium">Thank you for choosing {company.name || 'us'} for your adventure!</p>
          <p className="text-stone-300 text-xs mt-2">Generated by TOMS Tanzania</p>
        </div>
      </div>
    </div>
  );
};

export default QuotePreview;

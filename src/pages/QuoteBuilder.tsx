import React from 'react';
import CompanyBranding from '../components/quote-builder/CompanyBranding';
import ClientDetails from '../components/quote-builder/ClientDetails';
import BudgetConfig from '../components/quote-builder/BudgetConfig';
import DestinationPlanning from '../components/quote-builder/DestinationPlanning';
import TransportLogistics from '../components/quote-builder/TransportLogistics';
import Accommodation from '../components/quote-builder/Accommodation';
import DailyItinerary from '../components/quote-builder/DailyItinerary';
import ParkFees from '../components/quote-builder/ParkFees';
import HealthSafety from '../components/quote-builder/HealthSafety';
import CostSummary from '../components/quote-builder/CostSummary';
import QuotePreview from '../components/quote-builder/QuotePreview';

const QuoteBuilder = () => {
  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-800">Professional Quote Builder</h1>
        <p className="text-stone-500 mt-2">Create detailed safari itineraries and quotes for your clients.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <CompanyBranding />
          <ClientDetails />
          <BudgetConfig />
          <DestinationPlanning />
          <TransportLogistics />
          <Accommodation />
          <DailyItinerary />
          <ParkFees />
          <HealthSafety />
          
          <div className="pt-8 border-t border-stone-200">
            <h2 className="text-2xl font-bold text-stone-800 mb-6">Quote Preview</h2>
            <QuotePreview />
          </div>
        </div>

        {/* Sticky Sidebar */}
        <div className="lg:col-span-1">
          <CostSummary />
        </div>
      </div>
    </div>
  );
};

export default QuoteBuilder;

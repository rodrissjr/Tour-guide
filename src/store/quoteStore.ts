import { create } from 'zustand';

export interface ItineraryDay {
  id: string;
  dayNumber: number;
  title: string;
  location: string;
  morningActivity: string;
  afternoonActivity: string;
  eveningActivity: string;
  cost: number;
  notes: string;
}

export interface Accommodation {
  id: string;
  destinationId: string;
  name: string;
  type: 'Lodge' | 'Tented Camp' | 'Budget Hotel' | 'Luxury Camp';
  roomType: 'Single' | 'Double' | 'Triple' | 'Family';
  mealPlan: 'BB' | 'HB' | 'FB' | 'All Inclusive';
  costPerNight: number;
  nights: number;
}

export interface QuoteState {
  // 1. Company Branding
  company: {
    name: string;
    email: string;
    phone: string;
    address: string;
    website: string;
    logo: string | null;
  };
  setCompany: (company: Partial<QuoteState['company']>) => void;

  // 2. Client Details
  client: {
    name: string;
    nationality: string;
    email: string;
    phone: string;
    passport: string;
    emergencyContact: string;
    adults: number;
    children: number;
    startDate: string;
    endDate: string;
    flexibleDates: boolean;
  };
  setClient: (client: Partial<QuoteState['client']>) => void;

  // 3. Budget & Package
  packageConfig: {
    category: 'Budget' | 'Mid-Range' | 'Luxury' | 'Ultra-Luxury';
    budgetMin: number;
    budgetMax: number;
    currency: 'USD' | 'EUR' | 'TZS';
    pricingMode: 'Per Person' | 'Per Group';
  };
  setPackageConfig: (config: Partial<QuoteState['packageConfig']>) => void;

  // 4. Destinations
  destinations: { id: string; name: string; nights: number }[];
  addDestination: (name: string) => void;
  removeDestination: (id: string) => void;
  updateDestination: (id: string, updates: any) => void;

  // 5. Transport
  transport: {
    vehicleType: '4x4 Land Cruiser' | 'Safari Van' | 'Domestic Flight' | 'Private Transfer';
    costPerDay: number;
    fuelCost: number;
    driverFees: number;
    notes: string;
  };
  setTransport: (transport: Partial<QuoteState['transport']>) => void;

  // 6. Accommodation
  accommodations: Accommodation[];
  addAccommodation: (acc: Omit<Accommodation, 'id'>) => void;
  removeAccommodation: (id: string) => void;

  // 7. Itinerary
  itinerary: ItineraryDay[];
  addDay: () => void;
  updateDay: (id: string, updates: Partial<ItineraryDay>) => void;
  removeDay: (id: string) => void;
  reorderDays: (newOrder: ItineraryDay[]) => void;

  // 8. Fees
  fees: {
    parkFees: number;
    conservationFees: number;
    campingFees: number;
    permitFees: number;
    visaRequired: boolean;
  };
  setFees: (fees: Partial<QuoteState['fees']>) => void;

  // 9. Health
  health: {
    insurance: boolean;
    vaccinationNotes: string;
    evacuationPlan: string;
  };
  setHealth: (health: Partial<QuoteState['health']>) => void;

  // 10. Totals (Calculated)
  pricing: {
    vatRate: number;
    serviceChargeRate: number;
    discount: number;
    markup: number;
  };
  setPricing: (pricing: Partial<QuoteState['pricing']>) => void;
}

export const useQuoteStore = create<QuoteState>((set) => ({
  company: { name: '', email: '', phone: '', address: '', website: '', logo: null },
  setCompany: (c) => set((state) => ({ company: { ...state.company, ...c } })),

  client: { name: '', nationality: '', email: '', phone: '', passport: '', emergencyContact: '', adults: 2, children: 0, startDate: '', endDate: '', flexibleDates: false },
  setClient: (c) => set((state) => ({ client: { ...state.client, ...c } })),

  packageConfig: { category: 'Mid-Range', budgetMin: 0, budgetMax: 0, currency: 'USD', pricingMode: 'Per Person' },
  setPackageConfig: (c) => set((state) => ({ packageConfig: { ...state.packageConfig, ...c } })),

  destinations: [],
  addDestination: (name) => set((state) => ({ destinations: [...state.destinations, { id: Date.now().toString(), name, nights: 1 }] })),
  removeDestination: (id) => set((state) => ({ destinations: state.destinations.filter(d => d.id !== id) })),
  updateDestination: (id, updates) => set((state) => ({ destinations: state.destinations.map(d => d.id === id ? { ...d, ...updates } : d) })),

  transport: { vehicleType: '4x4 Land Cruiser', costPerDay: 250, fuelCost: 0, driverFees: 50, notes: '' },
  setTransport: (t) => set((state) => ({ transport: { ...state.transport, ...t } })),

  accommodations: [],
  addAccommodation: (acc) => set((state) => ({ accommodations: [...state.accommodations, { ...acc, id: Date.now().toString() }] })),
  removeAccommodation: (id) => set((state) => ({ accommodations: state.accommodations.filter(a => a.id !== id) })),

  itinerary: [],
  addDay: () => set((state) => ({ 
    itinerary: [...state.itinerary, { 
      id: Date.now().toString(), 
      dayNumber: state.itinerary.length + 1, 
      title: `Day ${state.itinerary.length + 1}`, 
      location: '', 
      morningActivity: '', 
      afternoonActivity: '', 
      eveningActivity: '', 
      cost: 0, 
      notes: '' 
    }] 
  })),
  updateDay: (id, updates) => set((state) => ({ itinerary: state.itinerary.map(d => d.id === id ? { ...d, ...updates } : d) })),
  removeDay: (id) => set((state) => ({ itinerary: state.itinerary.filter(d => d.id !== id) })),
  reorderDays: (newOrder) => set({ itinerary: newOrder }),

  fees: { parkFees: 0, conservationFees: 0, campingFees: 0, permitFees: 0, visaRequired: false },
  setFees: (f) => set((state) => ({ fees: { ...state.fees, ...f } })),

  health: { insurance: false, vaccinationNotes: '', evacuationPlan: '' },
  setHealth: (h) => set((state) => ({ health: { ...state.health, ...h } })),

  pricing: { vatRate: 18, serviceChargeRate: 0, discount: 0, markup: 20 },
  setPricing: (p) => set((state) => ({ pricing: { ...state.pricing, ...p } })),
}));

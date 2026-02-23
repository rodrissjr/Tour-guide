import React, { useState } from 'react';
import { UserCheck, Plus, Search, Star, MapPin, Phone, Mail } from 'lucide-react';
import { mockGuides } from '../data/mockData';
import { Guide } from '../types';

const Guides = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [guides, setGuides] = useState<Guide[]>(mockGuides);

  const filteredGuides = guides.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Guide Management</h1>
          <p className="text-stone-500 text-sm mt-1">Manage your professional safari guides</p>
        </div>
        <button className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Add Guide
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search guides..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGuides.map((guide) => (
          <div key={guide.id} className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="h-24 bg-stone-800 relative">
              <div className="absolute -bottom-10 left-6">
                <div className="w-20 h-20 bg-stone-200 rounded-full border-4 border-white flex items-center justify-center text-2xl font-bold text-stone-500">
                  {guide.name.charAt(0)}
                </div>
              </div>
              <div className="absolute top-4 right-4">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  guide.status === 'Available' ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
                }`}>
                  {guide.status}
                </span>
              </div>
            </div>
            
            <div className="pt-12 p-6">
              <h3 className="text-lg font-bold text-stone-800 mb-1">{guide.name}</h3>
              <p className="text-sm text-stone-500 mb-4">{guide.experience} Experience</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <MapPin className="w-4 h-4 text-stone-400" />
                  <span>Arusha, Tanzania</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Phone className="w-4 h-4 text-stone-400" />
                  <span>+255 700 000 000</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Mail className="w-4 h-4 text-stone-400" />
                  <span>guide@example.com</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold text-stone-400 uppercase mb-2">Languages</p>
                <div className="flex flex-wrap gap-2">
                  {guide.languages.map((lang) => (
                    <span key={lang} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-md">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 text-sm font-medium text-stone-600 bg-stone-50 hover:bg-stone-100 rounded-lg transition-colors">
                  View Profile
                </button>
                <button className="flex-1 py-2 text-sm font-medium text-white bg-stone-800 hover:bg-stone-900 rounded-lg transition-colors">
                  Assign Trip
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guides;

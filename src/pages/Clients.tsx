import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin, 
  FileText,
  Edit,
  Trash2
} from 'lucide-react';
import { mockClients } from '../data/mockData';
import { Client } from '../types';

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Client Management</h1>
          <p className="text-stone-500 text-sm mt-1">Manage your client database and travel details</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add New Client
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-100 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search clients by name, email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option>All Countries</option>
            <option>USA</option>
            <option>UK</option>
            <option>Europe</option>
          </select>
        </div>
      </div>

      {/* Clients Table */}
      <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-xs uppercase text-stone-500 font-semibold tracking-wider">
              <th className="px-6 py-4">Client Name</th>
              <th className="px-6 py-4">Contact Info</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Passport / Notes</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filteredClients.map((client) => (
              <tr key={client.id} className="hover:bg-stone-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-sm">
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-stone-800">{client.name}</p>
                      <p className="text-xs text-stone-500">ID: {client.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Mail className="w-3 h-3 text-stone-400" />
                      {client.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600">
                      <Phone className="w-3 h-3 text-stone-400" />
                      {client.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-stone-600">
                    <MapPin className="w-3 h-3 text-stone-400" />
                    {client.country}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    {client.passportNumber && (
                      <div className="flex items-center gap-2 text-xs text-stone-500 bg-stone-100 px-2 py-1 rounded w-fit">
                        <FileText className="w-3 h-3" />
                        {client.passportNumber}
                      </div>
                    )}
                    {client.notes && (
                      <p className="text-xs text-stone-500 italic truncate max-w-[150px]">{client.notes}</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-stone-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(client.id)}
                      className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredClients.length === 0 && (
          <div className="p-8 text-center text-stone-500">
            No clients found matching your search.
          </div>
        )}
      </div>

      {/* Simple Modal for Add Client */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-lg text-stone-800">Add New Client</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-600">
                &times;
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500">Full Name</label>
                  <input type="text" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500">Email</label>
                  <input type="email" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="john@example.com" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500">Phone</label>
                  <input type="tel" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="+1 234 567 890" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-stone-500">Country</label>
                  <input type="text" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="USA" />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-medium text-stone-500">Passport Number</label>
                  <input type="text" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="A12345678" />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-medium text-stone-500">Notes (Dietary, Medical)</label>
                  <textarea className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-24" placeholder="Vegetarian, Allergic to peanuts..."></textarea>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-stone-600 hover:bg-stone-200 rounded-lg transition-colors text-sm font-medium">Cancel</button>
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium">Save Client</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;

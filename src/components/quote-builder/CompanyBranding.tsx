import React from 'react';
import { Upload, X, Building2, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { useQuoteStore } from '../../store/quoteStore';

const CompanyBranding = () => {
  const { company, setCompany } = useQuoteStore();

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompany({ logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
      <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center gap-2">
        <Building2 className="w-5 h-5 text-orange-600" /> Company Branding
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo Upload */}
        <div className="col-span-1">
          <label className="block text-sm font-medium text-stone-600 mb-2">Company Logo</label>
          <div className="border-2 border-dashed border-stone-200 rounded-xl p-4 flex flex-col items-center justify-center min-h-[200px] bg-stone-50 hover:bg-stone-100 transition-colors relative">
            {company.logo ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img src={company.logo} alt="Company Logo" className="max-h-40 object-contain" />
                <button 
                  onClick={() => setCompany({ logo: null })}
                  className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 shadow-md"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-stone-400 mb-2" />
                <p className="text-sm text-stone-500 text-center">Drag & drop or click to upload</p>
                <p className="text-xs text-stone-400 mt-1">PNG, JPG, SVG</p>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleLogoUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </>
            )}
          </div>
        </div>

        {/* Company Details */}
        <div className="col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Company Name</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="text" 
                value={company.name}
                onChange={(e) => setCompany({ name: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                placeholder="Safari Adventures Ltd"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="email" 
                value={company.email}
                onChange={(e) => setCompany({ email: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                placeholder="info@safariadventures.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="tel" 
                value={company.phone}
                onChange={(e) => setCompany({ phone: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                placeholder="+255 123 456 789"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-500">Website</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              <input 
                type="url" 
                value={company.website}
                onChange={(e) => setCompany({ website: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm"
                placeholder="www.safariadventures.com"
              />
            </div>
          </div>

          <div className="col-span-2 space-y-1">
            <label className="text-xs font-medium text-stone-500">Physical Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-stone-400 w-4 h-4" />
              <textarea 
                value={company.address}
                onChange={(e) => setCompany({ address: e.target.value })}
                className="w-full pl-10 p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-sm min-h-[80px]"
                placeholder="123 Serengeti Road, Arusha, Tanzania"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyBranding;

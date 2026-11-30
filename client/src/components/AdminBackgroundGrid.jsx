import React, { useState } from 'react';
import { Image as ImageIcon, Upload, Trash2, CheckCircle } from 'lucide-react';

const DEFAULT_BANNERS = {
  homeHero: '',
  homeTechCard: '',
  homeGrid: '',
  homeDigital: '',
  servicesHero: '',
  servicesGrid: '',
  digitalHero: '',
  digitalGrid: ''
};

export default function AdminBackgroundGrid() {
  const [banners, setBanners] = useState(() => ({
    ...DEFAULT_BANNERS,
    ...JSON.parse(localStorage.getItem('siteBanners') || '{}')
  }));

  const handleFileUpload = (key, e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBanners((prev) => ({ ...prev, [key]: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBanners = (e) => {
    e.preventDefault();
    localStorage.setItem('siteBanners', JSON.stringify(banners));
    alert('✅ All Background Images saved successfully!');
  };

  const clearBanner = (key) => {
    const updated = { ...banners, [key]: '' };
    setBanners(updated);
    localStorage.setItem('siteBanners', JSON.stringify(updated));
  };

  const sections = [
    { key: 'homeHero', title: '1. Home Page — Top Hero Banner' },
    { key: 'homeTechCard', title: '2. Home Page — Core Tech Stack Card' },
    { key: 'homeGrid', title: '3. Home Page — Core Services Box' },
    { key: 'homeDigital', title: '4. Home Page — Featured Digital Box' },
    { key: 'servicesHero', title: '5. Services Page — Top Header' },
    { key: 'servicesGrid', title: '6. Services Page — Services Box' },
    { key: 'digitalHero', title: '7. Digital Page — Top Header' },
    { key: 'digitalGrid', title: '8. Digital Page — Products Box' }
  ];

  return (
    <form onSubmit={handleSaveBanners} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {sections.map(({ key, title }) => (
          <div key={key} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-xs space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase text-primary flex items-center">
                  <ImageIcon className="w-3.5 h-3.5 mr-1 shrink-0" /> {title}
                </span>
                {banners[key] && (
                  <button type="button" onClick={() => clearBanner(key)} className="text-red-500 hover:text-red-700 text-[11px] flex items-center cursor-pointer">
                    <Trash2 className="w-3 h-3 mr-0.5" /> Remove
                  </button>
                )}
              </div>

              <div className="aspect-video bg-slate-100 rounded-xl border border-dashed border-slate-300 overflow-hidden flex items-center justify-center">
                {banners[key] ? (
                  <img src={banners[key]} alt={title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[11px] text-slate-400">No Background Set</span>
                )}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <input
                type="text"
                placeholder="Paste Image URL (https://...)"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs"
                value={banners[key]}
                onChange={(e) => setBanners({ ...banners, [key]: e.target.value })}
              />
              <label className="w-full cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload from PC</span>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(key, e)} className="hidden" />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button type="submit" className="btn-primary px-8 py-3.5 text-sm font-bold inline-flex items-center space-x-2 cursor-pointer shadow-md">
          <CheckCircle className="w-4 h-4" />
          <span>Save All Background Images</span>
        </button>
      </div>
    </form>
  );
}

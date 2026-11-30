import React from 'react';
import { Upload, Camera } from 'lucide-react';

export default function DocumentPhotoCapture({ label, image, onImageChange, locked }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => onImageChange(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
      <label className="text-[11px] font-bold text-slate-600 uppercase block">
        {label}
      </label>

      {image ? (
        <div className="rounded-xl overflow-hidden border border-slate-300 bg-white">
          <img src={image} alt={label} className="w-full h-40 object-cover" />
        </div>
      ) : (
        <div className="h-32 rounded-xl border-2 border-dashed border-slate-200 bg-white flex items-center justify-center text-xs text-slate-400">
          No photo selected
        </div>
      )}

      {!locked && (
        <div className="flex flex-wrap gap-2 pt-1">
          {/* গ্যালারি / ফাইল থেকে আপলোড */}
          <label className="flex-1 cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 transition-colors">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Photo</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>

          {/* সরাসরি ক্যামেরা দিয়ে ছবি তুলে আপলোড */}
          <label className="flex-1 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center space-x-1.5 transition-colors">
            <Camera className="w-3.5 h-3.5" />
            <span>Take Photo (Camera)</span>
            <input type="file" accept="image/*" capture="environment" onChange={handleFile} className="hidden" />
          </label>
        </div>
      )}
    </div>
  );
}

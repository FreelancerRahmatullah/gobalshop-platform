import React, { useRef } from 'react';
import { Upload, Camera, X, CheckCircle2 } from 'lucide-react';

export default function DocumentPhotoCapture({
  label,
  image,
  onChange,
  onImageChange,
  setImage,
  locked = false,
}) {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // যেকোনো প্রপ নাম (onChange / onImageChange / setImage) নিরাপদে হ্যান্ডেল করা হচ্ছে
  const handleUpdateImage = (base64Data) => {
    const callback = onChange || onImageChange || setImage;
    if (typeof callback === 'function') {
      callback(base64Data);
    }
  };

  // ছবি সিলেক্ট বা ক্যামেরা দিয়ে তোলার পর কম্প্রেস করে Base64-এ রূপান্তর
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1000;
        const scale = img.width > MAX_WIDTH ? MAX_WIDTH / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // দ্রুত আপলোড ও ডাটাবেস সেভের জন্য ৭৫% কোয়ালিটিতে JPEG কম্প্রেশন
        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
        handleUpdateImage(compressedBase64);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">
          {label}
        </span>
        {image && (
          <span className="text-[10px] font-bold text-emerald-600 inline-flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Ready
          </span>
        )}
      </div>

      {/* ছবির প্রিভিউ বক্স */}
      <div className="relative h-36 rounded-xl border border-dashed border-slate-300 bg-white flex items-center justify-center overflow-hidden">
        {image ? (
          <>
            <img
              src={image}
              alt={label}
              className="w-full h-full object-contain p-1"
            />
            {!locked && (
              <button
                type="button"
                onClick={() => handleUpdateImage('')}
                className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-lg shadow-sm cursor-pointer"
                title="Remove Photo"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </>
        ) : (
          <span className="text-xs text-slate-400 font-medium">
            No photo selected
          </span>
        )}
      </div>

      {/* আপলোড ও ক্যামেরা বাটন */}
      {!locked && (
        <div className="grid grid-cols-2 gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold py-2.5 px-3 rounded-xl inline-flex items-center justify-center space-x-1.5 cursor-pointer transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Photo</span>
          </button>

          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="bg-primary hover:bg-emerald-600 text-white text-[11px] font-bold py-2.5 px-3 rounded-xl inline-flex items-center justify-center space-x-1.5 cursor-pointer transition-colors"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Take Photo</span>
          </button>
        </div>
      )}
    </div>
  );
}

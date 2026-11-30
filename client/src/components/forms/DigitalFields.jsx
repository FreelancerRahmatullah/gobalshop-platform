import React from 'react';

export default function DigitalFields({ form, setForm }) {
  return (
    <>
      <input
        type="text"
        required
        placeholder="Digital Asset Title (e.g. MERN Source Code)"
        className="w-full bg-blue-50/30 border border-blue-200 rounded-lg p-2.5 text-sm"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Category (e.g. UI/UX Kits)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          required
          placeholder="File Format (e.g. ZIP / Figma)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.fileType}
          onChange={e => setForm({ ...form, fileType: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          type="number"
          step="0.01"
          required
          placeholder="Sale Price ($)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Regular Price ($)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.originalPrice}
          onChange={e => setForm({ ...form, originalPrice: e.target.value })}
        />
      </div>
      <input
        type="url"
        required
        placeholder="Google Drive / Instant Download Link"
        className="w-full bg-blue-50/40 border border-blue-200 rounded-lg p-2.5 text-xs"
        value={form.downloadUrl}
        onChange={e => setForm({ ...form, downloadUrl: e.target.value })}
      />
    </>
  );
}

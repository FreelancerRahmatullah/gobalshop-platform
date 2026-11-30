import React from 'react';

export default function ServiceFields({ form, setForm }) {
  return (
    <>
      <input
        type="text"
        required
        placeholder="Service Title (e.g. Full-Stack Web Dev)"
        className="w-full bg-purple-50/30 border border-purple-200 rounded-lg p-2.5 text-sm"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Service Category (e.g. Web Dev)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Badge (e.g. Most Popular)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm"
          value={form.brand}
          onChange={e => setForm({ ...form, brand: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <input
          type="number"
          step="0.01"
          required
          placeholder="Starting ($)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Delivery (5 Days)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm"
          value={form.deliveryDays}
          onChange={e => setForm({ ...form, deliveryDays: e.target.value })}
        />
        <input
          type="text"
          placeholder="Revisions (Unlimited)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm"
          value={form.revisions}
          onChange={e => setForm({ ...form, revisions: e.target.value })}
        />
      </div>
    </>
  );
}

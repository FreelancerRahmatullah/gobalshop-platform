import React, { useState, useEffect } from 'react';
import { TrendingUp, Save, Image as ImageIcon } from 'lucide-react';
import API from '../utils/api';

export default function AdminAnalytics() {
  const [form, setForm] = useState({
    headline: '',
    totalCompleted: '',
    satisfactionRate: '',
    activeUsers: '',
    deliverySpeed: '',
    bgImage: '',
    catalogBgImage: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { data } = await API.get('/analytics');
        if (data) setForm(prev => ({ ...prev, ...data }));
      } catch (err) { console.error(err); }
    };
    loadStats();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put('/analytics', form);
      alert('✅ Home Page Analytics & Backgrounds Updated!');
    } catch (err) {
      alert('❌ Failed to update.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-100 p-6 sm:p-8 rounded-2xl shadow-xs max-w-2xl">
      <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center">
        <TrendingUp className="w-5 h-5 text-primary mr-2" /> Home Page Analytics & Backgrounds
      </h2>
      <p className="text-xs text-slate-500 mb-6">Control live metrics and custom section backgrounds from here.</p>

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Live Status Headline</label>
          <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.headline} onChange={e => setForm({...form, headline: e.target.value})} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Completed Orders</label>
            <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.totalCompleted} onChange={e => setForm({...form, totalCompleted: e.target.value})} />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Client Satisfaction</label>
            <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.satisfactionRate} onChange={e => setForm({...form, satisfactionRate: e.target.value})} />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Global Buyers</label>
            <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.activeUsers} onChange={e => setForm({...form, activeUsers: e.target.value})} />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Avg. Delivery Speed</label>
            <input type="text" required className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.deliverySpeed} onChange={e => setForm({...form, deliverySpeed: e.target.value})} />
          </div>
        </div>

        <hr className="border-slate-100 my-2" />

        <div>
          <label className="text-xs font-bold text-slate-600 uppercase flex items-center mb-1">
            <ImageIcon className="w-3.5 h-3.5 mr-1 text-primary" /> Top Hero Banner Background URL
          </label>
          <input type="text" placeholder="https://..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.bgImage || ''} onChange={e => setForm({...form, bgImage: e.target.value})} />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-600 uppercase flex items-center mb-1">
            <ImageIcon className="w-3.5 h-3.5 mr-1 text-primary" /> Product Catalog Section Background URL
          </label>
          <input type="text" placeholder="Paste image link here (leave blank for clean white)" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm" value={form.catalogBgImage || ''} onChange={e => setForm({...form, catalogBgImage: e.target.value})} />
        </div>

        <button type="submit" disabled={loading} className="btn-primary py-3 px-6 text-sm font-bold flex items-center space-x-2 mt-4">
          <Save className="w-4 h-4" /> <span>{loading ? 'Saving...' : 'Save & Publish Live'}</span>
        </button>
      </form>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Ticket, Plus, Trash2 } from 'lucide-react';
import API from '../utils/api';

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [code, setCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState('10');
  const [validDays, setValidDays] = useState('7');
  const [loading, setLoading] = useState(false);

  const loadCoupons = async () => {
    try {
      const { data } = await API.get('/coupons');
      setCoupons(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Coupon fetch error:', error);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    try {
      await API.post('/coupons', { code, discountPercent, validDays });
      setCode('');
      loadCoupons();
      alert('✅ Promo coupon created!');
    } catch (error) {
      alert(error.response?.data?.message || '❌ Failed to create coupon.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this promo coupon?')) return;
    await API.delete(`/coupons/${id}`);
    loadCoupons();
  };

  return (
    <div className="space-y-6">
      {/* নতুন কুপন তৈরির ফর্ম (স্পষ্ট লেবেলসহ) */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-black text-slate-900 flex items-center">
            <Ticket className="w-5 h-5 text-primary mr-2" /> Create Discount Promo Code
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Generate percentage-based discount codes for customer checkout.
          </p>
        </div>

        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
              Promo Code Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. WELCOME15"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono font-black uppercase focus:outline-hidden focus:border-primary"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
              Discount Percentage (%)
            </label>
            <input
              type="number"
              required
              min="1"
              max="90"
              placeholder="10"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold focus:outline-hidden focus:border-primary"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(e.target.value)}
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
              Validity Duration (Days)
            </label>
            <input
              type="number"
              required
              min="1"
              max="365"
              placeholder="7"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold focus:outline-hidden focus:border-primary"
              value={validDays}
              onChange={(e) => setValidDays(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-primary text-white text-xs font-bold rounded-xl py-3.5 px-4 inline-flex items-center justify-center space-x-1.5 cursor-pointer transition-colors disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>Create Coupon</span>
          </button>
        </form>
      </div>

      {/* অ্যাক্টিভ কুপনের তালিকা */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-black text-slate-900">Active Promo Codes ({coupons.length})</h3>
        {coupons.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No promo codes created yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {coupons.map((c) => {
              const isExpired = new Date() > new Date(c.expiresAt);
              return (
                <div key={c._id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-sm text-primary bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                        {c.code}
                      </span>
                      <span className="text-xs font-black text-slate-900">{c.discountPercent}% OFF</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      {isExpired ? '❌ Expired' : `Expires: ${new Date(c.expiresAt).toLocaleDateString()}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(c._id)}
                    className="p-2 text-slate-400 hover:text-red-600 cursor-pointer"
                    title="Delete Coupon"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Search, RefreshCw } from 'lucide-react';
import API from '../utils/api';
import AdminKycCard from './kyc/AdminKycCard';

export default function AdminKycList() {
  const [users, setUsers] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [previewImg, setPreviewImg] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  const loadKycUsers = async () => {
    try {
      const { data } = await API.get('/users/all-kyc');
      const customers = (Array.isArray(data) ? data : []).filter((u) => !u.isAdmin && !u.isOwner);
      setUsers(customers);
    } catch (error) {
      console.error('KYC fetch error:', error);
    }
  };

  useEffect(() => {
    loadKycUsers();
  }, []);

  const handleAction = async (userId, action, reason = '') => {
    setLoadingId(userId);
    try {
      await API.put(`/users/kyc-action/${userId}`, { action, reason });
      await loadKycUsers();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Action failed.');
    } finally {
      setLoadingId(null);
    }
  };

  const counts = {
    All: users.length,
    pending: users.filter((u) => u.kycStatus === 'pending').length,
    verified: users.filter((u) => u.kycStatus === 'verified').length,
    rejected: users.filter((u) => u.kycStatus === 'rejected').length,
  };

  const filteredUsers = users.filter((u) => {
    const st = u.kycStatus || 'unverified';
    const matchStatus = statusFilter === 'All' || st === statusFilter;
    const q = searchTerm.toLowerCase().trim();
    if (!q) return matchStatus;
    return (
      matchStatus &&
      (u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.nidNumber?.toLowerCase().includes(q))
    );
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-base font-black text-slate-900 flex items-center">
          <ShieldCheck className="w-5 h-5 text-primary mr-2" />
          Customer Identity Verification ({filteredUsers.length})
        </h2>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-grow md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search name, email, ID..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={loadKycUsers}
            className="bg-emerald-50 text-primary text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
        {[
          { key: 'All', label: 'All Customers', count: counts.All },
          { key: 'pending', label: 'Pending Review', count: counts.pending },
          { key: 'verified', label: 'Verified', count: counts.verified },
          { key: 'rejected', label: 'Rejected', count: counts.rejected },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setStatusFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center space-x-1.5 ${
              statusFilter === tab.key ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-600'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[10px] font-black px-1.5 py-0.5 rounded-full bg-slate-200/70 text-slate-800">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {filteredUsers.length === 0 ? (
        <div className="text-center py-12 text-xs text-slate-400">No customer KYC records found.</div>
      ) : (
        <div className="space-y-4">
          {filteredUsers.map((u) => (
            <AdminKycCard
              key={u._id}
              u={u}
              loadingId={loadingId}
              onAction={handleAction}
              onPreview={setPreviewImg}
            />
          ))}
        </div>
      )}

      {previewImg && (
        <div
          onClick={() => setPreviewImg(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4 cursor-pointer"
        >
          <img src={previewImg} alt="Full ID Preview" className="max-h-[85vh] max-w-full rounded-2xl border-2 border-white" />
        </div>
      )}
    </div>
  );
}

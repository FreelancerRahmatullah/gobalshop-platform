import React, { useState, useEffect } from 'react';
import {
  ShoppingBag, Package, Image, Star, ShieldCheck,
  Headset, Crown, Ticket, BarChart2
} from 'lucide-react';
import API from '../utils/api';

export default function AdminTabNav({ activeTab, handleTabChange, orders = [] }) {
  const [pendingKycCount, setPendingKycCount] = useState(0);
  const [activeChatCount, setActiveChatCount] = useState(0);

  // পেন্ডিং অর্ডারের সংখ্যা গণনা
  const pendingOrdersCount = orders.filter(
    (o) => (o.status || 'Pending') === 'Pending' && !o.isDelivered
  ).length;

  // পেন্ডিং KYC এবং অ্যাক্টিভ হেল্পলাইন চ্যাটের লাইভ সংখ্যা লোড
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [kycRes, chatRes] = await Promise.all([
          API.get('/users/all-kyc'),
          API.get('/chat/admin/all'),
        ]);

        const kycUsers = Array.isArray(kycRes.data) ? kycRes.data : [];
        setPendingKycCount(kycUsers.filter((u) => u.kycStatus === 'pending').length);

        const msgs = Array.isArray(chatRes.data) ? chatRes.data : [];
        const activeUserIds = new Set(
          msgs.filter((m) => !m.isClosed).map((m) => String(m.user))
        );
        setActiveChatCount(activeUserIds.size);
      } catch (error) {
        console.error('Badge count fetch error:', error);
      }
    };

    fetchCounts();
    const timer = setInterval(fetchCounts, 5000);
    return () => clearInterval(timer);
  }, []);

  // বাম পাশের সাইডবার মেনু তালিকা (Analytics & Sales ট্যাবসহ)
  const menuItems = [
    {
      id: 'orders',
      label: 'Customer Orders',
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} New` : null,
      badgeColor: 'bg-amber-500 text-white',
    },
    {
      id: 'analytics',
      label: 'Analytics & Sales',
      icon: BarChart2,
    },
    { id: 'products', label: 'Products & Services', icon: Package },
    { id: 'coupons', label: 'Promo Coupons', icon: Ticket },
    {
      id: 'kyc',
      label: 'NID Verification',
      icon: ShieldCheck,
      badge: pendingKycCount > 0 ? pendingKycCount : null,
      badgeColor: 'bg-red-600 text-white',
    },
    {
      id: 'helpline',
      label: 'Live Helpline',
      icon: Headset,
      badge: activeChatCount > 0 ? activeChatCount : null,
      badgeColor: 'bg-emerald-600 text-white',
    },
    { id: 'reviews', label: 'Customer Reviews', icon: Star },
    { id: 'backgrounds', label: 'Page Designs', icon: Image },
    { id: 'owner', label: 'Owner & Ratings', icon: Crown },
  ];

  return (
    <aside className="bg-white rounded-2xl lg:rounded-3xl border border-slate-200/80 p-2.5 lg:p-3 shadow-xs space-y-1">
      <div className="hidden lg:block px-3.5 py-2.5 border-b border-slate-100 mb-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Management Menu
        </span>
      </div>

      <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabChange(item.id)}
              className={`w-auto lg:w-full whitespace-nowrap flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50/70 lg:bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </span>

              {item.badge && (
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

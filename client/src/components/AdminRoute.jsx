import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function AdminRoute({ children }) {
  const { user } = useContext(AppContext);

  // যদি ইউজার লগইন না থাকে অথবা সে অ্যাডমিন না হয়, তবে তাকে হোম পেজে পাঠিয়ে দেওয়া হবে
  if (!user || !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  // শুধুমাত্র অ্যাডমিন হলেই ভেতরের পেজ দেখতে পাবে
  return children;
}

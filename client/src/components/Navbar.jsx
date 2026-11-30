import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield, Package } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export default function Navbar() {
  const { user, cartItems, logout } = useContext(AppContext);
  const [logoError, setLogoError] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalQty = cartItems.reduce((acc, item) => acc + (item.qty || 1), 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // বর্তমান পেজ অ্যাক্টিভ কি না তা যাচাই করার ফাংশন
  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // মেইন মেনুর অ্যাক্টিভ ও সাধারণ স্টাইল (শ্যাডোসহ)
  const navItemClass = (path) =>
    isActive(path)
      ? 'bg-emerald-50 text-primary px-3.5 py-2 rounded-xl shadow-sm border border-emerald-200/80 font-black transition-all'
      : 'text-slate-600 hover:text-primary px-2.5 py-2 rounded-xl transition-colors';

  return (
    <header className="w-full px-4 sm:px-6 lg:px-8 sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md border-b border-x border-slate-200/80 px-5 sm:px-8 h-16 flex items-center justify-between">
        
        {/* বাম পাশে: ব্র্যান্ড লোগো ও টাইটেল */}
        <Link to="/" className="flex items-center space-x-3 shrink-0 group">
          {!logoError && (
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-50 to-emerald-50 border border-sky-200/80 p-1 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <img
                src="/logo.png"
                alt="GobalShop Icon"
                onError={() => setLogoError(true)}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          )}

          <div className="flex flex-col leading-none">
            <span className="text-xl sm:text-[22px] font-black tracking-tight flex items-center">
              <span className="bg-gradient-to-r from-[#0f296d] via-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">
                GobalShop
              </span>
              <span className="text-primary font-extrabold">.com</span>
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-[0.20em] text-slate-400 mt-0.5">
              Web & App Studio
            </span>
          </div>
        </Link>

        {/* মাঝখানে: মেইন মেনু (অ্যাক্টিভ পেজে শ্যাডো ও হাইলাইট দেখাবে) */}
        <div className="hidden md:flex items-center space-x-3 text-xs font-bold uppercase tracking-wider">
          <Link to="/" className={navItemClass('/')}>Home</Link>
          <Link to="/services" className={navItemClass('/services')}>Services</Link>
          <Link to="/digital-products" className={navItemClass('/digital-products')}>Digital Products</Link>
          <Link to="/about" className={navItemClass('/about')}>About Us</Link>
        </div>

        {/* ডান পাশে: কার্ট, অর্ডার, ইউজারের নাম (Profile), অ্যাডমিন ও লগআউট */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          <Link
            to="/cart"
            className={`relative p-2 rounded-xl transition-all ${
              isActive('/cart')
                ? 'bg-emerald-50 text-primary shadow-sm border border-emerald-200'
                : 'text-slate-700 hover:text-primary'
            }`}
            title="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalQty > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </Link>

          {user ? (
            <>
              <Link
                to="/orders"
                className={`hidden sm:inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  isActive('/orders')
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'text-slate-700 hover:text-primary bg-slate-50 border-slate-200/70'
                }`}
              >
                <Package className={`w-3.5 h-3.5 ${isActive('/orders') ? 'text-emerald-400' : 'text-primary'}`} />
                <span>My Orders</span>
              </Link>

              {/* Profile বাটনের জায়গায় লগইন করা ইউজারের নাম দেখাবে */}
              <Link
                to="/profile"
                title="View & Verify Profile"
                className={`inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all max-w-[140px] ${
                  isActive('/profile')
                    ? 'bg-primary text-white border-primary shadow-md'
                    : 'text-emerald-800 hover:text-primary bg-emerald-50 border-emerald-200'
                }`}
              >
                <User className={`w-3.5 h-3.5 shrink-0 ${isActive('/profile') ? 'text-white' : 'text-primary'}`} />
                <span className="truncate">{user.name || 'Profile'}</span>
              </Link>

              {user.isAdmin && (
                <Link
                  to="/admin"
                  className={`inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all ${
                    isActive('/admin')
                      ? 'bg-emerald-600 text-white shadow-md ring-2 ring-emerald-300'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Admin</span>
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={`bg-primary hover:bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center space-x-1.5 transition-all ${
                isActive('/login') ? 'shadow-md ring-2 ring-emerald-300' : ''
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>
          )}
        </div>

      </nav>
    </header>
  );
}

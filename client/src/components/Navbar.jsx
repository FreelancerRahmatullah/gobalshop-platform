import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield, Package, Crown, Menu, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';

export default function Navbar() {
  const { user, cartItems, logout } = useContext(AppContext);
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeOrderCount, setActiveOrderCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const totalQty = cartItems.reduce((acc, item) => acc + (item.qty || 1), 0);
  const isStaff = Boolean(user?.isAdmin || user?.isOwner);

  // কাস্টমারের চলমান (Pending + Processing) অর্ডারের সংখ্যা বাইরে থেকে দেখানোর জন্য ফেচ করা হচ্ছে
  useEffect(() => {
    const fetchActiveCount = async () => {
      if (!user || isStaff) return;
      try {
        const { data } = await API.get('/payments/my-orders');
        if (Array.isArray(data)) {
          const active = data.filter((o) => {
            const st = o.status || (o.isDelivered ? 'Delivered' : 'Pending');
            return st === 'Pending' || st === 'Processing';
          }).length;
          setActiveOrderCount(active);
        }
      } catch {
        // নীরব এরর হ্যান্ডলিং
      }
    };
    fetchActiveCount();
  }, [user, isStaff, location.pathname]);

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navItemClass = (path) =>
    isActive(path)
      ? 'bg-emerald-50 text-primary px-3.5 py-2 rounded-xl shadow-sm border border-emerald-200/80 font-black transition-all block'
      : 'text-slate-600 hover:text-primary px-2.5 py-2 rounded-xl transition-colors block';

  return (
    <header className="w-full px-3 sm:px-6 lg:px-8 sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md border-b border-x border-slate-200/80 px-4 sm:px-8 h-16 flex items-center justify-between">
        
        {/* বাম পাশে: ব্র্যান্ড লোগো */}
        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2.5 shrink-0 group">
          {!logoError && (
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-sky-50 to-emerald-50 border border-sky-200/80 p-1 flex items-center justify-center shrink-0 shadow-xs">
              <img src="/logo.png" alt="GobalShop Icon" onError={() => setLogoError(true)} className="w-full h-full object-contain rounded-full" />
            </div>
          )}
          <div className="flex flex-col leading-none">
            <span className="text-lg sm:text-[22px] font-black tracking-tight flex items-center">
              <span className="bg-gradient-to-r from-[#0f296d] via-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">GobalShop</span>
              <span className="text-primary font-extrabold">.com</span>
            </span>
            <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.20em] text-slate-400 mt-0.5">
              Web & App Studio
            </span>
          </div>
        </Link>

        {/* ডেস্কটপ মেনু */}
        <div className="hidden md:flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
          <Link to="/" className={navItemClass('/')}>Home</Link>
          <Link to="/services" className={navItemClass('/services')}>Services</Link>
          <Link to="/digital-products" className={navItemClass('/digital-products')}>Digital Products</Link>
          <Link to="/about" className={navItemClass('/about')}>About Us</Link>
        </div>

        {/* ডান পাশে: Role Badge ও Control Panel */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {!isStaff && (
            <Link
              to="/cart"
              className={`relative p-2 rounded-xl transition-all ${
                isActive('/cart') ? 'bg-emerald-50 text-primary border border-emerald-200' : 'text-slate-700 hover:text-primary'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalQty > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {totalQty}
                </span>
              )}
            </Link>
          )}

          {user ? (
            <>
              {/* বাইরে থেকেই চলমান অর্ডারের সংখ্যা দেখানোর ব্যাজসহ My Orders বাটন */}
              {!isStaff && (
                <Link
                  to="/orders"
                  className={`hidden sm:inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border ${
                    isActive('/orders') ? 'bg-slate-900 text-white border-slate-900' : 'text-slate-700 bg-slate-50 border-slate-200/70'
                  }`}
                >
                  <Package className="w-3.5 h-3.5 text-primary" />
                  <span>My Orders</span>
                  {activeOrderCount > 0 && (
                    <span className="bg-amber-500 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full">
                      {activeOrderCount}
                    </span>
                  )}
                </Link>
              )}

              {/* ইউজারের নাম + রোল ব্যাজ */}
              <Link
                to="/profile"
                className={`hidden sm:inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border max-w-[210px] ${
                  user.isOwner
                    ? 'text-amber-950 bg-amber-50 border-amber-300'
                    : user.isAdmin
                    ? 'text-sky-950 bg-sky-50 border-sky-300'
                    : 'text-emerald-950 bg-emerald-50 border-emerald-200'
                }`}
              >
                {user.isOwner ? (
                  <Crown className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                ) : user.isAdmin ? (
                  <Shield className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                ) : (
                  <User className="w-3.5 h-3.5 text-primary shrink-0" />
                )}
                <span className="truncate">{user.name || 'Account'}</span>
                <span
                  className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded shrink-0 ${
                    user.isOwner
                      ? 'bg-amber-200/80 text-amber-900'
                      : user.isAdmin
                      ? 'bg-sky-200/80 text-sky-900'
                      : 'bg-emerald-200/80 text-emerald-900'
                  }`}
                >
                  {user.isOwner ? 'Owner' : user.isAdmin ? 'Admin' : 'Customer'}
                </span>
              </Link>

              {isStaff && (
                <Link
                  to="/admin"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-primary transition-colors shrink-0"
                >
                  <Shield className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>{user.isOwner ? 'Owner Panel' : 'Admin Panel'}</span>
                </Link>
              )}

              <button onClick={handleLogout} className="hidden sm:block p-2 text-slate-400 hover:text-red-500 cursor-pointer" title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-primary hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1">
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* মোবাইল ড্রপডাউন মেনু */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-7xl mx-auto bg-white border-x border-b border-slate-200 rounded-b-2xl p-4 shadow-xl space-y-2 text-xs font-bold uppercase">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/')}>Home</Link>
          <Link to="/services" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/services')}>Services</Link>
          <Link to="/digital-products" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/digital-products')}>Digital Products</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/about')}>About Us</Link>

          {user && (
            <div className="pt-2 border-t border-slate-100 space-y-2">
              {!isStaff && (
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/orders')}>
                  📦 My Orders {activeOrderCount > 0 ? `(${activeOrderCount} Active)` : ''}
                </Link>
              )}
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className={navItemClass('/profile')}>
                👤 {user.name} ({user.isOwner ? 'Owner' : user.isAdmin ? 'Admin' : 'Customer'})
              </Link>
              <button onClick={handleLogout} className="w-full text-left px-2.5 py-2 text-red-600 font-black cursor-pointer">
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

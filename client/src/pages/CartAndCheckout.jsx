import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShieldCheck, CreditCard, Truck, Loader2, Globe } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';

const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($) - US Dollar', rate: 1 },
  { code: 'EUR', symbol: '€', label: 'EUR (€) - Euro', rate: 0.92 },
  { code: 'GBP', symbol: '£', label: 'GBP (£) - British Pound', rate: 0.79 },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$) - Canadian Dollar', rate: 1.38 },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$) - Australian Dollar', rate: 1.52 },
  { code: 'BDT', symbol: '৳', label: 'BDT (৳) - Bangladeshi Taka', rate: 120 }
];

export default function CartAndCheckout() {
  const { cartItems, removeFromCart, user } = useContext(AppContext);
  const [paymentMethod, setPaymentMethod] = useState('SSLCommerz');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const totalUSD = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const activeCurrency = CURRENCIES.find(c => c.code === selectedCurrency) || CURRENCIES;
  const convertedTotal = (totalUSD * activeCurrency.rate).toFixed(2);

  const handleCheckout = async () => {
    if (!user) {
      alert('Please login first to complete your order.');
      return navigate('/login');
    }
    if (cartItems.length === 0) return alert('Your cart is empty.');

    setLoading(true);
    const formattedItems = cartItems.map(i => ({
      product: i._id,
      title: i.title,
      qty: i.qty || 1,
      price: i.price,
      image: i.image
    }));

    try {
      if (paymentMethod === 'SSLCommerz') {
        const itemNames = cartItems.map(i => `${i.title} (x${i.qty})`).join(', ');
        const { data } = await API.post('/payments/sslcommerz-init', {
          packageName: `${cartItems.reduce((a, b) => a + b.qty, 0)} Item(s)`,
          serviceTitle: itemNames,
          amount: totalUSD,
          selectedCurrency: selectedCurrency
        });

        if (data.url) {
          localStorage.removeItem('cartItems');
          window.location.replace(data.url);
        }
      } else if (paymentMethod === 'COD') {
        await API.post('/payments/create-order', {
          orderItems: formattedItems,
          totalPrice: totalUSD,
          paymentMethod: `Cash on Delivery (${selectedCurrency})`
        });

        localStorage.removeItem('cartItems');
        alert('✅ Order Placed Successfully via Cash on Delivery (COD)!');
        window.location.href = '/orders';
      }
    } catch (error) {
      alert(error.response?.data?.message || '❌ Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 w-full">
      <h2 className="text-2xl font-black text-slate-900 mb-6">Global Cart & Multi-Currency Checkout</h2>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-100 rounded-2xl text-slate-400">
          Your shopping cart is empty.
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* কার্ট আইটেম লিস্ট */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item._id} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-2xs">
                <div className="flex items-center space-x-4">
                  <img src={item.image} className="w-16 h-16 object-cover rounded-xl border" alt="" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-800">{item.title}</h4>
                    <span className="text-xs font-semibold text-emerald-600 block mt-1">
                      ${Number(item.price).toFixed(2)} USD x {item.qty}
                    </span>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="text-slate-400 hover:text-red-500 p-2 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* মাল্টি-কারেন্সি পেমেন্ট বক্স */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-5">
            <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">Order Summary</h3>
            
            {/* কারেন্সি সিলেক্ট করার বক্স */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase flex items-center">
                <Globe className="w-3.5 h-3.5 text-primary mr-1" /> Select Your Preferred Currency
              </label>
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold text-slate-900 cursor-pointer focus:outline-hidden focus:border-primary"
              >
                {CURRENCIES.map(curr => (
                  <option key={curr.code} value={curr.code}>{curr.label}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-baseline border-b border-slate-100 pb-3">
              <span className="text-sm font-bold text-slate-500">Payable Total:</span>
              <div className="text-right">
                <span className="text-2xl font-black text-slate-950 block">
                  {activeCurrency.symbol}{convertedTotal} {activeCurrency.code}
                </span>
                {selectedCurrency !== 'USD' && (
                  <span className="text-[10px] text-slate-400 font-semibold">Base: ${totalUSD.toFixed(2)} USD</span>
                )}
              </div>
            </div>
            
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-slate-600 uppercase block">Select Payment Method</label>

              {/* SSLCommerz International Card Option */}
              <div 
                onClick={() => setPaymentMethod('SSLCommerz')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center space-x-3 transition-all ${
                  paymentMethod === 'SSLCommerz' ? 'border-primary bg-emerald-50/40' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="bg-primary text-white p-2 rounded-lg">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">International Card / SSLCommerz</h4>
                  <p className="text-[11px] text-slate-500">Visa, Mastercard, Amex & Multi-Currency</p>
                </div>
              </div>

              {/* Cash on Delivery (COD) Option */}
              <div 
                onClick={() => setPaymentMethod('COD')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center space-x-3 transition-all ${
                  paymentMethod === 'COD' ? 'border-primary bg-emerald-50/40' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="bg-slate-900 text-white p-2 rounded-lg">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">Cash on Delivery (COD)</h4>
                  <p className="text-[11px] text-slate-500">Test order placement</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleCheckout} 
              disabled={loading}
              className="w-full btn-primary py-3.5 text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Connecting Gateway...</span>
                </>
              ) : (
                <span>
                  {paymentMethod === 'SSLCommerz' 
                    ? `Pay ${activeCurrency.symbol}${convertedTotal} ${activeCurrency.code}` 
                    : 'Confirm Order (COD)'}
                </span>
              )}
            </button>

            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400 font-bold text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>256-BIT SSL INTERNATIONAL MULTI-CURRENCY GATEWAY</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

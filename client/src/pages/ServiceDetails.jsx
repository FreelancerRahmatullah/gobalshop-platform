import React, { useContext, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, RefreshCw, CreditCard, ShieldCheck, Loader2, Cpu, Layers } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';
import useSeo from '../utils/useSeo';

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, products } = useContext(AppContext);
  const [loadingPkg, setLoadingPkg] = useState(null);

  const service = SERVICES_DATA.find((item) => item.id === id);

  // অ্যাডমিন প্যানেল থেকে এডিট করা টাইটেল বা বিবরণ থাকলে তা সিঙ্ক করে নেওয়া হচ্ছে
  const dbService = products.find(
    (p) => p.productType === 'Service' && service && p.title.toLowerCase().includes(service.title.split(' ')[0].toLowerCase())
  );

  // সঠিক ভেরিয়েবল (dbService এবং service) দিয়ে ডাইনামিক SEO সেট করা হলো
  useSeo({
    title: dbService?.title || service?.title || 'Service Details',
    description: (dbService?.description || service?.fullOverview || 'Professional engineering service from GobalShop.com').slice(0, 155),
    canonicalPath: `/services/${id}`
  });

  if (!service) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Service Not Found</h2>
        <Link to="/services" className="text-primary font-bold underline">Back to All Services</Link>
      </div>
    );
  }

  const handleDirectCardPayment = async (pkg, index) => {
    if (!user) {
      alert('Please login first to proceed with secure card payment.');
      return navigate('/login');
    }

    setLoadingPkg(index);
    try {
      const { data } = await API.post('/payments/sslcommerz-init', {
        packageName: pkg.name,
        serviceTitle: dbService?.title || service.title,
        amount: pkg.price
      });

      if (data.url) {
        window.location.replace(data.url);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Payment gateway initialization failed.');
    } finally {
      setLoadingPkg(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <Link to="/services" className="inline-flex items-center text-sm font-bold text-slate-600 hover:text-primary transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Services
      </Link>

      {/* ১. সার্ভিসের পূর্ণাঙ্গ বিবরণ (Full Service Details Box) */}
      <div className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-10 shadow-xs space-y-8">
        <div className="space-y-4">
          <span className="inline-block bg-emerald-50 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-emerald-200">
            {dbService?.brand || service.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {dbService?.title || service.title}
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            {dbService?.description || service.fullOverview}
          </p>
        </div>

        {/* প্রযুক্তি এবং কাজের ধাপ (Technologies & Work Process) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center">
              <Cpu className="w-4 h-4 text-primary mr-2" /> Technologies & Stack Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech, i) => (
                <span key={i} className="bg-slate-100 text-slate-800 text-xs font-bold px-3 py-1.5 rounded-lg">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center">
              <Layers className="w-4 h-4 text-primary mr-2" /> Our Step-by-Step Workflow
            </h3>
            <ul className="space-y-2">
              {service.process.map((step, i) => (
                <li key={i} className="text-xs font-bold text-slate-600 flex items-center">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-primary flex items-center justify-center text-[10px] font-black mr-2.5 shrink-0">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ২. ৩টি প্রাইসিং প্যাকেজ (Pricing Tiers) */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-slate-900">Choose Your Service Package</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {service.packages.map((pkg, index) => (
            <div 
              key={index} 
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                pkg.popular 
                  ? 'bg-slate-900 text-white shadow-xl ring-4 ring-primary/30 scale-[1.02]' 
                  : 'bg-white text-slate-900 border border-slate-100 shadow-xs'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 right-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3.5 py-1 rounded-full shadow-md">
                  Best Value
                </span>
              )}

              <div>
                <h3 className={`text-lg font-extrabold mb-2 ${pkg.popular ? 'text-emerald-400' : 'text-slate-800'}`}>
                  {pkg.name}
                </h3>
                <div className="flex items-baseline space-x-1 my-4">
                  <span className="text-4xl font-black">${pkg.price}</span>
                  <span className={`text-xs font-semibold ${pkg.popular ? 'text-slate-400' : 'text-slate-500'}`}>/ project</span>
                </div>

                <div className={`flex items-center space-x-4 text-xs font-bold py-3 border-y mb-6 ${pkg.popular ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-600'}`}>
                  <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-primary" /> {pkg.delivery}</span>
                  <span className="flex items-center"><RefreshCw className="w-3.5 h-3.5 mr-1 text-primary" /> {pkg.revisions}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className={pkg.popular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleDirectCardPayment(pkg, index)}
                disabled={loadingPkg === index}
                className={`w-full py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-60 ${
                  pkg.popular 
                    ? 'bg-primary hover:bg-emerald-600 text-white shadow-lg' 
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {loadingPkg === index ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting to SSLCommerz...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Order & Pay via SSLCommerz</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Guarantee Footer */}
      <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">100% Source Code & Milestone Protection</h4>
            <p className="text-xs text-slate-600">Full ownership handover upon completion with dedicated engineering support.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

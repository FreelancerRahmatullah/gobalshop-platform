import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowRight } from 'lucide-react';
import { AppContext } from '../../context/AppContext';
import { DEFAULT_SERVICE_ITEMS } from '../../data/defaultServices';

export default function HomeServicesSection() {
  const { products } = useContext(AppContext);
  const homeGridBg = JSON.parse(localStorage.getItem('siteBanners') || '{}').homeGrid;

  const dbServices = products.filter((p) => p.productType === 'Service');
  const rawServices = dbServices.length > 0 ? dbServices : DEFAULT_SERVICE_ITEMS;

  // ফুটারের সিরিয়াল অনুযায়ী সাজানো হচ্ছে (1. MERN -> 2. App -> 3. Management -> 4. SEO)
  const getOrderRank = (title) => {
    const t = (title || '').toLowerCase();
    if (t.includes('mern') || t.includes('website development')) return 1;
    if (t.includes('app')) return 2;
    if (t.includes('management') || t.includes('maintenance')) return 3;
    if (t.includes('seo') || t.includes('domain')) return 4;
    return 5;
  };

  const servicesList = [...rawServices].sort((a, b) => getOrderRank(a.title) - getOrderRank(b.title));

  const getPackageSlug = (title) => {
    const t = (title || '').toLowerCase();
    if (t.includes('app')) return 'app-dev';
    if (t.includes('management') || t.includes('maintenance')) return 'web-management';
    if (t.includes('seo') || t.includes('domain')) return 'seo-server';
    return 'mern-web';
  };

  return (
    <section
      className="rounded-3xl p-6 sm:p-10 border border-slate-200/80 bg-slate-100/70 space-y-8"
      style={
        homeGridBg
          ? {
              backgroundImage: `linear-gradient(rgba(248, 250, 252, 0.88), rgba(248, 250, 252, 0.88)), url(${homeGridBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-primary">What We Build & Manage</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Core Web & App Development Services
          </h2>
        </div>
        <Link to="/services" className="text-xs font-bold text-slate-800 hover:text-primary inline-flex items-center">
          View All Packages <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {servicesList.map((srv, idx) => (
          <div key={srv._id || idx} className="bg-white rounded-2xl border border-slate-100 p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Code2 className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-slate-900 text-white px-3 py-1 rounded-full">
                  {srv.brand || 'Verified Service'}
                </span>
              </div>

              <Link to={`/services/${getPackageSlug(srv.title)}`}>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-primary transition-colors">
                  {srv.title}
                </h3>
              </Link>
              <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{srv.description}</p>
            </div>

            <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Starting From</span>
                <span className="text-2xl font-black text-slate-950">${Number(srv.price).toFixed(2)}</span>
              </div>
              <Link
                to={`/services/${getPackageSlug(srv.title)}`}
                className="bg-slate-900 hover:bg-primary text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center space-x-1.5 transition-colors"
              >
                <span>Select Package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

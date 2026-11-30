import React, { useState } from 'react';
import { Terminal, CheckCircle } from 'lucide-react';

const DEFAULT_TECH_CARD = {
  statusText: 'Available for Projects',
  techList: 'React.js, Next.js, Node.js, Express, MongoDB, React Native, Flutter, Tailwind CSS, AWS / VPS, SSLCommerz & Stripe',
  stat1Val: '120+',
  stat1Label: 'Projects Built',
  stat2Val: '99.9%',
  stat2Label: 'Uptime SLA',
  stat3Val: '5.0★',
  stat3Label: 'Client Rating',
  stat4Val: '15K+',
  stat4Label: 'Global Users',
  stat5Val: '< 15m',
  stat5Label: 'Response Time',
  stat6Val: '99%',
  stat6Label: 'Satisfied Users',
  stat7Val: '8 Live',
  stat7Label: 'Active Projects',
  btnText: 'Book Free 15-Min Consultation',
  whatsappLink: 'https://wa.me! I want a free technical consultation for my project.'
};

export default function AdminTechCardForm() {
  const [techCard, setTechCard] = useState(() => ({
    ...DEFAULT_TECH_CARD,
    ...JSON.parse(localStorage.getItem('heroTechCard') || '{}')
  }));

  const handleSaveTechCard = (e) => {
    e.preventDefault();
    localStorage.setItem('heroTechCard', JSON.stringify(techCard));
    alert('✅ Core Tech Stack Card & all 7 metrics saved!');
  };

  const statBoxes = [
    { id: 1, title: '1. Projects Built', valKey: 'stat1Val', lblKey: 'stat1Label' },
    { id: 2, title: '2. Uptime SLA', valKey: 'stat2Val', lblKey: 'stat2Label' },
    { id: 3, title: '3. Client Rating', valKey: 'stat3Val', lblKey: 'stat3Label' },
    { id: 4, title: '4. Global Users', valKey: 'stat4Val', lblKey: 'stat4Label' },
    { id: 5, title: '5. Response Time', valKey: 'stat5Val', lblKey: 'stat5Label' },
    { id: 6, title: '6. Satisfied Users', valKey: 'stat6Val', lblKey: 'stat6Label' },
    { id: 7, title: '7. Active Projects (চলমান কাজ)', valKey: 'stat7Val', lblKey: 'stat7Label' }
  ];

  return (
    <form onSubmit={handleSaveTechCard} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-5">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center">
          <Terminal className="w-4 h-4 text-primary mr-2" /> Core Tech Stack & Metrics Card Settings
        </h3>
        <span className="text-xs text-slate-400">Controls the right-side card on Home Hero</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Availability Badge</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-bold" value={techCard.statusText} onChange={e => setTechCard({ ...techCard, statusText: e.target.value })} />
        </div>
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">CTA Button Text</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-bold" value={techCard.btnText} onChange={e => setTechCard({ ...techCard, btnText: e.target.value })} />
        </div>
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Consultation Link (WhatsApp/URL)</label>
          <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs" value={techCard.whatsappLink} onChange={e => setTechCard({ ...techCard, whatsappLink: e.target.value })} />
        </div>
      </div>

      <div>
        <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Tech Stack Skills (Comma Separated)</label>
        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-medium" value={techCard.techList} onChange={e => setTechCard({ ...techCard, techList: e.target.value })} />
      </div>

      {/* ৭টি মেট্রিক্স বক্স কন্ট্রোল */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
        {statBoxes.map((box) => (
          <div key={box.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 space-y-2">
            <span className="text-[10px] font-black uppercase text-primary block">{box.title}</span>
            <input
              type="text"
              placeholder="Value"
              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold"
              value={techCard[box.valKey]}
              onChange={e => setTechCard({ ...techCard, [box.valKey]: e.target.value })}
            />
            <input
              type="text"
              placeholder="Label"
              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs"
              value={techCard[box.lblKey]}
              onChange={e => setTechCard({ ...techCard, [box.lblKey]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-2 border-t border-slate-100">
        <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-xs font-bold inline-flex items-center space-x-2 cursor-pointer transition-colors shadow-xs">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Save Tech Card Settings</span>
        </button>
      </div>
    </form>
  );
}

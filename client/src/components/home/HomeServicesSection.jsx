import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Code2 } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import * as defaultServicesModule from "../../data/defaultServices";
import { getWhatsAppUrl } from "../../utils/contactLinks";
import { WhatsAppIcon } from "../SocialIcons";

const defaultServices =
  Object.values(defaultServicesModule).find((val) => Array.isArray(val)) || [];

export default function HomeServicesSection() {
  const { products } = useContext(AppContext);

  const dbServices = Array.isArray(products)
    ? products.filter((p) => p.category === "Service" || p.isService)
    : [];
  const serviceList = (
    dbServices.length > 0 ? dbServices : defaultServices
  ).slice(0, 4);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-black uppercase tracking-widest text-primary">
            Custom Software Engineering
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Enterprise Web & App Services
          </h2>
        </div>

        <Link
          to="/services"
          className="text-xs font-black text-slate-700 hover:text-primary inline-flex items-center space-x-1.5"
        >
          <span>View All Services</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {serviceList.map((srv, idx) => {
          const serviceKey = srv.slug || srv.id || srv._id;
          const detailPath = `/services/${serviceKey}`;

          const waLink = getWhatsAppUrl(
            `Hello GobalShop.com! I am interested in your "${srv.title}" service.`,
          );

          const highlights =
            Array.isArray(srv.highlights) && srv.highlights.length > 0
              ? srv.highlights
              : [
                  "100% Custom Architecture & Source Code",
                  "International Payment & API Ready",
                  "24/7 Priority Technical Support",
                ];

          return (
            <div
              key={srv._id || srv.slug || idx}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-primary flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <span className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                    {srv.badge || "Most Popular"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-900">
                    {srv.title}
                  </h3>
                  <p className="text-xs font-black text-amber-600 mt-1">
                    Starting at $
                    {Number(srv.startingPrice || srv.price || 299).toFixed(2)}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {srv.shortDesc || srv.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {highlights.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-center text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-[11px] font-black uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors shadow-2xs"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Discuss on WhatsApp</span>
                </a>

                <Link
                  to={detailPath}
                  className="bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white text-[11px] font-black uppercase tracking-wider py-3 px-4 rounded-xl inline-flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

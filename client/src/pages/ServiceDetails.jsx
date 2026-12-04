import React, { useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { AppContext } from "../context/AppContext";
import * as defaultServicesModule from "../data/defaultServices";
import * as servicesDataModule from "../data/servicesData";
import API from "../utils/api";
import ServiceCheckoutBox from "../components/ServiceCheckoutBox";
import useSeo from "../utils/useSeo";

const defaultServices =
  Object.values(defaultServicesModule).find((val) => Array.isArray(val)) || [];
const extraServices =
  Object.values(servicesDataModule).find((val) => Array.isArray(val)) || [];

export default function ServiceDetails() {
  const params = useParams();
  const routeKey = params.id || params.slug || "0";
  const navigate = useNavigate();
  const { products, user, showToast } = useContext(AppContext);

  const [selectedTier, setSelectedTier] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [projectNote, setProjectNote] = useState("");
  const [loading, setLoading] = useState(false);

  const dbServices = Array.isArray(products)
    ? products.filter((p) => p.category === "Service" || p.isService)
    : [];
  const allServices =
    dbServices.length > 0
      ? dbServices
      : defaultServices.length > 0
      ? defaultServices
      : extraServices;

  const service =
    allServices.find(
      (s) =>
        String(s.slug) === String(routeKey) ||
        String(s.id) === String(routeKey) ||
        String(s._id) === String(routeKey)
    ) ||
    allServices[Number(routeKey)] ||
    null;

  useSeo({
    title: service?.title ? `${service.title} — Service Packages` : "Enterprise Service Packages",
    description: service?.description || "Custom web and mobile engineering packages on GobalShop.com.",
    canonicalPath: `/services/${routeKey}`,
  });

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-black text-slate-900">Service Not Found</h2>
        <Link to="/services" className="inline-flex items-center space-x-2 btn-primary px-6 py-2.5 text-xs">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>
    );
  }

  const basePrice = Number(service.startingPrice || service.price || 299);
  const packages =
    Array.isArray(service.packages) && service.packages.length > 0
      ? service.packages
      : [
          {
            name: "Starter Package",
            price: basePrice,
            delivery: "5–7 Days Delivery",
            features: ["Responsive Frontend & Clean UI", "Core API & Database Setup", "14 Days Free Support"],
          },
          {
            name: "Business Pro",
            price: Math.round(basePrice * 1.8),
            delivery: "10–14 Days Delivery",
            features: ["Full-Stack Custom Architecture", "Admin & Payment Gateway", "Speed & 30 Days Support"],
          },
          {
            name: "Enterprise Scale",
            price: Math.round(basePrice * 3),
            delivery: "21–30 Days Delivery",
            features: ["Complete SaaS / Web & App", "Cloud VPS & Security Setup", "90 Days VIP Maintenance"],
          },
        ];

  const activePkg = packages[selectedTier] || packages[0];

  const handleOrderService = async () => {
    if (!user) {
      showToast?.("Please login first to order a service package.", "error");
      return navigate("/login");
    }
    if (user.isAdmin || user.isOwner) {
      return showToast?.("Staff accounts cannot place service orders.", "error");
    }

    setLoading(true);
    try {
      const { data } = await API.post("/payments/sslcommerz-init", {
        packageName: activePkg.name,
        serviceTitle: service.title,
        amount: Number(activePkg.price),
        selectedCurrency,
        shippingAddress: projectNote.trim() || "Custom Service Order",
        orderItems: [
          {
            title: `${service.title} (${activePkg.name})`,
            qty: 1,
            price: Number(activePkg.price),
            image: service.image || "/logo.png",
          },
        ],
      });

      if (data?.url) window.location.replace(data.url);
    } catch (error) {
      showToast?.(error.response?.data?.message || "Could not initialize payment.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-8">
      <Link to="/services" className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-primary">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Services</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          <div>
            <span className="bg-emerald-50 text-primary border border-emerald-200 text-[10px] font-black uppercase px-3 py-1 rounded-full">
              {service.badge || "Enterprise Service"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{service.title}</h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{service.description || service.shortDesc}</p>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">
              1. Choose Your Package Tier
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {packages.map((pkg, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedTier(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedTier === idx ? "bg-slate-900 text-white border-slate-900 shadow-sm" : "bg-slate-50 text-slate-800 border-slate-200 hover:border-primary"
                  }`}
                >
                  <span className="text-xs font-black block">{pkg.name}</span>
                  <span className={`text-lg font-black mt-1 block ${selectedTier === idx ? "text-emerald-400" : "text-primary"}`}>
                    ${Number(pkg.price).toFixed(2)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
              <span className="text-sm font-black text-slate-900">{activePkg.name} Deliverables</span>
              <span className="text-xs font-bold text-slate-600 inline-flex items-center">
                <Clock className="w-3.5 h-3.5 text-primary mr-1" />
                {activePkg.delivery || "7 Days Delivery"}
              </span>
            </div>

            <ul className="space-y-2">
              {(activePkg.features || []).map((feat, i) => (
                <li key={i} className="flex items-center text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-primary mr-2 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ServiceCheckoutBox
          service={service}
          activePkg={activePkg}
          selectedCurrency={selectedCurrency}
          setSelectedCurrency={setSelectedCurrency}
          projectNote={projectNote}
          setProjectNote={setProjectNote}
          loading={loading}
          onOrder={handleOrderService}
        />
      </div>
    </div>
  );
}

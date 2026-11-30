import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShoppingCart, Star } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { DEFAULT_DIGITAL_ITEMS } from "../../data/digitalData";

const FALLBACK_IMG = "https://pexels.com";

export default function HomeDigitalSection() {
  const { products, addToCart } = useContext(AppContext);
  const navigate = useNavigate();

  const homeDigitalBg = JSON.parse(localStorage.getItem('siteBanners') || '{}').homeDigital;
  const dbDigital = products.filter((p) => p.productType === "Digital");
  const digitalList = (
    dbDigital.length > 0 ? dbDigital : DEFAULT_DIGITAL_ITEMS
  ).slice(0, 3);

  return (
    <section
      className="rounded-3xl p-6 sm:p-10 border border-slate-200/80 bg-slate-50/70 space-y-6"
      style={
        homeDigitalBg
          ? {
              backgroundImage: `linear-gradient(rgba(248, 250, 252, 0.88), rgba(248, 250, 252, 0.88)), url(${homeDigitalBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-primary">
            Instant Download Store
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Featured Source Codes & UI/UX Kits
          </h2>
        </div>
        <Link
          to="/digital-products"
          className="text-xs font-bold text-slate-800 hover:text-primary inline-flex items-center"
        >
          Browse All Digital Assets <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {digitalList.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <Link
                to={`/digital-products/${item._id}`}
                className="block relative aspect-video bg-slate-100 overflow-hidden"
              >
                <img
                  src={item.image || FALLBACK_IMG}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = FALLBACK_IMG;
                  }}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">
                  {item.brand || "Digital"}
                </span>
              </Link>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-primary uppercase">
                    {item.category}
                  </span>
                  <span className="flex items-center font-bold text-slate-600">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-current mr-1" />{" "}
                    {Number(item.rating || 5.0).toFixed(1)}
                  </span>
                </div>
                <Link to={`/digital-products/${item._id}`}>
                  <h3 className="font-extrabold text-slate-900 text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                </Link>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-slate-50 flex items-center justify-between">
              <div>
                {item.originalPrice > item.price && (
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs text-slate-400 line-through">
                      ${Number(item.originalPrice).toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-600 text-[10px] font-black px-1.5 py-0.5 rounded">
                      -
                      {Math.round(
                        ((item.originalPrice - item.price) /
                          item.originalPrice) *
                          100,
                      )}
                      %
                    </span>
                  </div>
                )}
                <span className="text-xl font-black text-slate-950">
                  ${Number(item.price).toFixed(2)}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => addToCart(item)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    addToCart(item);
                    navigate("/cart");
                  }}
                  className="bg-primary hover:bg-emerald-600 text-white font-bold text-xs px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import React, { user, useEffect, useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Star, ShoppingCart, Zap, ChevronRight } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import ProductSellerBox from "../components/ProductSellerBox";
import ProductDescriptionBox from "../components/ProductDescriptionBox";
import ProductReviews from "../components/ProductReviews";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(AppContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAction = (goToCart) => {
    for (let i = 0; i < qty; i++) addToCart(product);
    if (goToCart) navigate("/cart");
  };

  if (loading)
    return (
      <div className="text-center py-24 font-bold text-slate-500">
        Loading product...
      </div>
    );
  if (!product)
    return (
      <div className="text-center py-24 text-red-500 font-bold">
        Product not found.
      </div>
    );

  return (
    <div className="bg-slate-100/70 min-h-screen pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
          <Link to="/" className="hover:text-primary font-medium">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-primary font-semibold">{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 truncate max-w-xs">
            {product.title}
          </span>
        </nav>
        {/* ৩-কলাম প্রোডাক্ট কার্ড */}
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* বাম কলাম: ছবি */}
          <div className="lg:col-span-4 space-y-3">
            <div className="border border-slate-100 rounded-lg overflow-hidden aspect-square">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <img
                  key={i}
                  src={product.image}
                  alt=""
                  className={`border rounded-md aspect-square object-cover ${i === 0 ? "border-primary" : "opacity-60"}`}
                />
              ))}
            </div>
          </div>

          {/* মাঝের কলাম: দাম ও বাটন */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {product.title}
              </h1>
              <p>
                <span className="text-slate-500">
                  Brand:{" "}
                  <strong className="text-slate-800">
                    {product.brand || "Official"}
                  </strong>
                </span>
              </p>
              <div className="flex items-center gap-3 text-xs">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-primary font-semibold">
                  148 Verified Ratings
                </span>
              </div>

              <div className="py-2 border-y border-slate-100">
                <div className="text-3xl font-black text-[#f85606]">
                  ${Number(product.price).toFixed(2)}
                </div>
                {product.originalPrice &&
                  Number(product.originalPrice) > Number(product.price) && (
                    <div className="text-xs mt-1 flex items-center space-x-2">
                      <span className="line-through text-slate-400">
                        ${Number(product.originalPrice).toFixed(2)}
                      </span>
                      <span className="bg-orange-100 text-[#f85606] font-bold px-1.5 py-0.5 rounded">
                        -
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100,
                        )}
                        % OFF
                      </span>
                    </div>
                  )}
              </div>
              <div className="flex items-center space-x-6 pt-2">
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Quantity
                </span>
                <div className="flex items-center border border-slate-200 rounded-md bg-slate-50">
                  <button
                    onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                    className="px-3 py-1 font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-sm font-bold bg-white">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-1 font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4">
              {/* অ্যাডমিন হলে বাটনগুলোর বদলে সতর্কবার্তা দেখাবে */}
              {user?.isAdmin ? (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold p-4 rounded-lg text-center mt-4">
                  🛡️ You are logged in as an Admin. Only customer accounts can
                  place orders.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <button
                    onClick={() => handleAction(true)}
                    className="bg-[#2abbe8] hover:bg-[#1fa8d4] text-white font-bold py-3.5 rounded-md text-sm cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Zap className="w-4 h-4" /> <span>Buy Now</span>
                  </button>
                  <button
                    onClick={() => handleAction(false)}
                    className="bg-[#f85606] hover:bg-[#e04b00] text-white font-bold py-3.5 rounded-md text-sm cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />{" "}
                    <span>Add to Cart</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ডান কলাম: সেলার বক্স */}
          <ProductSellerBox />
        </div>
        {/* নিচের ডেসক্রিপশন ও সার্টিফিকেট */}
        <ProductDescriptionBox product={product} />
        {/* কাস্টমার রিভিউ ও কমেন্ট সেকশন */}
        {product && (
          <ProductReviews
            product={product}
            onReviewAdded={() => window.location.reload()}
          />
        )}
      </div>
    </div>
  );
}

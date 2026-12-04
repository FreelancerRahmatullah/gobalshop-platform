import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import ProductReviews from "../components/ProductReviews";
import DigitalProductMainCard from "../components/products/DigitalProductMainCard";
import useSeo from "../utils/useSeo";

export default function DigitalProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, user, showToast } = useContext(AppContext);

  const [product, setProduct] = useState(() =>
    Array.isArray(products) ? products.find((p) => p._id === id) || null : null
  );
  const [loading, setLoading] = useState(!product);

  // নিরাপদ ডাইনামিক SEO
  useSeo({
    title: product?.title
      ? `${product.title} — Commercial Source Code`
      : "Commercial Source Code & Digital Asset Details",
    description:
      product?.description ||
      "Production-ready commercial source code and digital engineering assets on GobalShop.com.",
    canonicalPath: `/digital-products/${id}`,
  });

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        if (data) setProduct(data);
      } catch (error) {
        console.error("Failed to fetch digital product:", error);
      } finally {
        setLoading(false);
      }
    };

    if (Array.isArray(products) && products.length > 0) {
      const found = products.find((p) => p._id === id);
      if (found) {
        setProduct(found);
        setLoading(false);
        return;
      }
    }
    fetchSingleProduct();
  }, [id, products]);

  const handleAddToCart = () => {
    if (!product) return;
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(product);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (user?.isAdmin || user?.isOwner) {
      return showToast?.("Staff accounts cannot place orders.", "error");
    }
    addToCart(product);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-sm font-bold text-slate-400">
        Loading digital asset details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-black text-slate-800">Digital Product Not Found</h2>
        <Link to="/digital-products" className="inline-flex items-center space-x-2 btn-primary px-6 py-2.5 text-xs">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Digital Products</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-10">
      <Link
        to="/digital-products"
        className="inline-flex items-center space-x-2 text-xs font-bold text-slate-600 hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Digital Products</span>
      </Link>

      <DigitalProductMainCard
        product={product}
        onBuyNow={handleBuyNow}
        onAddToCart={handleAddToCart}
      />

      <ProductReviews product={product} />
    </div>
  );
}

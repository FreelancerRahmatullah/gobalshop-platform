import React, { useState, useContext } from 'react';
import { Star, MessageSquarePlus, CheckCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';

export default function ProductReviews({ product }) {
  const { user, fetchProducts } = useContext(AppContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert('Please login first to submit a review.');
    
    setSubmitting(true);
    try {
      await API.post(`/products/${product._id}/reviews`, { rating, comment });
      alert('✅ Thank you! Your verified review has been published.');
      setComment('');
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Unable to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const reviews = product?.reviews || [];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-xs space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-xl font-black text-slate-900">Verified Customer Reviews ({reviews.length})</h3>
          <p className="text-xs text-slate-500">Only customers who purchased this digital product can submit feedback.</p>
        </div>
        <div className="flex items-center space-x-1.5 bg-amber-50 px-3.5 py-2 rounded-xl border border-amber-200">
          <Star className="w-5 h-5 text-amber-400 fill-current" />
          <span className="font-black text-slate-900">{Number(product?.rating || 5.0).toFixed(1)} / 5.0</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* বাম পাশে: রিভিউ লেখার ফর্ম */}
        <form onSubmit={handleReviewSubmit} className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-4 h-fit">
          <h4 className="text-sm font-black text-slate-800 flex items-center">
            <MessageSquarePlus className="w-4 h-4 text-primary mr-2" /> Write a Buyer Review
          </h4>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Select Star Rating</label>
            <select 
              value={rating} 
              onChange={(e) => setRating(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
            >
              <option value="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
              <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
              <option value="3">⭐⭐⭐ (3 - Average)</option>
              <option value="2">⭐⭐ (2 - Fair)</option>
              <option value="1">⭐ (1 - Poor)</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Your Experience</label>
            <textarea
              required
              rows="3"
              placeholder="Share your feedback about the code quality, files, or support..."
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className="w-full btn-primary py-3 text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Verified Review'}
          </button>
        </form>

        {/* ডান পাশে: কাস্টমারদের রিভিউ তালিকা */}
        <div className="lg:col-span-7 space-y-4">
          {reviews.length === 0 ? (
            <div className="text-center py-12 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
              No reviews yet. Be the first buyer to review this digital asset!
            </div>
          ) : (
            reviews.map((rev) => (
              <div key={rev._id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-slate-900">{rev.name}</span>
                    <span className="inline-flex items-center text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3 mr-1" /> Verified Buyer
                    </span>
                  </div>
                  <div className="flex text-amber-400 text-xs">
                    {'★'.repeat(rev.rating)}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

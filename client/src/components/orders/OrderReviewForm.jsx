import React, { useState, useContext } from 'react';
import { MessageSquarePlus } from 'lucide-react';
import { AppContext } from '../../context/AppContext';
import API from '../../utils/api';

export default function OrderReviewForm({ reviewingItem, onClose }) {
  const { fetchProducts } = useContext(AppContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await API.post(`/products/${reviewingItem.productId}/reviews`, {
        rating: Number(rating),
        comment
      });
      alert('✅ Thank you! Your review is now live on the product page.');
      fetchProducts();
      onClose();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Unable to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-black text-slate-800 flex items-center">
          <MessageSquarePlus className="w-4 h-4 text-amber-600 mr-1.5" />
          Reviewing: {reviewingItem.title}
        </h4>
        <button type="button" onClick={onClose} className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer">
          Close
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800"
        >
          <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
          <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
          <option value="3">⭐⭐⭐ (3 Stars)</option>
          <option value="2">⭐⭐ (2 Stars)</option>
          <option value="1">⭐ (1 Star)</option>
        </select>

        <input
          type="text"
          required
          placeholder="Write your honest feedback here..."
          className="sm:col-span-2 bg-white border border-slate-200 rounded-xl p-2.5 text-xs"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer">
          {submitting ? 'Publishing...' : 'Publish Review'}
        </button>
      </div>
    </form>
  );
}

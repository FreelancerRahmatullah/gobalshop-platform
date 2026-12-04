import React, { useState, useContext } from 'react';
import { Star, Send, X } from 'lucide-react';
import API from '../../utils/api';
import { AppContext } from '../../context/AppContext';

export default function OrderReviewForm({ order, item, onSuccess, onClose }) {
  const { showToast } = useContext(AppContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // নিরাপদভাবে টার্গেট আইটেম বের করা হচ্ছে (item না থাকলে প্রথম অর্ডার আইটেম নেবে)
  const targetItem = item || order?.orderItems?.[0] || { title: 'Digital Service' };
  const productId = targetItem.product || targetItem._id;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      return showToast?.('Please write a short review comment.', 'error');
    }

    setSubmitting(true);
    try {
      await API.post(`/products/${productId}/reviews`, {
        rating,
        comment: comment.trim(),
        orderId: order?._id,
        productTitle: targetItem.title,
      });

      setComment('');
      if (onSuccess) onSuccess();
    } catch (error) {
      showToast?.(
        error.response?.data?.message || 'Could not submit review.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block">
            Verified Buyer Feedback
          </span>
          <h4 className="text-xs sm:text-sm font-black text-slate-900 mt-0.5">
            Rate: {targetItem.title}
          </h4>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ৫-স্টার রেটিং সিলেক্টর */}
      <div className="flex items-center space-x-1.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className="cursor-pointer transition-transform hover:scale-110"
          >
            <Star
              className={`w-6 h-6 ${
                star <= rating
                  ? 'text-amber-500 fill-amber-500'
                  : 'text-slate-300'
              }`}
            />
          </button>
        ))}
        <span className="text-xs font-black text-slate-700 ml-2">
          ({rating}.0 / 5.0)
        </span>
      </div>

      {/* রিভিউ কমেন্ট বক্স */}
      <textarea
        rows="3"
        required
        placeholder="Share your experience with the delivery quality, code cleanliness, and support..."
        className="w-full bg-white border border-amber-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-hidden focus:border-amber-500"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        type="submit"
        disabled={submitting}
        className="bg-slate-900 hover:bg-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors disabled:opacity-50"
      >
        <Send className="w-3.5 h-3.5" />
        <span>{submitting ? 'Publishing...' : 'Publish Verified Review'}</span>
      </button>
    </form>
  );
}

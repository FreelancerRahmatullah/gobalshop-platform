import React, { useContext } from 'react';
import { Trash2, MessageSquareWarning, Star } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import API from '../utils/api';

export default function AdminReviews() {
  const { products, fetchProducts } = useContext(AppContext);

  const allReviews = (products || []).flatMap((prod) =>
    (prod.reviews || []).map((rev) => ({
      ...rev,
      productId: prod._id,
      productTitle: prod.title
    }))
  );

  const handleDeleteReview = async (productId, reviewId) => {
    if (!window.confirm('Are you sure you want to permanently remove this comment?')) return;
    try {
      await API.delete(`/products/${productId}/reviews/${reviewId}`);
      alert('✅ Review removed successfully!');
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || '❌ Failed to delete review.');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800 flex items-center">
          <MessageSquareWarning className="w-5 h-5 text-primary mr-2" /> Customer Reviews Moderation ({allReviews.length})
        </h2>
      </div>

      {allReviews.length === 0 ? (
        <div className="p-12 text-center text-sm text-slate-400">
          No customer reviews submitted yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {allReviews.map((rev) => (
            <div key={rev._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm text-slate-900">{rev.name}</span>
                  <span className="text-amber-400 text-xs flex items-center font-bold">
                    <Star className="w-3.5 h-3.5 fill-current mr-0.5" /> {rev.rating}.0
                  </span>
                  <span className="text-[11px] text-primary font-bold">on {rev.productTitle}</span>
                </div>
                <p className="text-xs text-slate-600">{rev.comment}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteReview(rev.productId, rev._id)}
                className="bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Comment</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

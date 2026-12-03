import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import API from '../../utils/api';

export default function HelplineRatingModal({ adminName, onClose }) {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await API.post('/chat/rate-support', { adminName, rating, feedback });
      alert('✅ Thank you! Your feedback has been sent to the Site Owner.');
      onClose();
    } catch (error) {
      alert('Failed to submit rating.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-amber-50 border-b border-amber-200 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black text-slate-900">
          Rate Support by <span className="text-primary">{adminName}</span>
        </span>
        <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => setRating(num)}
            className="cursor-pointer focus:outline-hidden"
          >
            <Star className={`w-5 h-5 ${num <= rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
          </button>
        ))}
        <span className="text-[11px] font-bold text-slate-600 ml-2">({rating}/5)</span>
      </div>

      <input
        type="text"
        placeholder="Any issue or comment about this admin's service?"
        className="w-full bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-slate-900 hover:bg-primary text-white text-[11px] font-bold py-2 rounded-xl cursor-pointer transition-colors"
      >
        {submitting ? 'Submitting...' : 'Submit Service Rating'}
      </button>
    </form>
  );
}

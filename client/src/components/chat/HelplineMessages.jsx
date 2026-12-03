import React, { useState, useEffect, useRef } from 'react';
import { FileText } from 'lucide-react';

export default function HelplineMessages({
  user,
  messages = [],
  isOpen,
  hasRated = false,
  onSubmitRating,
}) {
  const boxRef = useRef(null);
  const [selectedStar, setSelectedStar] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight;
    }
  }, [messages.length, isOpen]);

  return (
    <div ref={boxRef} className="p-4 h-72 overflow-y-auto space-y-3 bg-slate-50/70">
      <div className="bg-white border border-slate-200/80 p-3 rounded-2xl rounded-tl-none text-xs text-slate-700 shadow-2xs">
        👋 Hello <strong>{user?.name || 'Customer'}</strong>! Welcome to GobalShop.com Helpline. How can we help you today?
      </div>

      {messages.map((m, index) => (
        <div
          key={m._id || index}
          className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
        >
          {m.isRatingRequest ? (
            <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 text-slate-900 space-y-2 max-w-[88%] shadow-2xs">
              <p className="text-[11px] font-black text-amber-900">
                ⭐ {m.adminName || 'Support Team'} requested your feedback:
              </p>

              {hasRated ? (
                <p className="text-xs font-bold text-emerald-700">
                  ✅ Thank you! Your rating has been recorded.
                </p>
              ) : (
                <div className="space-y-2">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedStar(star)}
                        className="text-lg cursor-pointer transition-transform hover:scale-110"
                      >
                        {star <= selectedStar ? '⭐' : '☆'}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Optional feedback..."
                    className="w-full bg-white border border-amber-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-400"
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (onSubmitRating) {
                        onSubmitRating(m.adminName, selectedStar, feedbackText);
                        setFeedbackText('');
                      }
                    }}
                    className="w-full bg-slate-900 hover:bg-primary text-white text-[11px] font-bold py-1.5 rounded-lg cursor-pointer transition-colors"
                  >
                    Submit Rating
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs space-y-2 ${
                m.sender === 'user'
                  ? 'bg-primary text-white rounded-br-none font-medium'
                  : 'bg-slate-900 text-white rounded-bl-none'
              }`}
            >
              {m.attachment &&
                (m.attachment.startsWith('data:image/') ? (
                  <img
                    src={m.attachment}
                    alt="Uploaded"
                    className="max-h-40 rounded-xl border border-white/20 object-cover"
                  />
                ) : (
                  <div className="flex items-center space-x-1.5 bg-white/10 p-2 rounded-lg text-[11px]">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="truncate">{m.attachmentName || 'Attached File'}</span>
                  </div>
                ))}
              {m.text && <p className="leading-relaxed">{m.text}</p>}
            </div>
          )}

          <span className="text-[9px] text-slate-400 mt-1 px-1 font-semibold">
            {m.sender === 'admin' ? `${m.adminName || 'Support Agent'} (Admin)` : 'You'} •{' '}
            {m.createdAt
              ? new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              : 'Just now'}
          </span>
        </div>
      ))}
    </div>
  );
}

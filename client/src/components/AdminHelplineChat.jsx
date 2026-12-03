import React, { useState, useEffect } from 'react';
import { Headset, Star, Lock, Archive } from 'lucide-react';
import API from '../utils/api';
import AdminChatThreadView from './chat/AdminChatThreadView';
import AdminChatReplyBar from './chat/AdminChatReplyBar';

export default function AdminHelplineChat() {
  const [allMessages, setAllMessages] = useState([]);
  const [recentRatings, setRecentRatings] = useState([]);
  const [viewMode, setViewMode] = useState('active'); // 'active' অথবা 'closed'
  const [selectedUserId, setSelectedUserId] = useState(null);

  const loadAllChats = async () => {
    try {
      const [chatRes, ratingRes] = await Promise.all([
        API.get('/chat/admin/all'),
        API.get('/chat/support-ratings')
      ]);
      setAllMessages(Array.isArray(chatRes.data) ? chatRes.data : []);
      setRecentRatings(Array.isArray(ratingRes.data) ? ratingRes.data : []);
    } catch (error) {
      console.error('Admin chat load error:', error);
    }
  };

  useEffect(() => {
    loadAllChats();
    const interval = setInterval(loadAllChats, 3000);
    return () => clearInterval(interval);
  }, []);

  // Active (isClosed: false) এবং Closed Archive (isClosed: true) মেসেজ আলাদা করা হচ্ছে
  const filteredMsgs = allMessages.filter((m) =>
    viewMode === 'closed' ? m.isClosed === true : !m.isClosed
  );

  const threadsMap = {};
  filteredMsgs.forEach((m) => {
    const uid = String(m.user);
    if (!threadsMap[uid]) {
      threadsMap[uid] = {
        userId: uid,
        userName: m.userName,
        userEmail: m.userEmail,
        messages: []
      };
    }
    threadsMap[uid].messages.push(m);
  });

  const threads = Object.values(threadsMap);
  const activeThread = threads.find((t) => t.userId === selectedUserId) || threads[0] || null;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[500px]">
        
        {/* বাম পাশে: Active বনাম Closed Archive সুইচার ও তালিকা */}
        <div className="border-r border-slate-100 bg-slate-50/50 flex flex-col">
          <div className="p-3 border-b border-slate-100 grid grid-cols-2 gap-1.5 bg-white">
            <button
              type="button"
              onClick={() => { setViewMode('active'); setSelectedUserId(null); }}
              className={`py-2 px-2.5 rounded-xl text-[11px] font-black flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                viewMode === 'active' ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Headset className="w-3.5 h-3.5 text-emerald-400" />
              <span>Active Live</span>
            </button>

            <button
              type="button"
              onClick={() => { setViewMode('closed'); setSelectedUserId(null); }}
              className={`py-2 px-2.5 rounded-xl text-[11px] font-black flex items-center justify-center space-x-1 cursor-pointer transition-all ${
                viewMode === 'closed' ? 'bg-slate-900 text-white shadow-2xs' : 'bg-slate-100 text-slate-500 hover:text-slate-800'
              }`}
            >
              <Archive className="w-3.5 h-3.5 text-amber-400" />
              <span>Closed (24h)</span>
            </button>
          </div>

          {threads.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400 my-auto">
              {viewMode === 'active' ? 'No active customer chats right now.' : 'No closed chat history in the last 24h.'}
            </div>
          ) : (
            <div className="divide-y divide-slate-100 overflow-y-auto">
              {threads.map((t) => {
                const lastMsg = t.messages?.[t.messages.length - 1];
                const isSelected = activeThread?.userId === t.userId;
                return (
                  <button
                    key={t.userId}
                    type="button"
                    onClick={() => setSelectedUserId(t.userId)}
                    className={`w-full p-4 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-emerald-50/80 border-l-4 border-primary' : 'hover:bg-white'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-900 flex items-center justify-between">
                      <span>{t.userName}</span>
                      {lastMsg?.createdAt && (
                        <span className="text-[10px] text-slate-400">
                          {new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-1">
                      {lastMsg?.attachment ? `📎 ${lastMsg.attachmentName || 'File'}` : lastMsg?.text}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ডান পাশে: চ্যাট ভিউ ও কন্ডিশনাল রিপ্লাই বক্স */}
        <div className="md:col-span-2 flex flex-col justify-between">
          {!activeThread ? (
            <div className="flex-grow flex items-center justify-center text-xs text-slate-400 p-10">
              {viewMode === 'active' ? 'Waiting for new customer messages...' : 'Select a closed session to view 24h history.'}
            </div>
          ) : (
            <>
              <AdminChatThreadView activeThread={activeThread} />

              {viewMode === 'closed' ? (
                <div className="p-4 border-t border-slate-100 bg-slate-100/80 text-center text-xs font-bold text-slate-600 flex items-center justify-center space-x-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span>Session Closed by Customer • Read-Only Archive (Auto-deletes after 24h)</span>
                </div>
              ) : (
                <AdminChatReplyBar activeThread={activeThread} onReplySent={loadAllChats} />
              )}
            </>
          )}
        </div>
      </div>

      {/* নিচে: কাস্টমারদের দেওয়া লাইভ রেটিং ও ফিডব্যাক */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-900 flex items-center">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500 mr-2" />
            Live Helpline Ratings & Feedback ({recentRatings.length})
          </h3>
          <span className="text-[11px] text-slate-400 font-bold">Permanent Audit Log</span>
        </div>

        {recentRatings.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No ratings submitted yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentRatings.map((r) => (
              <div
                key={r._id}
                className={`p-4 rounded-2xl border space-y-2 ${
                  r.rating <= 2 ? 'bg-red-50/70 border-red-200' : 'bg-slate-50/80 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-600">
                    {'⭐'.repeat(r.rating)} ({r.rating}/5)
                  </span>
                  {r.isAutoRated ? (
                    <span className="bg-slate-200 text-slate-700 text-[10px] font-black px-2 py-0.5 rounded-full">
                      🤖 Auto Rating
                    </span>
                  ) : (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                      👤 {r.userName}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-700 font-medium">
                  "{r.feedback || 'No comment provided'}"
                </p>

                <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200/60 flex justify-between">
                  <span>Agent: <strong>{r.adminName}</strong></span>
                  <span>{new Date(r.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

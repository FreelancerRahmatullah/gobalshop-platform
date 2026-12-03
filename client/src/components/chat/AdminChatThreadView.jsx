import React, { useEffect, useRef } from 'react';
import { User, FileText } from 'lucide-react';

export default function AdminChatThreadView({ activeThread }) {
  const containerRef = useRef(null);
  const msgCount = activeThread?.messages?.length || 0;

  // শুধুমাত্র নতুন মেসেজ এলে চ্যাট বক্সের ভেতরে স্ক্রল হবে, পুরো পেজ স্ক্রল হবে না
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [msgCount, activeThread?.userId]);

  return (
    <>
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-full bg-slate-900 text-emerald-400 flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900">{activeThread.userName}</h4>
            <span className="text-[11px] text-slate-400">{activeThread.userEmail}</span>
          </div>
        </div>
        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
          Auto-clears in 24h
        </span>
      </div>

      <div ref={containerRef} className="p-5 h-80 overflow-y-auto space-y-3 bg-slate-50/40">
        {(activeThread.messages || []).map((m) => (
          <div key={m._id} className={`flex flex-col ${m.sender === 'admin' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-xs space-y-2 ${
                m.sender === 'admin'
                  ? 'bg-slate-900 text-white rounded-br-none'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-2xs'
              }`}
            >
              {m.attachment && (
                m.attachment.startsWith('data:image/') ? (
                  <img src={m.attachment} alt="Attachment" className="max-h-44 rounded-xl border border-slate-200 object-cover" />
                ) : (
                  <a href={m.attachment} download={m.attachmentName || 'file'} className="flex items-center space-x-1.5 underline font-bold text-[11px]">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>Download: {m.attachmentName || 'Attachment'}</span>
                  </a>
                )
              )}
              {m.text && <p>{m.text}</p>}
            </div>
            <span className="text-[9px] text-slate-400 mt-1">
              {m.sender === 'admin' ? `${m.adminName || 'Admin'} (Admin)` : activeThread.userName} • {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

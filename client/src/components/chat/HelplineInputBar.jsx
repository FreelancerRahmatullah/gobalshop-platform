import React, { useState } from 'react';
import { Send, Smile, Paperclip } from 'lucide-react';
import API from '../../utils/api';

const QUICK_EMOJIS = ['😊', '👍', '🙏', '❤️', '🔥', '✅', '😂', '😍', '🤝', '💻', '🚀', '💯'];

export default function HelplineInputBar({ onNewMessage }) {
  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [sending, setSending] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setAttachment({ data: reader.result, name: file.name });
    reader.readAsDataURL(file);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if ((!text.trim() && !attachment) || sending) return;
    setSending(true);
    try {
      const { data } = await API.post('/chat/send', {
        text,
        attachment: attachment?.data || '',
        attachmentName: attachment?.name || '',
      });
      onNewMessage(data);
      setText('');
      setAttachment(null);
      setShowEmoji(false);
    } catch (error) {
      alert('Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {attachment && (
        <div className="px-3 py-2 bg-emerald-50 border-t border-emerald-200 flex items-center justify-between text-[11px] font-bold text-emerald-900">
          <span className="truncate max-w-[230px]">📎 {attachment.name}</span>
          <button type="button" onClick={() => setAttachment(null)} className="text-red-500 hover:underline cursor-pointer">
            Remove
          </button>
        </div>
      )}

      {showEmoji && (
        <div className="px-3 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
          {QUICK_EMOJIS.map((em) => (
            <button key={em} type="button" onClick={() => setText((prev) => prev + em)} className="text-base hover:bg-slate-100 p-1 rounded-lg cursor-pointer">
              {em}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-1.5">
        <button type="button" onClick={() => setShowEmoji(!showEmoji)} className="p-2 text-slate-400 hover:text-amber-500 cursor-pointer shrink-0">
          <Smile className="w-4 h-4" />
        </button>

        <label className="p-2 text-slate-400 hover:text-primary cursor-pointer shrink-0">
          <Paperclip className="w-4 h-4" />
          <input type="file" accept="image/*,.pdf,.zip,.doc,.docx" onChange={handleFileChange} className="hidden" />
        </label>

        <input
          type="text"
          placeholder="Type a message..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:border-primary"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          type="submit"
          disabled={sending || (!text.trim() && !attachment)}
          className="bg-primary hover:bg-emerald-600 text-white p-2.5 rounded-xl cursor-pointer disabled:opacity-50 shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

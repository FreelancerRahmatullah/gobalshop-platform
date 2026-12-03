import React, { useState } from "react";
import { Send, Smile, Paperclip } from "lucide-react";
import API from "../../utils/api";

const QUICK_EMOJIS = [
  "😊",
  "👍",
  "🙏",
  "❤️",
  "🔥",
  "✅",
  "🤝",
  "💻",
  "🚀",
  "💯",
];

export default function AdminChatReplyBar({ activeThread, onReplySent }) {
  const [replyText, setReplyText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [sending, setSending] = useState(false);

  // এই চ্যাটে আগে থেকেই রেটিং রিকোয়েস্ট পাঠানো হয়েছে কি না চেক করা হচ্ছে
  const alreadyRequested = (activeThread?.messages || []).some(
    (m) => m.isRatingRequest
  );

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () =>
      setAttachment({ data: reader.result, name: file.name });
    reader.readAsDataURL(file);
  };

  const handleRequestRating = async () => {
    if (!activeThread || sending || alreadyRequested) return;
    setSending(true);
    try {
      await API.post(`/chat/admin/request-rating/${activeThread.userId}`, {
        userName: activeThread.userName,
        userEmail: activeThread.userEmail,
      });
      onReplySent();
    } catch (error) {
      alert("Failed to send rating request.");
    } finally {
      setSending(false);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if ((!replyText.trim() && !attachment) || !activeThread || sending) return;
    setSending(true);
    try {
      await API.post(`/chat/admin/reply/${activeThread.userId}`, {
        text: replyText,
        userName: activeThread.userName,
        userEmail: activeThread.userEmail,
        attachment: attachment?.data || "",
        attachmentName: attachment?.name || "",
      });
      setReplyText("");
      setAttachment(null);
      setShowEmoji(false);
      onReplySent();
    } catch (error) {
      alert("Failed to send reply.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* ফর্মের উপরে আলাদা বার হিসেবে রেটিং রিকোয়েস্ট অপশন */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-bold text-slate-500">
          Conversation finished?
        </span>
        {alreadyRequested ? (
          <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
            ✅ Rating Request Sent
          </span>
        ) : (
          <button
            type="button"
            onClick={handleRequestRating}
            disabled={sending}
            className="bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold px-3 py-1 rounded-lg inline-flex items-center space-x-1 cursor-pointer transition-colors disabled:opacity-50"
          >
            <span>⭐ Send Rating Request</span>
          </button>
        )}
      </div>

      {attachment && (
        <div className="px-4 py-2 bg-emerald-50 border-t border-emerald-200 flex items-center justify-between text-xs font-bold text-emerald-900">
          <span>📎 {attachment.name}</span>
          <button
            type="button"
            onClick={() => setAttachment(null)}
            className="text-red-500 hover:underline cursor-pointer"
          >
            Remove
          </button>
        </div>
      )}

      {showEmoji && (
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-2">
          {QUICK_EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => setReplyText((p) => p + em)}
              className="text-base hover:bg-slate-100 p-1 rounded cursor-pointer"
            >
              {em}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={handleSendReply}
        className="p-4 border-t border-slate-100 bg-white flex items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setShowEmoji(!showEmoji)}
          className="p-2 text-slate-400 hover:text-amber-500 cursor-pointer shrink-0"
        >
          <Smile className="w-4 h-4" />
        </button>

        <label className="p-2 text-slate-400 hover:text-primary cursor-pointer shrink-0">
          <Paperclip className="w-4 h-4" />
          <input
            type="file"
            accept="image/*,.pdf,.zip,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <input
          type="text"
          placeholder={`Reply to ${activeThread?.userName || "Customer"}...`}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-hidden focus:border-primary"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
        />

        <button
          type="submit"
          disabled={sending || (!replyText.trim() && !attachment)}
          className="bg-primary hover:bg-emerald-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer disabled:opacity-50 shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send Reply</span>
        </button>
      </form>
    </div>
  );
}

import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Headset, X, ShieldCheck } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import HelplineMessages from "./chat/HelplineMessages";
import HelplineInputBar from "./chat/HelplineInputBar";

export default function LiveHelplineChat() {
  const { user } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [hasRated, setHasRated] = useState(false);

  const loadMessages = async () => {
    if (!user) return;
    try {
      const { data } = await API.get("/chat/my-messages");
      setMessages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Chat fetch error:", error);
    }
  };

  useEffect(() => {
    if (isOpen && user) {
      loadMessages();
      const interval = setInterval(loadMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [isOpen, user]);

  // অ্যাডমিন পাঠানো ইনলাইন রেটিং কার্ড সাবমিট করার ফাংশন
  // অ্যাডমিন পাঠানো ইনলাইন রেটিং কার্ড সাবমিট করার পর ১.৫ সেকেন্ড পরেই অটো-ক্লোজ ও চ্যাট ক্লিয়ার হয়ে যাবে
  const handleRatingSubmit = async (adminName, rating, feedback) => {
    try {
      await API.post("/chat/rate-support", {
        adminName: adminName || "Support Team",
        rating,
        feedback,
      });
      setHasRated(true);

      // ১.৫ সেকেন্ড ধন্যবাদ মেসেজ দেখানোর পর চ্যাট অটোমেটিক ক্লোজ ও ডাটাবেস থেকে ক্লিয়ার হয়ে যাবে
      setTimeout(async () => {
        setIsOpen(false);
        setMessages([]);
        setHasRated(false);
        try {
          await API.delete("/chat/clear-my-chat", {
            data: { alreadyRated: true },
          });
        } catch (err) {
          console.error("Auto-clear error:", err);
        }
      }, 1500);
    } catch (error) {
      console.error("Failed to submit rating:", error);
      alert("❌ Failed to submit rating. Please try again.");
    }
  };

  // কাস্টমার চ্যাট ক্লোজ (X) করলে রেটিং না দেওয়া থাকলে অটো-রেটিং সেভ করে চ্যাট মুছে ফেলবে
  const handleCloseChat = async () => {
    setIsOpen(false);
    if (user && messages.length > 0) {
      const ratedStatus = hasRated;
      setMessages([]);
      setHasRated(false);

      try {
        await API.delete("/chat/clear-my-chat", {
          data: { alreadyRated: ratedStatus },
        });
      } catch (error) {
        console.error("Failed to clear chat:", error);
      }
    }
  };

  const lastAdminMsg = [...messages]
    .reverse()
    .find((m) => m.sender === "admin" && m.adminName);
  if (user?.isAdmin || user?.isOwner) return null;
  return (
    <div className="fixed bottom-6 inset-x-0 z-50 pointer-events-none px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-end">
        {isOpen && (
          <div className="pointer-events-auto mb-3 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="bg-slate-800 px-4 py-1.5 flex items-center justify-between text-[10px] font-bold text-slate-300 border-t border-slate-700/70">
                <span>Direct Owner Call / Chat:</span>
                <div className="flex items-center space-x-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline"
                  >
                    💬 WhatsApp
                  </a>
                  <span>•</span>
                  <a
                    href={getTelegramUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:underline"
                  >
                    ✈️ @rahmat597306
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center relative">
                  <Headset className="w-5 h-5" />
                  <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full absolute bottom-0 right-0 ring-2 ring-slate-900"></span>
                </div>
                <div>
                  <h4 className="text-xs font-black tracking-wide">
                    {lastAdminMsg
                      ? `${lastAdminMsg.adminName} (Support)`
                      : "GobalShop Live Helpline"}
                  </h4>
                  <span className="text-[10px] text-emerald-400 font-bold">
                    ● Live Support Session
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseChat}
                title="Close & End Chat Session"
                className="text-slate-400 hover:text-red-400 cursor-pointer p-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!user ? (
              <div className="p-8 text-center space-y-3 bg-slate-50">
                <ShieldCheck className="w-8 h-8 text-primary mx-auto" />
                <p className="text-xs font-bold text-slate-700">
                  Please login to chat live with our support helpline.
                </p>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="inline-block bg-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl"
                >
                  Login to Start Chat
                </Link>
              </div>
            ) : (
              <>
                <HelplineMessages
                  user={user}
                  messages={messages}
                  isOpen={isOpen}
                  hasRated={hasRated}
                  onSubmitRating={handleRatingSubmit}
                />
                <HelplineInputBar
                  onNewMessage={(newMsg) =>
                    setMessages((prev) => [...prev, newMsg])
                  }
                />
              </>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => (isOpen ? handleCloseChat() : setIsOpen(true))}
          className="pointer-events-auto bg-slate-900 hover:bg-primary text-white px-4 py-3 rounded-full shadow-xl border border-slate-700 flex items-center space-x-2 cursor-pointer transition-all hover:scale-105"
        >
          <Headset className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-black tracking-wide">Helpline</span>
        </button>
      </div>
    </div>
  );
}

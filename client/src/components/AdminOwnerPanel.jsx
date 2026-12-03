import React, { useState, useEffect, useContext } from "react";
import { Crown, Shield, UserMinus, UserPlus, Star, Search } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";

export default function AdminOwnerPanel() {
  const { user } = useContext(AppContext);
  const [users, setUsers] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [searchEmail, setSearchEmail] = useState("");

  const loadData = async () => {
    try {
      const [usersRes, ratingsRes] = await Promise.all([
        API.get("/users/all-kyc"),
        API.get("/chat/support-ratings"),
      ]);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
      setRatings(Array.isArray(ratingsRes.data) ? ratingsRes.data : []);
    } catch (error) {
      console.error("Owner panel load error:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleAdmin = async (targetUser) => {
    const actionText = targetUser.isAdmin
      ? "REMOVE Admin access from"
      : "MAKE ADMIN";
    if (
      !window.confirm(
        `👑 Owner Action: Are you sure you want to ${actionText} ${targetUser.name} (${targetUser.email})?`
      )
    )
      return;

    try {
      const { data } = await API.put(`/users/toggle-admin/${targetUser._id}`);
      alert(`✅ ${data.message}`);
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "❌ Action failed.");
    }
  };

  const handleToggleKycPerm = async (targetUser) => {
    try {
      const { data } = await API.put(
        `/users/toggle-kyc-permission/${targetUser._id}`
      );
      alert(`✅ ${data.message}`);
      loadData();
    } catch (error) {
      alert(error.response?.data?.message || "❌ Failed to update permission.");
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(searchEmail.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchEmail.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* ১. লাইভ হেল্পলাইন সাপোর্ট রেটিং ও অভিযোগ পর্যবেক্ষণ */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
        <h2 className="text-lg font-black text-slate-900 flex items-center">
          <Star className="w-5 h-5 text-amber-500 fill-amber-500 mr-2" />
          Live Helpline Service Ratings & Issue Monitor ({ratings.length})
        </h2>

        {ratings.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            No helpline service ratings submitted yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ratings.map((r) => (
              <div
                key={r._id}
                className={`p-4 rounded-2xl border ${
                  r.rating <= 2
                    ? "bg-red-50/60 border-red-200"
                    : "bg-slate-50 border-slate-200/70"
                } space-y-2`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-900">
                    Handled by:{" "}
                    <span className="text-primary">{r.adminName}</span>
                  </span>

                  {/* সঠিক জায়গায় Auto/Customer Rated ব্যাজ বসানো হয়েছে */}
                  {r.isAutoRated ? (
                    <span className="bg-slate-200 text-slate-700 text-[10px] font-black px-2 py-0.5 rounded-full">
                      🤖 Auto Rating
                    </span>
                  ) : (
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                      👤 Customer Rated
                    </span>
                  )}
                </div>

                <div className="text-xs font-black text-amber-600">
                  {"⭐".repeat(r.rating)} ({r.rating}/5)
                </div>

                <p className="text-xs text-slate-700 italic">
                  "{r.feedback || "No written comment"}"
                </p>

                <p className="text-[10px] text-slate-400">
                  Customer: {r.userName} ({r.userEmail}) •{" "}
                  {new Date(r.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* ২. শুধুমাত্র Owner নতুন Admin বানাতে বা KYC পারমিশন দিতে পারবেন */}
      {user?.isOwner ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center">
                <Crown className="w-5 h-5 text-amber-500 mr-2" /> Owner Control:
                Manage Admins
              </h2>
              <p className="text-xs text-slate-500">
                Promote trusted team members to Admin or manage their KYC
                permissions anytime.
              </p>
            </div>

            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search user by name or email..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredUsers.map((u) => (
              <div
                key={u._id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      {u.name}
                    </span>
                    {u.isOwner ? (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                        👑 SITE OWNER
                      </span>
                    ) : u.isAdmin ? (
                      <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-full">
                        🛡️ ADMIN
                      </span>
                    ) : (
                      <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Customer
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{u.email}</span>
                </div>

                {!u.isOwner && (
                  <div className="flex flex-wrap items-center gap-2">
                    {/* অ্যাডমিন হলে KYC পারমিশন টগল করার বাটন */}
                    {u.isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleToggleKycPerm(u)}
                        className={`text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer border transition-colors ${
                          u.canVerifyKyc
                            ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Shield className="w-3.5 h-3.5" />
                        <span>
                          {u.canVerifyKyc ? "KYC Allowed" : "Allow KYC"}
                        </span>
                      </button>
                    )}

                    {/* Admin বানানো বা সরানোর বাটন */}
                    <button
                      type="button"
                      onClick={() => handleToggleAdmin(u)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-xl inline-flex items-center space-x-1.5 cursor-pointer transition-colors ${
                        u.isAdmin
                          ? "bg-red-50 hover:bg-red-600 text-red-600 hover:text-white"
                          : "bg-slate-900 hover:bg-primary text-white"
                      }`}
                    >
                      {u.isAdmin ? (
                        <>
                          <UserMinus className="w-3.5 h-3.5" />
                          <span>Remove Admin</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Make Admin</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 font-bold">
          🛡️ Note: You are logged in as a Sub-Admin. Only the Site Owner can add
          or remove Admin roles.
        </div>
      )}
    </div>
  );
}

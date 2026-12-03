import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { Mail, Lock, Loader2, ShieldCheck } from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import useSeo from "../utils/useSeo";

export default function Login() {
  useSeo({
    title: "Sign In to Your Account",
    description:
      "Securely log in to GobalShop.com to manage your orders, downloads, and live support.",
    canonicalPath: "/login",
  });

  const context = useContext(AppContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // লগইন সফল হলে ইউজার ডাটা সেভ ও হোম পেজে নেওয়ার কমন ফাংশন
  const completeAuth = (data) => {
    sessionStorage.setItem("userInfo", JSON.stringify(data));
    if (context?.setUser) {
      context.setUser(data);
    }
    navigate("/");
    window.location.reload();
  };

  // সাধারণ ইমেইল ও পাসওয়ার্ড লগইন
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post("/users/login", { email, password });
      completeAuth(data);
    } catch (error) {
      alert(error.response?.data?.message || "❌ Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // সরাসরি Google (Gmail) দিয়ে লগইন
  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      return alert("❌ Google credential token not received.");
    }

    setLoading(true);
    try {
      const { data } = await API.post("/users/google-login", {
        credential: credentialResponse.credential,
      });
      alert("✅ Google Login Successful!");
      completeAuth(data);
    } catch (error) {
      console.error("Google Login API Error:", error.response || error);
      alert(
        error.response?.data?.message ||
          "❌ Backend Google verification failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-black text-slate-900">Welcome back</h1>
          <p className="text-xs text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-bold hover:underline"
            >
              Sign up today
            </Link>
          </p>
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-hidden focus:border-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] font-bold text-primary hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-hidden focus:border-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="grow border-t border-slate-200"></div>
          <span className="shrink mx-3 text-[10px] font-bold uppercase text-slate-400">
            Or Continue With
          </span>
          <div className="grow border-t border-slate-200"></div>
        </div>

        {/* Google Sign-In বাটন */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() =>
              alert("❌ Google popup failed or blocked by browser.")
            }
          />
        </div>

        <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400 font-bold pt-2">
          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
          <span>Secure 256-bit SSL encrypted connection</span>
        </div>
      </div>
    </div>
  );
}

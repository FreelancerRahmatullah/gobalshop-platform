import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, Globe } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import { Capacitor } from "@capacitor/core";
import { SocialLogin } from "@capgo/capacitor-social-login";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import useSeo from "../utils/useSeo";

export default function Login() {
  useSeo({
    title: "Sign In to Your Account",
    description:
      "Access your GobalShop.com orders, source codes, and live support.",
    canonicalPath: "/login",
  });

  const appCtx = useContext(AppContext);
  const { showToast } = appCtx || {};
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isNativeApp = Capacitor.isNativePlatform();

  useEffect(() => {
    if (isNativeApp) {
      SocialLogin.initialize({
        google: {
          webClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        },
      }).catch(() => {});
    }
  }, [isNativeApp]);

  // ইউজার ডাটা সেভ করে হোম বা অ্যাডমিন প্যানেলে নেওয়ার নিরাপদ ফাংশন
  const completeLoginSession = (userData) => {
    localStorage.setItem("userInfo", JSON.stringify(userData));
    if (typeof appCtx?.login === "function") appCtx.login(userData);
    if (typeof appCtx?.loginUser === "function") appCtx.loginUser(userData);
    if (typeof appCtx?.setUser === "function") appCtx.setUser(userData);

    showToast?.(`Welcome back, ${userData.name}!`, "success");
    navigate(userData.isAdmin || userData.isOwner ? "/admin" : "/");
  };

  // ১. ইমেইল ও পাসওয়ার্ড লগইন
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post("/users/login", { email, password });
      completeLoginSession(data);
    } catch (error) {
      showToast?.(
        error.response?.data?.message || "Invalid email or password.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // ২. ব্যাকএন্ডে Google টোকেন পাঠিয়ে লগইন সম্পন্ন করা
  const processGoogleToken = async (idToken) => {
    setLoading(true);
    try {
      const { data } = await API.post("/users/google-login", {
        credential: idToken,
      });
      completeLoginSession(data);
    } catch (error) {
      showToast?.(
        error.response?.data?.message || "Google authentication failed.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // ৩. মোবাইল অ্যাপের জন্য নেটিভ Google Sign-In হ্যান্ডলার
  const handleNativeGoogleSignIn = async () => {
    try {
      const res = await SocialLogin.login({
        provider: "google",
        options: {},
      });
      const idToken = res?.result?.idToken;
      if (!idToken) throw new Error("Could not retrieve Google ID Token.");
      await processGoogleToken(idToken);
    } catch (error) {
      showToast?.(error.message || "Google Sign-In cancelled.", "error");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-xs space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-black text-slate-900">Welcome Back</h1>
          <p className="text-xs text-slate-500">
            Sign in to access your digital products, orders & live support
          </p>
        </div>

        {/* মোবাইল অ্যাপ হলে নেটিভ বাটন, ওয়েব হলে সাধারণ Google বাটন দেখাবে */}
        <div className="flex justify-center">
          {isNativeApp ? (
            <button
              type="button"
              disabled={loading}
              onClick={handleNativeGoogleSignIn}
              className="w-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-black py-3 px-4 rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-colors shadow-2xs"
            >
              <Globe className="w-4 h-4 text-primary" />
              <span>Continue with Google (Mobile)</span>
            </button>
          ) : (
            <GoogleLogin
              onSuccess={(res) => processGoogleToken(res.credential)}
              onError={() => showToast?.("Google Sign-In failed.", "error")}
              shape="pill"
              width="320"
            />
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-white px-3 text-[10px] font-bold uppercase text-slate-400">
            Or with email
          </span>
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="text-[11px] font-bold uppercase text-slate-600 block mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium focus:outline-hidden focus:border-primary"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold uppercase text-slate-600">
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
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs font-medium focus:outline-hidden focus:border-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center space-x-1.5 cursor-pointer transition-colors shadow-2xs disabled:opacity-50"
          >
            <span>{loading ? "Signing In..." : "Sign In"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-black text-primary hover:underline"
          >
            Create Free Account
          </Link>
        </p>
      </div>
    </div>
  );
}

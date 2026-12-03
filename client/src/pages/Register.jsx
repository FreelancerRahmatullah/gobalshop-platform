import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import {
  MailCheck,
  ShieldCheck,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import API from "../utils/api";
import useSeo from "../utils/useSeo";


export default function Register() {
  useSeo({
    title: 'Create Verified Account',
    description: 'Sign up on GobalShop.com with Google or Gmail OTP verification to access commercial digital assets and web services.',
    canonicalPath: '/register'
  });
  
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // লাইভ হার্ড পাসওয়ার্ড চেক
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const isPasswordStrong = hasMinLen && hasUpper && hasLower && hasNumber;

  // সরাসরি Google (Gmail) দিয়ে অ্যাকাউন্ট তৈরি ও লগইন
  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    try {
      const { data } = await API.post("/users/google-login", {
        credential: credentialResponse.credential,
      });
      sessionStorage.setItem("userInfo", JSON.stringify(data));
      if (setUser) setUser(data);
      alert("✅ Google Gmail Verified! Welcome to GobalShop.com");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "❌ Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!isPasswordStrong) {
      return alert(
        "⚠️ Please fulfill all 4 strong password requirements below!",
      );
    }
    setLoading(true);
    try {
      const { data } = await API.post("/users/send-otp", {
        name,
        email,
        password,
      });
      alert(data.message);
      setStep(2);
    } catch (error) {
      alert(
        error.response?.data?.message || "❌ Failed to send verification code.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndCreate = async (e) => {
    e.preventDefault();
    if (otp.trim().length !== 6) return alert("Enter the exact 6-digit code.");
    setLoading(true);
    try {
      const { data } = await API.post("/users/verify-register", { email, otp });
      localStorage.setItem("userInfo", JSON.stringify(data));
      if (setUser) setUser(data);
      alert("✅ Email Verified! Account Created.");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "❌ Invalid code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-primary flex items-center justify-center mx-auto">
            {step === 1 ? (
              <ShieldCheck className="w-6 h-6" />
            ) : (
              <MailCheck className="w-6 h-6" />
            )}
          </div>
          <h1 className="text-2xl font-black text-slate-900">
            {step === 1 ? "Create Verified Account" : "Verify Your Gmail"}
          </h1>
          <p className="text-xs text-slate-500">
            {step === 1
              ? "Sign up instantly with Google or verify via Gmail OTP."
              : `Enter the 6-digit code sent to ${email}`}
          </p>
        </div>

        {step === 1 && (
          <>
            {/* সরাসরি Google (Gmail) বাটন */}
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  alert("❌ Google Sign-In was cancelled or failed.")
                }
                text="continue_with"
                shape="pill"
                width="340"
              />
            </div>

            <div className="relative flex py-1 items-center">
              <div className="grow border-t border-slate-200"></div>
              <span className="shrink mx-3 text-[10px] font-bold uppercase text-slate-400">
                Or Register with OTP
              </span>
              <div className="grow border-t border-slate-200"></div>
            </div>
          </>
        )}

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">
                Valid Gmail Address
              </label>
              <input
                type="email"
                required
                placeholder="yourname@gmail.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">
                Strong Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  placeholder="Create a strong password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pr-10 text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-3.5 text-slate-400 cursor-pointer"
                >
                  {showPwd ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* লাইভ পাসওয়ার্ড রিকোয়ারমেন্ট চেকলিস্ট */}
              <div className="grid grid-cols-2 gap-1.5 mt-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-[11px] font-bold">
                <span
                  className={`flex items-center ${hasMinLen ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {hasMinLen ? (
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 mr-1" />
                  )}{" "}
                  8+ Characters
                </span>
                <span
                  className={`flex items-center ${hasUpper ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {hasUpper ? (
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 mr-1" />
                  )}{" "}
                  Uppercase (A-Z)
                </span>
                <span
                  className={`flex items-center ${hasLower ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {hasLower ? (
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 mr-1" />
                  )}{" "}
                  Lowercase (a-z)
                </span>
                <span
                  className={`flex items-center ${hasNumber ? "text-emerald-600" : "text-slate-400"}`}
                >
                  {hasNumber ? (
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 mr-1" />
                  )}{" "}
                  Number (0-9)
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !isPasswordStrong}
              className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <span>Send Verification Code</span>
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyAndCreate} className="space-y-4">
            <input
              type="text"
              required
              maxLength="6"
              placeholder="123456"
              className="w-full bg-emerald-50/50 border-2 border-primary rounded-2xl p-3.5 text-center text-2xl font-mono font-black tracking-[0.4em]"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider w-full cursor-pointer"
            >
              {loading ? "Verifying..." : "Verify & Create Account"}
            </button>
            <div className="flex justify-between text-xs font-bold pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-slate-500 inline-flex items-center cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Change Email
              </button>
              <button
                type="button"
                onClick={handleSendOtp}
                className="text-primary hover:underline cursor-pointer"
              >
                Resend Code
              </button>
            </div>
          </form>
        )}

        <p className="text-center text-xs text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, MailCheck, ArrowLeft, Loader2, CheckCircle2, Circle, Eye, EyeOff } from 'lucide-react';
import API from '../utils/api';
import useSeo from '../utils/useSeo';

export default function ForgotPassword() {
  useSeo({
    title: 'Reset Your Password',
    description: 'Recover your GobalShop.com account securely using 6-digit Gmail OTP verification.',
    canonicalPath: '/forgot-password'
  });

  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  // লাইভ পাসওয়ার্ড চেক
  const hasMinLen = newPassword.length >= 8;
  const hasUpper = /[A-Z]/.test(newPassword);
  const hasLower = /[a-z]/.test(newPassword);
  const hasNumber = /\d/.test(newPassword);
  const isStrong = hasMinLen && hasUpper && hasLower && hasNumber;

  const handleSendResetCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/users/forgot-password', { email });
      alert(data.message);
      setStep(2);
    } catch (error) {
      alert(error.response?.data?.message || '❌ Failed to send reset code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!isStrong) return alert('⚠️ Please fulfill all 4 strong password requirements!');
    setLoading(true);
    try {
      const { data } = await API.post('/users/reset-password', { email, otp, newPassword });
      alert(data.message);
      navigate('/login');
    } catch (error) {
      alert(error.response?.data?.message || '❌ Password reset failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            {step === 1 ? <KeyRound className="w-6 h-6" /> : <MailCheck className="w-6 h-6" />}
          </div>
          <h1 className="text-2xl font-black text-slate-900">
            {step === 1 ? 'Forgot Password?' : 'Set New Password'}
          </h1>
          <p className="text-xs text-slate-500">
            {step === 1
              ? 'Enter your registered email to receive a 6-digit recovery code.'
              : `Enter the 6-digit code sent to ${email} and create a new password.`}
          </p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendResetCode} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Registered Email</label>
              <input
                type="email"
                required
                placeholder="you@gmail.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Send Recovery Code</span>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">6-Digit OTP Code</label>
              <input
                type="text"
                required
                maxLength="6"
                placeholder="123456"
                className="w-full bg-emerald-50/50 border-2 border-primary rounded-xl p-3 text-center text-xl font-mono font-black tracking-[0.3em]"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block mb-1">New Strong Password</label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  placeholder="Create new password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pr-10 text-sm"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-3.5 text-slate-400 cursor-pointer">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5 mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200/70 text-[11px] font-bold">
                <span className={`flex items-center ${hasMinLen ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {hasMinLen ? <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> : <Circle className="w-3.5 h-3.5 mr-1" />} 8+ Characters
                </span>
                <span className={`flex items-center ${hasUpper ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {hasUpper ? <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> : <Circle className="w-3.5 h-3.5 mr-1" />} Uppercase (A-Z)
                </span>
                <span className={`flex items-center ${hasLower ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {hasLower ? <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> : <Circle className="w-3.5 h-3.5 mr-1" />} Lowercase (a-z)
                </span>
                <span className={`flex items-center ${hasNumber ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {hasNumber ? <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> : <Circle className="w-3.5 h-3.5 mr-1" />} Number (0-9)
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !isStrong}
              className="w-full btn-primary py-3.5 text-xs font-black uppercase tracking-wider cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Updating Password...' : 'Reset & Save Password'}
            </button>
          </form>
        )}

        <div className="text-center pt-1">
          <Link to="/login" className="text-xs font-bold text-slate-500 hover:text-primary inline-flex items-center">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

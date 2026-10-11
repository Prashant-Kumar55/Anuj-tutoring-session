import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      toast.error('Please enter your email');
      return;
    }
    setLoading(true);
    const { error } = await resetPassword(trimmedEmail);
    setLoading(false);
    if (error) {
      toast.error(error.message || 'Failed to send reset email');
    } else {
      setSent(true);
      toast.success('Reset link sent! Check your email.');
    }
  };

  return (
    <AuthLayout>
      {sent ? (
        <div className="text-center py-4">
          <div className="w-14 h-14 bg-emerald-100/80 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <CheckCircle2 size={32} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Email Sent!</h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-2">
            We&apos;ve sent a password reset link to{' '}
            <span className="font-semibold text-slate-800">{email}</span>.
          </p>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Please check your inbox (and spam folder) and follow the instructions to reset your password.
          </p>
          <Link
            to="/login"
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] hover:from-[#4f46e5] hover:via-[#2563eb] hover:to-[#0284c7] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(59,130,246,0.45)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
          >
            Back to Login
            <ArrowRight size={18} />
          </Link>
        </div>
      ) : (
        <>
          <div className="text-center mb-6">
            <h2 className="text-xl sm:text-[22px] font-bold text-slate-800 tracking-tight">
              Forgot Password
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Enter your email and we&apos;ll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <div className="relative flex items-center">
                <Mail
                  size={19}
                  className="absolute left-4 text-indigo-500/90 pointer-events-none transition-colors"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-11 pr-4 py-3.5 bg-[#f0f4ff]/75 hover:bg-[#f0f4ff]/90 focus:bg-white border border-[#c7d2fe] rounded-2xl text-slate-800 placeholder:text-slate-400 font-medium text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/70 transition-all duration-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] hover:from-[#4f46e5] hover:via-[#2563eb] hover:to-[#0284c7] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(59,130,246,0.45)] hover:shadow-[0_14px_30px_-5px_rgba(59,130,246,0.65)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin text-white" />
                    <span>Sending Link...</span>
                  </>
                ) : (
                  <>
                    <span>Send Reset Link</span>
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-5 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        </>
      )}
    </AuthLayout>
  );
}

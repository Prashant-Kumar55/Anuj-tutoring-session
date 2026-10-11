import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';

export default function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    // Provide default coaching centre name to maintain 100% database schema compatibility
    const { error } = await signUp(trimmedEmail, password, 'Anuj Tutoring Session');
    setLoading(false);

    if (error) {
      toast.error(error.message || 'Registration failed. Please try again.');
    } else {
      setRegistered(true);
      toast.success('Account created successfully!');
    }
  };

  if (registered) {
    return (
      <AuthLayout>
        <div className="text-center py-4">
          <div className="w-14 h-14 bg-emerald-100/80 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <CheckCircle2 size={32} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Account Created!</h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-2">
            Registered as <span className="font-semibold text-slate-800">{email}</span>
          </p>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            If email confirmation is enabled for your project, please check your inbox and verify your email. Otherwise, you can log in right away.
          </p>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] hover:from-[#4f46e5] hover:via-[#2563eb] hover:to-[#0284c7] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(59,130,246,0.45)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            Go to Login
            <ArrowRight size={18} />
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      {/* Form Heading */}
      <h2 className="text-xl sm:text-[22px] font-bold text-slate-800 text-center mb-6 tracking-tight">
        Create your account
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Field 1: Email Address */}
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

        {/* Field 2: Password */}
        <div>
          <div className="relative flex items-center">
            <Lock
              size={19}
              className="absolute left-4 text-indigo-500/90 pointer-events-none transition-colors"
            />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-11 pr-11 py-3.5 bg-[#f0f4ff]/75 hover:bg-[#f0f4ff]/90 focus:bg-white border border-[#c7d2fe] rounded-2xl text-slate-800 placeholder:text-slate-400 font-medium text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/70 transition-all duration-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
              required
              autoComplete="new-password"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 p-1 text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              disabled={loading}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        {/* Field 3: Confirm Password */}
        <div>
          <div className="relative flex items-center">
            <Lock
              size={19}
              className="absolute left-4 text-indigo-500/90 pointer-events-none transition-colors"
            />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              className="w-full pl-11 pr-11 py-3.5 bg-[#f0f4ff]/75 hover:bg-[#f0f4ff]/90 focus:bg-white border border-[#c7d2fe] rounded-2xl text-slate-800 placeholder:text-slate-400 font-medium text-sm sm:text-base focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/70 transition-all duration-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
              required
              autoComplete="new-password"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 p-1 text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors cursor-pointer"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              disabled={loading}
            >
              {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </div>

        {/* Gradient Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] hover:from-[#4f46e5] hover:via-[#2563eb] hover:to-[#0284c7] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(59,130,246,0.5)] hover:shadow-[0_14px_30px_-5px_rgba(59,130,246,0.65)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin text-white" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </form>

      {/* OR Divider */}
      <div className="relative my-4 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200/80" />
        </div>
        <span className="relative bg-white/90 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase rounded-full">
          OR
        </span>
      </div>

      {/* Switch to Login Link */}
      <div className="text-center text-xs sm:text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors inline-flex items-center hover:underline ml-1"
        >
          Login
        </Link>
      </div>
    </AuthLayout>
  );
}

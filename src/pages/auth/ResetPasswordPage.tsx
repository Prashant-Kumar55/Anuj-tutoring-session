import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import AuthLayout from '../../components/auth/AuthLayout';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error(error.message || 'Failed to reset password');
    } else {
      toast.success('Password reset successfully!');
      await supabase.auth.signOut();
      navigate('/login');
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-[22px] font-bold text-slate-800 tracking-tight">
          Reset Password
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Enter your new password below
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Field 1: New Password */}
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
              placeholder="New Password (min. 6 chars)"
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

        {/* Field 2: Confirm New Password */}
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
              placeholder="Confirm New Password"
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

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#3b82f6] to-[#0ea5e9] hover:from-[#4f46e5] hover:via-[#2563eb] hover:to-[#0284c7] text-white font-bold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(59,130,246,0.45)] hover:shadow-[0_14px_30px_-5px_rgba(59,130,246,0.65)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin text-white" />
                <span>Resetting Password...</span>
              </>
            ) : (
              <>
                <span>Update Password</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}

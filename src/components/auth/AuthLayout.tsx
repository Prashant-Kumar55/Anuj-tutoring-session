import React from 'react';
import AuthBranding from './AuthBranding';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center px-4 py-8 sm:py-12 overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-800">
      {/* Background with Study Desk Atmosphere & Soft Pastel Lighting */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-100"
        style={{
          backgroundImage: "url('/images/auth-bg.jpg')",
          backgroundPosition: 'center 40%',
        }}
      />

      {/* Soft Pastel Ambient Overlay to match reference daylight tones */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-blue-100/25 via-indigo-50/20 to-amber-100/20 pointer-events-none" />

      {/* Subtle radial ambient highlight behind the central card */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-gradient-to-tr from-indigo-200/25 via-sky-200/25 to-pink-100/20 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[390px] sm:max-w-[420px] flex flex-col items-center my-auto">
        {/* Brand Header */}
        <AuthBranding />

        {/* Central Frosted Glass Card */}
        <div className="w-full mt-2 bg-white/80 sm:bg-white/85 backdrop-blur-2xl border border-white/90 rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_-10px_rgba(79,70,229,0.18),0_0_0_1px_rgba(255,255,255,0.7)] p-6 sm:p-7 transition-all duration-300">
          {children}
        </div>
      </div>
    </div>
  );
}

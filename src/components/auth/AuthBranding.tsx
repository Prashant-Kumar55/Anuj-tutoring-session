import React from 'react';

export default function AuthBranding() {
  return (
    <div className="relative flex flex-col items-center justify-center text-center select-none pt-2 pb-4">
      {/* Decorative Academic Doodles in background header */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {/* Top-left sketched notebook doodle */}
        <svg
          className="absolute -top-3 -left-2 sm:left-4 w-12 h-12 text-blue-300/60"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="8" y="6" width="32" height="36" rx="4" transform="rotate(-8 24 24)" />
          <line x1="14" y1="16" x2="30" y2="14" />
          <line x1="13" y1="23" x2="29" y2="21" />
          <line x1="12" y1="30" x2="26" y2="28" />
        </svg>

        {/* Top-right sketched graduation cap doodle */}
        <svg
          className="absolute -top-4 -right-1 sm:right-4 w-14 h-14 text-indigo-300/60"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M24 10 L42 18 L24 26 L6 18 Z" transform="rotate(10 24 20)" />
          <path d="M12 21 V30 C12 34 24 37 36 30 V21" />
          <path d="M39 19 V31 C39 31 37 34 37 36" />
        </svg>

        {/* Right floating lightbulb doodle */}
        <svg
          className="absolute top-16 -right-3 sm:-right-1 w-11 h-11 text-blue-400/50"
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 5 A9 9 0 0 0 11 19 C12 22 13 24 13 26 H23 C23 24 24 22 25 19 A9 9 0 0 0 18 5 Z" />
          <line x1="14" y1="29" x2="22" y2="29" />
          <line x1="15" y1="32" x2="21" y2="32" />
          <line x1="18" y1="1" x2="18" y2="3" />
          <line x1="6" y1="14" x2="8" y2="14" />
          <line x1="28" y1="14" x2="30" y2="14" />
        </svg>
      </div>

      {/* Main Logo Emblem */}
      <div className="relative w-28 sm:w-32 h-28 sm:h-32 mb-2 flex items-center justify-center">
        <img
          src="/icons/icon-512x512.png"
          alt="Anuj Tutoring Session Logo"
          className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(37,99,235,0.18)]"
        />
      </div>

      {/* Main Coaching Name */}
      <h1 className="text-2xl sm:text-[30px] font-extrabold tracking-tight leading-tight mb-1">
        <span className="bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#9333ea] bg-clip-text text-transparent drop-shadow-sm font-sans">
          Anuj Tutoring Session
        </span>
      </h1>

      {/* Tagline 1: "We Make Toppers" with decorative lines */}
      <div className="flex items-center justify-center gap-2.5 my-1">
        <span className="w-7 sm:w-9 h-[1.5px] bg-slate-400/80 rounded-full" />
        <span className="text-xs sm:text-sm font-bold text-slate-800 tracking-wide">
          We Make Toppers
        </span>
        <span className="w-7 sm:w-9 h-[1.5px] bg-slate-400/80 rounded-full" />
      </div>

      {/* Tagline 2: "Learn • Grow • Achieve" Pill Badge */}
      <div className="mt-1.5 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-50/85 border border-indigo-200/80 shadow-[0_2px_8px_rgba(99,102,241,0.08)] backdrop-blur-sm">
        <span className="text-[11px] sm:text-xs font-bold text-indigo-700 tracking-wide">
          Learn
        </span>
        <span className="text-[10px] text-indigo-400">•</span>
        <span className="text-[11px] sm:text-xs font-bold text-indigo-700 tracking-wide">
          Grow
        </span>
        <span className="text-[10px] text-indigo-400">•</span>
        <span className="text-[11px] sm:text-xs font-bold text-indigo-700 tracking-wide">
          Achieve
        </span>
      </div>
    </div>
  );
}

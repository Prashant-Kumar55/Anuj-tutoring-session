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
      <div className="relative w-40 sm:w-44 h-28 sm:h-32 mb-2 flex items-center justify-center">
        <svg
          viewBox="0 0 220 150"
          className="w-full h-full drop-shadow-[0_8px_16px_rgba(37,99,235,0.18)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Sunburst Gradient */}
            <linearGradient id="sunburstGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="1" />
            </linearGradient>

            {/* Book Top Page Gradient */}
            <linearGradient id="pageTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>

            {/* Book Mid Page Gradient */}
            <linearGradient id="pageMidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>

            {/* Book Bottom Page Gradient */}
            <linearGradient id="pageBotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Cap Mortarboard Gradient */}
            <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="60%" stopColor="#172554" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Gold Star Gradient */}
            <linearGradient id="goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* 1. Golden Sunburst Rays */}
          <g stroke="#f59e0b" strokeWidth="2.8" strokeLinecap="round" opacity="0.95">
            <line x1="110" y1="52" x2="110" y2="16" />
            <line x1="99" y1="53" x2="88" y2="20" />
            <line x1="121" y1="53" x2="132" y2="20" />
            <line x1="88" y1="57" x2="68" y2="29" />
            <line x1="132" y1="57" x2="152" y2="29" />
            <line x1="79" y1="64" x2="52" y2="44" />
            <line x1="141" y1="64" x2="168" y2="44" />
            <line x1="72" y1="74" x2="42" y2="62" />
            <line x1="148" y1="74" x2="178" y2="62" />
          </g>

          {/* 2. Sparkle 4-point Stars */}
          {/* Left Star */}
          <path
            d="M48 82 C48 85.5 45.5 88 42 88 C45.5 88 48 90.5 48 94 C48 90.5 50.5 88 54 88 C50.5 88 48 85.5 48 82 Z"
            fill="url(#goldStar)"
          />
          {/* Right Star */}
          <path
            d="M172 82 C172 85.5 169.5 88 166 88 C169.5 88 172 90.5 172 94 C172 90.5 174.5 88 178 88 C174.5 88 172 85.5 172 82 Z"
            fill="url(#goldStar)"
          />

          {/* 3. Open Book - Wing Layer 1 (Dark Bottom) */}
          {/* Left Wing Base */}
          <path
            d="M110 134 C94 133 66 127 34 117 C42 108 58 100 80 97 C93 103 105 118 110 134 Z"
            fill="url(#pageBotGrad)"
          />
          {/* Right Wing Base */}
          <path
            d="M110 134 C126 133 154 127 186 117 C178 108 162 100 140 97 C127 103 115 118 110 134 Z"
            fill="url(#pageBotGrad)"
          />

          {/* 4. Open Book - Wing Layer 2 (Middle Royal Blue) */}
          {/* Left Middle */}
          <path
            d="M110 132 C95 130 68 123 38 112 C44 104 60 96 82 93 C95 99 106 115 110 132 Z"
            fill="url(#pageMidGrad)"
          />
          {/* Right Middle */}
          <path
            d="M110 132 C125 130 152 123 182 112 C176 104 160 96 138 93 C125 99 114 115 110 132 Z"
            fill="url(#pageMidGrad)"
          />

          {/* 5. Open Book - Wing Layer 3 (Top Sky Blue Fanned Pages) */}
          {/* Left Top Page */}
          <path
            d="M110 128 C95 125 70 117 44 105 C50 96 68 89 88 87 C98 94 107 110 110 128 Z"
            fill="url(#pageTopGrad)"
          />
          {/* Right Top Page */}
          <path
            d="M110 128 C125 125 150 117 176 105 C170 96 152 89 132 87 C122 94 113 110 110 128 Z"
            fill="url(#pageTopGrad)"
          />

          {/* White Page Crease Lines */}
          <path
            d="M110 126 C96 123 74 115 50 104"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M110 126 C124 123 146 115 170 104"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Book Center Binding / Spine */}
          <path
            d="M107 122 C109 126 110 133 110 135 C110 133 111 126 113 122 Z"
            fill="#0f172a"
          />

          {/* 6. Graduation Cap (Mortarboard) */}
          {/* Cap Skull/Crown underneath */}
          <path
            d="M90 73 C90 73 98 84 110 84 C122 84 130 73 130 73 L126 80 C126 86 119 90 110 90 C101 90 94 86 94 80 Z"
            fill="#0f172a"
          />

          {/* Mortarboard Diamond Top */}
          <path
            d="M110 46 L154 62 L110 77 L66 62 Z"
            fill="url(#capGrad)"
            stroke="#3b82f6"
            strokeWidth="1.2"
          />

          {/* Top Edge Highlight */}
          <path
            d="M68 62 L110 47 L152 62"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Center Button on Cap */}
          <circle cx="110" cy="61.5" r="3.2" fill="#38bdf8" />

          {/* Cap Tassel Ribbon */}
          <path
            d="M110 61.5 C122 62 138 65 145 74 L146 86"
            stroke="#60a5fa"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Tassel Brush Tip */}
          <polygon points="144,85 148,85 149,94 143,94" fill="#38bdf8" />
        </svg>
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

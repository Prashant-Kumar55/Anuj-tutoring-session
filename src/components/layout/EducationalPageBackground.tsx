import React from 'react';

/* ─────────────────────────────────────────────────────────────
   TOP HEADER ARTWORK
   - Pastel wave ribbons
   - Paper airplane flying with dashed motion trail
   - E = mc² and H₂O formulas
   - Stack of 3 books (pink, cyan, royal blue with bookmark)
   - Lush green foliage leaves around books
   - Glowing yellow lightbulb with rays and halo
   - Orbiting atom model and star sparkles
───────────────────────────────────────────────────────────── */
export function EducationalHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[195px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 195"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="eduHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="eduWaveTop1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="eduWaveTop2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="eduBookBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id="eduBookCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id="eduBookPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id="eduBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pastel sky base */}
      <rect width="420" height="195" fill="url(#eduHeaderGrad)" />

      {/* Top curved pastel decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 52 Q 345 88 275 62 T 130 52 Q 55 78 0 54 Z"
        fill="url(#eduWaveTop1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 36 Q 355 68 280 42 T 110 46 L 0 28 Z"
        fill="url(#eduWaveTop2)"
      />
      <path
        d="M 180 0 Q 255 48 340 32 T 420 48 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.38"
      />

      {/* ── SCIENCE DOODLES IN HEADER ── */}
      {/* E = mc² Formula */}
      <text
        x="165"
        y="42"
        fill="#60a5fa"
        fillOpacity="0.8"
        fontSize="14"
        fontFamily="serif"
        fontStyle="italic"
        fontWeight="bold"
      >
        E=mc²
      </text>

      {/* H2O (left doodle) */}
      <text
        x="135"
        y="24"
        fill="#60a5fa"
        fillOpacity="0.65"
        fontSize="12"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        H₂O
      </text>

      {/* Paper Airplane gliding up-right */}
      <g transform="translate(205, 30) rotate(-18)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 22 0 L 15 22 L 9 13 Z" fill="rgba(255,255,255,0.75)" />
        <line x1="22" y1="0" x2="9" y2="13" />
        {/* Dashed motion trail */}
        <path d="M -2 15 Q -10 18 -18 16" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* Atom diagram (top right) */}
      <g transform="translate(335, 26)" stroke="#818cf8" strokeWidth="1.1" fill="none" opacity="0.65">
        <circle cx="14" cy="14" r="2.8" fill="#818cf8" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(120 14 14)" />
        <circle cx="26" cy="14" r="1.2" fill="#818cf8" />
      </g>

      {/* ── TOP-RIGHT ARTWORK: 3D BOOKS, LIGHTBULB, FOLIAGE LEAVES ── */}
      {/* 1. Green Foliage leaves sprouting around books */}
      <g fill="#22c55e" opacity="0.85">
        <path d="M 235 96 Q 225 84 230 70 Q 238 82 235 96 Z" />
        <path d="M 233 100 Q 220 98 218 86 Q 230 88 233 100 Z" />
        <path d="M 370 106 Q 384 94 382 78 Q 372 90 370 106 Z" />
        <path d="M 372 112 Q 388 108 390 96 Q 378 98 372 112 Z" />
      </g>

      {/* 2. Stack of 3 Books on Right */}
      <g transform="translate(250, 72)">
        {/* Drop shadow beneath stack */}
        <ellipse cx="60" cy="54" rx="58" ry="8" fill="#1e293b" opacity="0.1" />

        {/* BOTTOM BOOK: Coral/Rose Pink Book */}
        <g transform="translate(4, 30)">
          <rect x="0" y="0" width="112" height="18" rx="4" fill="url(#eduBookPink)" />
          <rect x="4" y="2" width="104" height="12" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="104" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="6" y1="10" x2="104" y2="10" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="14" height="18" rx="4" fill="#e11d48" />
        </g>

        {/* MIDDLE BOOK: Powder Blue Book */}
        <g transform="translate(10, 16)">
          <rect x="0" y="0" width="104" height="17" rx="4" fill="url(#eduBookCyan)" />
          <rect x="4" y="2" width="96" height="11" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="96" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="13" height="17" rx="4" fill="#0284c7" />
        </g>

        {/* TOP BOOK: Royal Sky Blue Book */}
        <g transform="translate(16, 2)">
          <rect x="0" y="0" width="96" height="17" rx="4" fill="url(#eduBookBlue)" />
          <rect x="4" y="2" width="88" height="11" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="88" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="12" height="17" rx="4" fill="#1d4ed8" />
          {/* Bookmark ribbon hanging out */}
          <path d="M 66 15 L 72 15 L 72 25 L 69 22 L 66 25 Z" fill="#fbbf24" />
        </g>
      </g>

      {/* 3. Glowing Cartoon Lightbulb floating above books */}
      <g transform="translate(245, 18)">
        {/* Soft yellow radial aura */}
        <circle cx="16" cy="16" r="22" fill="url(#eduBulbGlow)" />
        {/* Radiating light rays */}
        <line x1="16" y1="-2" x2="16" y2="-6" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="5" x2="-2" y2="2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="5" x2="34" y2="2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="-2" y1="18" x2="-6" y2="18" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="18" x2="38" y2="18" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />

        {/* Bulb Glass */}
        <path
          d="M 9 16 C 9 10 12 7 16 7 C 20 7 23 10 23 16 C 23 19 21 21 21 24 L 11 24 C 11 21 9 19 9 16 Z"
          fill="#fef08a"
          stroke="#f59e0b"
          strokeWidth="1.6"
        />
        {/* Bulb Highlight */}
        <path d="M 12 12 Q 13 9 16 9" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        {/* Filament */}
        <path d="M 14 18 Q 16 13 18 18" stroke="#d97706" strokeWidth="1.2" fill="none" />
        {/* Screw Base */}
        <rect x="12" y="24" width="8" height="2" fill="#94a3b8" />
        <rect x="13" y="26" width="6" height="2" fill="#64748b" />
        <path d="M 14 28 L 18 28 L 16 30 Z" fill="#475569" />
      </g>

      {/* Sparkles / stars */}
      <g fill="#facc15" opacity="0.85">
        <path d="M 108 30 Q 108 33 111 33 Q 108 33 108 36 Q 108 33 105 33 Q 108 33 108 30 Z" fill="#f472b6" />
        <path d="M 215 16 Q 215 19 217 19 Q 215 19 215 22 Q 215 19 213 19 Q 215 19 215 16 Z" fill="#fbbf24" />
        <circle cx="395" cy="72" r="1.5" fill="#f472b6" />
        <circle cx="218" cy="85" r="2.2" fill="#60a5fa" opacity="0.6" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   BACKGROUND EDUCATIONAL DOODLES PATTERN (Full Height)
   - Pastel glow blooms
   - Line art doodles along left and right margins
───────────────────────────────────────────────────────────── */
export function EducationalBackgroundDoodles() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 900"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="eduPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" result="blur" />
        </filter>
      </defs>

      {/* Floating Gentle Pastel Wash Blooms */}
      <circle cx="35" cy="280" r="55" fill="#bae6fd" opacity="0.4" filter="url(#eduPastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#eduPastelGlow)" />
      <circle cx="45" cy="480" r="65" fill="#fed7aa" opacity="0.32" filter="url(#eduPastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#eduPastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.38" filter="url(#eduPastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.35" filter="url(#eduPastelGlow)" />
      <circle cx="50" cy="820" r="60" fill="#dbeafe" opacity="0.4" filter="url(#eduPastelGlow)" />

      {/* ── LEFT MARGIN DOODLES ── */}
      {/* Atom doodle at top left */}
      <g transform="translate(10, 240)" stroke="#60a5fa" strokeOpacity="0.35" fill="none" strokeWidth="1.2">
        <circle cx="12" cy="12" r="2.2" fill="#60a5fa" fillOpacity="0.4" />
        <ellipse cx="12" cy="12" rx="11" ry="4.5" />
        <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(120 12 12)" />
      </g>

      {/* Set Square / Triangle Ruler */}
      <g transform="translate(8, 330)" stroke="#60a5fa" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 2 46 L 36 46 L 2 4 Z" />
        <path d="M 7 41 L 26 41 L 7 15 Z" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="2" y1="20" x2="6" y2="20" />
        <line x1="2" y1="28" x2="6" y2="28" />
        <line x1="2" y1="36" x2="6" y2="36" />
      </g>

      {/* Lightbulb outline */}
      <g transform="translate(10, 440)" stroke="#fbbf24" strokeOpacity="0.3" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      {/* Open notebook doodle */}
      <g transform="translate(8, 560)" stroke="#3b82f6" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
        <rect x="7" y="2" width="24" height="34" rx="4" />
        <line x1="11" y1="9" x2="27" y2="9" />
        <line x1="11" y1="16" x2="27" y2="16" />
        <line x1="11" y1="23" x2="27" y2="23" />
        <line x1="11" y1="29" x2="23" y2="29" />
        <circle cx="7" cy="7" r="1.3" />
        <circle cx="7" cy="14" r="1.3" />
        <circle cx="7" cy="21" r="1.3" />
        <circle cx="7" cy="28" r="1.3" />
      </g>

      {/* Math Symbols Left */}
      <text x="14" y="660" fill="#10b981" fillOpacity="0.28" fontSize="16" fontFamily="serif" fontWeight="bold">π</text>
      <text x="22" y="700" fill="#f59e0b" fillOpacity="0.28" fontSize="14" fontFamily="serif" fontWeight="bold">∑</text>
      <text x="12" y="740" fill="#8b5cf6" fillOpacity="0.28" fontSize="16" fontFamily="serif">∞</text>

      {/* ── RIGHT MARGIN DOODLES ── */}
      {/* Atom diagram */}
      <g transform="translate(385, 270)" stroke="#6366f1" strokeOpacity="0.3" fill="none" strokeWidth="1.3">
        <circle cx="15" cy="15" r="2.6" fill="#6366f1" fillOpacity="0.35" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(60 15 15)" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(120 15 15)" />
      </g>

      {/* Chemical Benzene Ring */}
      <g transform="translate(385, 370)" stroke="#8b5cf6" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
        <line x1="8" y1="11" x2="8" y2="21" />
        <line x1="24" y1="11" x2="16" y2="6" />
        <line x1="16" y1="26" x2="24" y2="21" />
      </g>

      {/* Lightbulb doodle */}
      <g transform="translate(387, 470)" stroke="#f59e0b" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17" />
        <line x1="10" y1="0" x2="10" y2="2" />
      </g>

      {/* Chemistry Erlenmeyer Flask */}
      <g transform="translate(387, 560)" stroke="#06b6d4" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 12 0 L 18 0 M 15 0 L 15 8 L 24 24 A 3 3 0 0 1 21 28 L 9 28 A 3 3 0 0 1 6 24 L 15 8" />
        <path d="M 8 22 Q 15 20 22 22" />
        <circle cx="13" cy="17" r="1.3" fill="#06b6d4" fillOpacity="0.3" />
      </g>
      <text x="388" y="615" fill="#0ea5e9" fillOpacity="0.28" fontSize="11" fontFamily="sans-serif" fontWeight="bold">H₂O</text>

      {/* Open Book Outline */}
      <g transform="translate(385, 680)" stroke="#db2777" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
        <path d="M 2 7 Q 10 4 18 6 L 18 21 Q 10 18 2 22 Z" />
        <path d="M 18 6 Q 26 4 34 7 L 34 22 Q 26 18 18 21 Z" />
      </g>

      {/* Floating stars */}
      <g fill="#f472b6" opacity="0.3">
        <circle cx="395" cy="745" r="2" />
        <circle cx="25" cy="785" r="2.5" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   BOTTOM ARTWORK (Pastel Waves & Cyan Foliage Leaves)
   - Layered pastel waves curving across bottom
   - Foliage leaves sprouting from bottom-left and bottom-right corners
───────────────────────────────────────────────────────────── */
export function EducationalBottomArt() {
  return (
    <svg
      className="absolute bottom-0 left-0 right-0 w-full h-[185px] pointer-events-none select-none z-0 overflow-hidden"
      viewBox="0 0 420 185"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="eduBottomWave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.5" />
          <stop offset="40%" stopColor="#c084fc" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id="eduBottomWave2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#f472b6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.5" />
        </linearGradient>

        <linearGradient id="eduBottomWave3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Wave layer 1 (highest wave) */}
      <path
        d="M 0 100 Q 110 50 210 85 T 420 70 L 420 185 L 0 185 Z"
        fill="url(#eduBottomWave1)"
      />

      {/* Wave layer 2 */}
      <path
        d="M 0 120 Q 130 75 250 110 T 420 95 L 420 185 L 0 185 Z"
        fill="url(#eduBottomWave2)"
      />

      {/* Wave layer 3 */}
      <path
        d="M 0 135 Q 100 105 210 125 T 420 115 L 420 185 L 0 185 Z"
        fill="url(#eduBottomWave3)"
      />

      {/* ── BOTTOM LEFT CYAN FOLIAGE LEAVES ── */}
      <g fill="#38bdf8" opacity="0.85">
        <path d="M 0 185 Q 15 130 5 105 Q 35 125 35 185 Z" />
        <path d="M 5 185 Q 35 140 50 120 Q 60 150 40 185 Z" fill="#67e8f9" opacity="0.8" />
        <path d="M 25 185 Q 60 155 75 140 Q 75 170 50 185 Z" fill="#0284c7" opacity="0.65" />
      </g>

      {/* ── BOTTOM RIGHT CYAN FOLIAGE LEAVES ── */}
      <g fill="#38bdf8" opacity="0.85">
        <path d="M 420 185 Q 405 130 415 105 Q 385 125 385 185 Z" />
        <path d="M 415 185 Q 385 140 370 120 Q 360 150 380 185 Z" fill="#67e8f9" opacity="0.8" />
        <path d="M 395 185 Q 360 155 345 140 Q 345 170 370 185 Z" fill="#0284c7" opacity="0.65" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   FULL BACKGROUND WRAPPER
───────────────────────────────────────────────────────────── */
interface EducationalPageBackgroundProps {
  children: React.ReactNode;
}

export default function EducationalPageBackground({ children }: EducationalPageBackgroundProps) {
  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      {/* Background line-art doodles and soft blooms */}
      <EducationalBackgroundDoodles />

      {/* Top Header Artwork (books, lightbulb, paper plane, E=mc2) */}
      <EducationalHeaderArt />

      {/* Bottom Wave Artwork and Leaves */}
      <EducationalBottomArt />

      {/* Page Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}

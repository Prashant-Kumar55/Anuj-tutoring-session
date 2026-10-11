import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Search, BookOpen, ChevronRight, ChevronLeft, Home, User } from 'lucide-react';
import { DEFAULT_SUBJECTS } from '../../types';

interface NoteClassItem {
  id: string;
  label: string;
  subtitle: string;
  cardGradient: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  arrowBg: string;
  arrowColor: string;
  shadow: string;
}

const NOTE_CLASSES: NoteClassItem[] = [
  {
    id: '12th',
    label: '12th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #e3effe 0%, #edf5ff 45%, #e1eefe 100%)',
    borderColor: 'border-[#bfdbfe]/80',
    iconBg: 'bg-[#dbeafe]',
    iconColor: '#1d4ed8',
    textColor: 'text-[#1d4ed8]',
    arrowBg: 'bg-[#dbeafe]',
    arrowColor: '#1d4ed8',
    shadow: 'shadow-[0_4px_16px_rgba(29,78,216,0.06)]',
  },
  {
    id: '11th',
    label: '11th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 45%, #f1e6ff 100%)',
    borderColor: 'border-[#e9d5ff]/80',
    iconBg: 'bg-[#ede9fe]',
    iconColor: '#7c3aed',
    textColor: 'text-[#7c3aed]',
    arrowBg: 'bg-[#ede9fe]',
    arrowColor: '#7c3aed',
    shadow: 'shadow-[0_4px_16px_rgba(124,58,237,0.06)]',
  },
  {
    id: '10th',
    label: '10th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #ffedd5 0%, #fff7ed 45%, #ffebd5 100%)',
    borderColor: 'border-[#fed7aa]/80',
    iconBg: 'bg-[#ffedd5]',
    iconColor: '#ea580c',
    textColor: 'text-[#ea580c]',
    arrowBg: 'bg-[#ffedd5]',
    arrowColor: '#ea580c',
    shadow: 'shadow-[0_4px_16px_rgba(234,88,12,0.06)]',
  },
  {
    id: '9th',
    label: '9th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fff1f2 45%, #ffe4ec 100%)',
    borderColor: 'border-[#fecdd3]/80',
    iconBg: 'bg-[#fce7f3]',
    iconColor: '#db2777',
    textColor: 'text-[#db2777]',
    arrowBg: 'bg-[#fce7f3]',
    arrowColor: '#db2777',
    shadow: 'shadow-[0_4px_16px_rgba(219,39,119,0.06)]',
  },
  {
    id: '6th-8th',
    label: '6th–8th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdf4 45%, #dcfce7 100%)',
    borderColor: 'border-[#99f6e4]/80',
    iconBg: 'bg-[#ccfbf1]',
    iconColor: '#0d9488',
    textColor: 'text-[#0d9488]',
    arrowBg: 'bg-[#ccfbf1]',
    arrowColor: '#0d9488',
    shadow: 'shadow-[0_4px_16px_rgba(13,148,136,0.06)]',
  },
  {
    id: '1st-5th',
    label: '1st–5th Class Notes',
    subtitle: 'Tap to view subjects',
    cardGradient: 'linear-gradient(135deg, #fef9c3 0%, #fefce8 45%, #fef3c7 100%)',
    borderColor: 'border-[#fde68a]/80',
    iconBg: 'bg-[#fef3c7]',
    iconColor: '#b45309',
    textColor: 'text-[#b45309]',
    arrowBg: 'bg-[#fef3c7]',
    arrowColor: '#b45309',
    shadow: 'shadow-[0_4px_16px_rgba(180,83,9,0.06)]',
  },
];

/* ─────────────────────────────────────────────────────────────
   BACKGROUND EDUCATIONAL DOODLES PATTERN (Subtle line-art)
───────────────────────────────────────────────────────────── */
function EducationalBackgroundPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 900"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="pastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
        </filter>
      </defs>

      {/* Floating Gentle Pastel Wash Blooms */}
      <circle cx="35" cy="320" r="55" fill="#bae6fd" opacity="0.4" filter="url(#pastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#pastelGlow)" />
      <circle cx="30" cy="490" r="60" fill="#fed7aa" opacity="0.35" filter="url(#pastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#pastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.4" filter="url(#pastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.38" filter="url(#pastelGlow)" />

      {/* ── LEFT MARGIN DOODLES ── */}
      {/* Set Square / Triangle Ruler */}
      <g transform="translate(8, 290)" stroke="#60a5fa" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 2 46 L 36 46 L 2 4 Z" />
        <path d="M 7 41 L 26 41 L 7 15 Z" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="2" y1="20" x2="6" y2="20" />
        <line x1="2" y1="28" x2="6" y2="28" />
        <line x1="2" y1="36" x2="6" y2="36" />
      </g>

      {/* Lightbulb outline */}
      <g transform="translate(10, 395)" stroke="#fbbf24" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      {/* DNA Helix */}
      <g transform="translate(10, 490)" stroke="#ec4899" strokeOpacity="0.22" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
        <line x1="5" y1="6" x2="13" y2="6" />
        <line x1="7" y1="18" x2="11" y2="18" />
        <line x1="5" y1="30" x2="13" y2="30" />
        <line x1="7" y1="42" x2="11" y2="42" />
      </g>

      {/* Spiral Notebook */}
      <g transform="translate(8, 595)" stroke="#3b82f6" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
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
      <text x="14" y="695" fill="#10b981" fillOpacity="0.25" fontSize="16" fontFamily="serif" fontWeight="bold">π</text>
      <text x="22" y="735" fill="#f59e0b" fillOpacity="0.25" fontSize="14" fontFamily="serif" fontWeight="bold">∑</text>
      <text x="12" y="775" fill="#8b5cf6" fillOpacity="0.25" fontSize="16" fontFamily="serif">∞</text>

      {/* ── RIGHT MARGIN DOODLES ── */}
      {/* Chemical Benzene Ring with Methyl Group */}
      <g transform="translate(385, 290)" stroke="#8b5cf6" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
        <line x1="8" y1="11" x2="8" y2="21" />
        <line x1="24" y1="11" x2="16" y2="6" />
        <line x1="16" y1="26" x2="24" y2="21" />
        <line x1="28" y1="16" x2="35" y2="16" />
        <circle cx="36" cy="16" r="1.6" fill="#8b5cf6" fillOpacity="0.3" />
      </g>

      {/* Chemistry Erlenmeyer Flask */}
      <g transform="translate(387, 400)" stroke="#06b6d4" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 12 0 L 18 0 M 15 0 L 15 8 L 24 24 A 3 3 0 0 1 21 28 L 9 28 A 3 3 0 0 1 6 24 L 15 8" />
        <path d="M 8 22 Q 15 20 22 22" />
        <circle cx="13" cy="17" r="1.3" fill="#06b6d4" fillOpacity="0.3" />
        <circle cx="17" cy="15" r="1.1" fill="#06b6d4" fillOpacity="0.3" />
      </g>
      <text x="388" y="450" fill="#0ea5e9" fillOpacity="0.26" fontSize="11" fontFamily="sans-serif" fontWeight="bold">H₂O</text>

      {/* Atom Model with Orbiting Electrons */}
      <g transform="translate(385, 510)" stroke="#6366f1" strokeOpacity="0.26" fill="none" strokeWidth="1.3">
        <circle cx="15" cy="15" r="2.6" fill="#6366f1" fillOpacity="0.35" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(60 15 15)" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(120 15 15)" />
        <circle cx="29" cy="15" r="1.3" fill="#6366f1" fillOpacity="0.4" />
        <circle cx="8" cy="8" r="1.3" fill="#6366f1" fillOpacity="0.4" />
      </g>

      {/* Open Book Outline */}
      <g transform="translate(385, 625)" stroke="#db2777" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
        <path d="M 2 7 Q 10 4 18 6 L 18 21 Q 10 18 2 22 Z" />
        <path d="M 18 6 Q 26 4 34 7 L 34 22 Q 26 18 18 21 Z" />
      </g>
      <text x="388" y="675" fill="#a855f7" fillOpacity="0.25" fontSize="10" fontFamily="sans-serif">CH₃</text>

      {/* Math Floating Operators */}
      <text x="390" y="745" fill="#3b82f6" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">+</text>
      <text x="393" y="780" fill="#ec4899" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">×</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER ARTWORK (Pastel Waves, 3D Books, Lightbulb, Leaves, Doodles)
───────────────────────────────────────────────────────────── */
function NotesHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[185px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 185"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="headerGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="waveTop1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="waveTop2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="bookBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id="bookCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id="bookPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Overall pastel sky background */}
      <rect width="420" height="185" fill="url(#headerGrad1)" />

      {/* Top curved pastel decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 50 Q 345 88 275 62 T 130 52 Q 55 78 0 54 Z"
        fill="url(#waveTop1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 34 Q 355 68 280 42 T 110 46 L 0 28 Z"
        fill="url(#waveTop2)"
      />
      <path
        d="M 180 0 Q 255 48 340 32 T 420 48 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.38"
      />

      {/* ── SCIENCE DOODLES IN HEADER ── */}
      {/* Paper Airplane gliding up-left */}
      <g transform="translate(205, 30) rotate(-18)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 22 0 L 15 22 L 9 13 Z" fill="rgba(255,255,255,0.7)" />
        <line x1="22" y1="0" x2="9" y2="13" />
        {/* Dashed motion trail */}
        <path d="M -2 15 Q -10 18 -18 16" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* Benzene chemical structure doodle (top-left of center) */}
      <g transform="translate(135, 24)" stroke="#93c5fd" strokeWidth="1.1" fill="none" opacity="0.6">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
        <circle cx="12" cy="12" r="4.5" strokeDasharray="2,2" />
      </g>

      {/* H2O Chemical Formula */}
      <text x="312" y="38" fill="#60a5fa" fillOpacity="0.75" fontSize="13" fontFamily="sans-serif" fontWeight="bold">H₂O</text>

      {/* Atom diagram (top right) */}
      <g transform="translate(362, 38)" stroke="#818cf8" strokeWidth="1.1" fill="none" opacity="0.65">
        <circle cx="14" cy="14" r="2.8" fill="#818cf8" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="13" ry="5" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(120 14 14)" />
        <circle cx="26" cy="14" r="1.2" fill="#818cf8" />
      </g>

      {/* Twinkling sparkles / stars */}
      <g fill="#facc15" opacity="0.8">
        <path d="M 252 28 Q 252 32 255 32 Q 252 32 252 36 Q 252 32 249 32 Q 252 32 252 28 Z" />
        <path d="M 395 72 Q 395 75 398 75 Q 395 75 395 78 Q 395 75 392 75 Q 395 75 395 72 Z" />
        <circle cx="218" cy="16" r="1.5" fill="#60a5fa" />
        <circle cx="348" cy="22" r="1.5" fill="#f472b6" />
      </g>

      {/* ── TOP-RIGHT ARTWORK: OPEN NOTEBOOK, 3D BOOKS, LIGHTBULB, LEAVES ── */}

      {/* 1. Open Fanned Spiral Notebook in background */}
      <g transform="translate(265, 45) rotate(14)">
        {/* Notebook pages */}
        <rect x="0" y="0" width="85" height="65" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" opacity="0.95" />
        <line x1="8" y1="12" x2="77" y2="12" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="8" y1="20" x2="77" y2="20" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="8" y1="28" x2="77" y2="28" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="8" y1="36" x2="77" y2="36" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="8" y1="44" x2="77" y2="44" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="8" y1="52" x2="70" y2="52" stroke="#e2e8f0" strokeWidth="1" />
        {/* Spiral wire ring loops */}
        <circle cx="8" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="20" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="32" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="44" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="56" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="68" cy="3" r="2.2" fill="#94a3b8" />
        <circle cx="80" cy="3" r="2.2" fill="#94a3b8" />
      </g>

      {/* 2. Foliage Leaves sprouting around books */}
      <g fill="#22c55e" opacity="0.85">
        {/* Left foliage sprig */}
        <path d="M 268 118 Q 256 108 260 96 Q 268 106 268 118 Z" />
        <path d="M 266 122 Q 252 120 250 110 Q 262 112 266 122 Z" />
        {/* Right foliage sprig */}
        <path d="M 390 128 Q 402 116 400 102 Q 392 112 390 128 Z" />
        <path d="M 392 134 Q 406 130 408 120 Q 398 122 392 134 Z" />
      </g>

      {/* 3. Stack of 3 Books */}
      <g transform="translate(270, 95)">
        {/* Drop shadow beneath stack */}
        <ellipse cx="60" cy="54" rx="58" ry="8" fill="#1e293b" opacity="0.12" filter="url(#pastelGlow)" />

        {/* BOTTOM BOOK: Coral/Salmon Pink Book */}
        <g transform="translate(4, 30)">
          {/* Book base cover */}
          <rect x="0" y="0" width="112" height="18" rx="4" fill="url(#bookPinkGrad)" />
          {/* White pages block */}
          <rect x="4" y="2" width="104" height="12" rx="2" fill="#ffffff" />
          {/* Page lines */}
          <line x1="6" y1="6" x2="104" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="6" y1="10" x2="104" y2="10" stroke="#f1f5f9" strokeWidth="1" />
          {/* Pink spine edge */}
          <rect x="0" y="0" width="14" height="18" rx="4" fill="#e11d48" />
        </g>

        {/* MIDDLE BOOK: Soft Powder Blue Book */}
        <g transform="translate(10, 16)">
          {/* Book base cover */}
          <rect x="0" y="0" width="104" height="17" rx="4" fill="url(#bookCyanGrad)" />
          {/* White pages block */}
          <rect x="4" y="2" width="96" height="11" rx="2" fill="#ffffff" />
          {/* Page lines */}
          <line x1="6" y1="6" x2="96" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          {/* Cyan spine edge */}
          <rect x="0" y="0" width="13" height="17" rx="4" fill="#0284c7" />
        </g>

        {/* TOP BOOK: Royal Sky Blue Book */}
        <g transform="translate(16, 2)">
          {/* Book base cover */}
          <rect x="0" y="0" width="96" height="17" rx="4" fill="url(#bookBlueGrad)" />
          {/* White pages block */}
          <rect x="4" y="2" width="88" height="11" rx="2" fill="#ffffff" />
          {/* Page lines */}
          <line x1="6" y1="6" x2="88" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          {/* Royal blue spine edge */}
          <rect x="0" y="0" width="12" height="17" rx="4" fill="#1d4ed8" />
          {/* Bookmark ribbon hanging out */}
          <path d="M 68 15 L 74 15 L 74 25 L 71 22 L 68 25 Z" fill="#fbbf24" />
        </g>
      </g>

      {/* 4. Glowing Cartoon Lightbulb floating above books */}
      <g transform="translate(262, 28)">
        {/* Soft yellow radial aura */}
        <circle cx="16" cy="16" r="22" fill="url(#bulbGlow)" />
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
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   BOTTOM NAVIGATION BAR (Exact match to reference)
   - Left: Notes (Active: soft blue bg, blue book icon, blue label)
   - Center: Home (Inactive: soft gray bg, slate home icon, slate label)
   - Right: Profile (Inactive: soft purple-gray bg, slate user icon, slate label)
───────────────────────────────────────────────────────────── */
function NotesBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 rounded-t-[30px] shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="max-w-md mx-auto flex items-center justify-between px-6 h-[70px]">
        {/* Notes — Active Tab */}
        <NavLink
          to="/notes"
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div className="w-14 h-9 rounded-2xl bg-[#dbeafe] flex items-center justify-center transition-colors shadow-xs">
            <BookOpen size={21} strokeWidth={2.2} className="text-[#2563eb]" />
          </div>
          <span className="text-[11px] font-bold text-[#2563eb] mt-1">
            Notes
          </span>
        </NavLink>

        {/* Home — Inactive Tab */}
        <NavLink
          to="/"
          end
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div className="w-14 h-9 rounded-2xl bg-[#f1f3f7] hover:bg-slate-200/60 flex items-center justify-center transition-colors">
            <Home size={21} strokeWidth={2} className="text-[#8c9ba8]" />
          </div>
          <span className="text-[11px] font-semibold text-[#8c9ba8] mt-1">
            Home
          </span>
        </NavLink>

        {/* Profile — Inactive Tab */}
        <NavLink
          to="/profile"
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div className="w-14 h-9 rounded-2xl bg-[#f5f3f9] hover:bg-slate-200/60 flex items-center justify-center transition-colors">
            <User size={21} strokeWidth={2} className="text-[#8c9ba8]" />
          </div>
          <span className="text-[11px] font-semibold text-[#8c9ba8] mt-1">
            Profile
          </span>
        </NavLink>
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN NOTES & SYLLABUS PAGE COMPONENT
───────────────────────────────────────────────────────────── */
export default function NotesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const filtered = NOTE_CLASSES.filter(c => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    if (c.label.toLowerCase().includes(q)) return true;
    const subjects = DEFAULT_SUBJECTS[c.id] || [];
    return subjects.some(s => s.toLowerCase().includes(q));
  });

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      {/* Background Educational Line Doodles Pattern */}
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-4 px-4 z-10 overflow-hidden">
        {/* Whimsical Header Artwork (waves, books, lightbulb, leaves) */}
        <NotesHeaderArt />

        <div className="relative z-10">
          {/* Back Button */}
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-2xl bg-white/85 backdrop-blur-xs border border-blue-100/80 shadow-[0_2px_8px_rgba(37,99,235,0.08)] flex items-center justify-center cursor-pointer hover:bg-white active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#2563eb] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Title & Subtitle */}
          <div className="mt-3.5 pr-28">
            <h1 className="text-[27px] font-extrabold text-[#0e1d40] tracking-tight leading-tight">
              Notes &amp; Syllabus
            </h1>
            <p className="text-[13.5px] font-medium text-[#536582] leading-snug mt-0.5">
              Manage class notes and study material
            </p>
          </div>
        </div>
      </header>

      {/* ── SEARCH BAR ── */}
      <div className="relative z-20 px-4 mt-1 mb-3.5">
        <div className="bg-white rounded-full shadow-[0_4px_18px_rgba(29,78,216,0.06)] border border-slate-100/90 flex items-center px-4 py-3 gap-2.5 transition-shadow hover:shadow-[0_6px_22px_rgba(29,78,216,0.1)]">
          <Search size={18} className="text-slate-400 flex-shrink-0" strokeWidth={2.2} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by subject or chapter..."
            className="flex-1 text-[13.5px] text-slate-800 placeholder-slate-400 outline-none bg-transparent font-medium"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-slate-400 hover:text-slate-600 text-lg leading-none px-1"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* ── CLASS NOTES CARDS LIST ── */}
      <main className="relative z-10 flex-1 px-4 pb-28">
        <div className="space-y-3.5">
          {filtered.map(cls => (
            <button
              key={cls.id}
              type="button"
              onClick={() => navigate(`/notes/${cls.id}`)}
              style={{ background: cls.cardGradient }}
              className={`relative w-full rounded-[24px] border ${cls.borderColor} ${cls.shadow} p-3.5 flex items-center gap-3.5 text-left transition-all duration-200 active:scale-[0.98] cursor-pointer hover:shadow-md overflow-hidden`}
            >
              {/* Inner Soft Organic Wave Swoosh Graphic */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none rounded-[24px] overflow-hidden"
                preserveAspectRatio="none"
                viewBox="0 0 360 84"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 125 84 Q 180 62 225 46 T 360 12 L 360 84 Z"
                  fill="rgba(255, 255, 255, 0.55)"
                />
                <path
                  d="M 190 84 Q 250 58 295 38 T 360 22 L 360 84 Z"
                  fill="rgba(255, 255, 255, 0.35)"
                />
              </svg>

              {/* Left Rounded-Square Book Icon Container */}
              <div
                className={`relative z-10 w-13 h-13 ${cls.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs`}
              >
                <BookOpen size={24} strokeWidth={2.2} style={{ color: cls.iconColor }} />
              </div>

              {/* Center Title and Subtitle Text */}
              <div className="relative z-10 flex-1 min-w-0">
                <p className={`font-bold ${cls.textColor} text-[16.5px] leading-tight truncate`}>
                  {cls.label}
                </p>
                <p className="text-[12px] text-slate-500 font-normal mt-0.5">
                  {cls.subtitle}
                </p>
              </div>

              {/* Right Circular Arrow Button */}
              <div
                className={`relative z-10 w-8.5 h-8.5 ${cls.arrowBg} rounded-full flex items-center justify-center flex-shrink-0 shadow-xs`}
              >
                <ChevronRight size={18} strokeWidth={2.5} style={{ color: cls.arrowColor }} />
              </div>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="bg-white/80 backdrop-blur-xs rounded-2xl p-8 text-center border border-slate-100 shadow-sm mt-4">
              <p className="text-slate-600 font-semibold text-sm">No class notes found</p>
              <p className="text-slate-400 text-xs mt-1">Try searching with a different term</p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </main>

      {/* ── BOTTOM NAVIGATION BAR ── */}
      <NotesBottomNav />
    </div>
  );
}

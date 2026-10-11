import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import {
  Plus,
  Trash2,
  ChevronLeft,
  BookOpen,
  Home,
  User,
  Atom,
  FlaskConical,
  Dna,
  Globe,
  Leaf,
  Laptop,
  GraduationCap,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { CLASS_DISPLAY, ClassType, DEFAULT_SUBJECTS } from '../../types';

interface Subject {
  id: string;
  subject: string;
  display_order: number;
}

interface SubjectTheme {
  cardGradient: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  deleteBg: string;
  shadow: string;
  iconType: 'atom' | 'flask' | 'dna' | 'math' | 'hindi' | 'book' | 'globe' | 'leaf' | 'laptop' | 'cap';
}

function getSubjectTheme(subjectName: string, index: number): SubjectTheme {
  const s = subjectName.toLowerCase().trim();

  // 1. Physics (Royal Blue / Atom)
  if (s.includes('physic')) {
    return {
      cardGradient: 'linear-gradient(135deg, #e3effe 0%, #edf5ff 45%, #e1eefe 100%)',
      borderColor: 'border-[#bfdbfe]/80',
      iconBg: 'bg-[#dbeafe]',
      iconColor: '#2563eb',
      textColor: 'text-[#2563eb]',
      deleteBg: 'bg-[#dbeafe]',
      shadow: 'shadow-[0_4px_16px_rgba(37,99,235,0.06)]',
      iconType: 'atom',
    };
  }

  // 2. Chemistry (Lavender / Purple / Flask)
  if (s.includes('chem')) {
    return {
      cardGradient: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 45%, #f1e6ff 100%)',
      borderColor: 'border-[#e9d5ff]/80',
      iconBg: 'bg-[#ede9fe]',
      iconColor: '#7c3aed',
      textColor: 'text-[#7c3aed]',
      deleteBg: 'bg-[#ede9fe]',
      shadow: 'shadow-[0_4px_16px_rgba(124,58,237,0.06)]',
      iconType: 'flask',
    };
  }

  // 3. Biology (Pink / DNA)
  if (s.includes('bio') || s.includes('botan') || s.includes('zool')) {
    return {
      cardGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fff1f2 45%, #ffe4ec 100%)',
      borderColor: 'border-[#fecdd3]/80',
      iconBg: 'bg-[#fce7f3]',
      iconColor: '#db2777',
      textColor: 'text-[#db2777]',
      deleteBg: 'bg-[#fce7f3]',
      shadow: 'shadow-[0_4px_16px_rgba(219,39,119,0.06)]',
      iconType: 'dna',
    };
  }

  // 4. Mathematics (Mint / Teal / Radical √x)
  if (s.includes('math') || s.includes('calc') || s.includes('algebra') || s.includes('geom')) {
    return {
      cardGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdf4 45%, #dcfce7 100%)',
      borderColor: 'border-[#99f6e4]/80',
      iconBg: 'bg-[#ccfbf1]',
      iconColor: '#0d9488',
      textColor: 'text-[#0d9488]',
      deleteBg: 'bg-[#ccfbf1]',
      shadow: 'shadow-[0_4px_16px_rgba(13,148,136,0.06)]',
      iconType: 'math',
    };
  }

  // 5. Hindi (Green / Devanagari "अ")
  if (s.includes('hind')) {
    return {
      cardGradient: 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 45%, #dcfce7 100%)',
      borderColor: 'border-[#bbf7d0]/80',
      iconBg: 'bg-[#dcfce7]',
      iconColor: '#059669',
      textColor: 'text-[#059669]',
      deleteBg: 'bg-[#dcfce7]',
      shadow: 'shadow-[0_4px_16px_rgba(5,150,105,0.06)]',
      iconType: 'hindi',
    };
  }

  // 6. English (Golden Amber / Open Book)
  if (s.includes('eng')) {
    return {
      cardGradient: 'linear-gradient(135deg, #fef9c3 0%, #fefce8 45%, #fef3c7 100%)',
      borderColor: 'border-[#fde68a]/80',
      iconBg: 'bg-[#fef3c7]',
      iconColor: '#b45309',
      textColor: 'text-[#b45309]',
      deleteBg: 'bg-[#fef3c7]',
      shadow: 'shadow-[0_4px_16px_rgba(180,83,9,0.06)]',
      iconType: 'book',
    };
  }

  // 7. Social Science / History / Geography / Civics (Periwinkle / Globe)
  if (s.includes('social') || s.includes('sst') || s.includes('hist') || s.includes('geog') || s.includes('civic')) {
    return {
      cardGradient: 'linear-gradient(135deg, #e0e7ff 0%, #eef2ff 45%, #e0e7ff 100%)',
      borderColor: 'border-[#c7d2fe]/80',
      iconBg: 'bg-[#e0e7ff]',
      iconColor: '#4f46e5',
      textColor: 'text-[#4f46e5]',
      deleteBg: 'bg-[#e0e7ff]',
      shadow: 'shadow-[0_4px_16px_rgba(79,70,229,0.06)]',
      iconType: 'globe',
    };
  }

  // 8. General Science (Sky Blue / Atom)
  if (s.includes('sci')) {
    return {
      cardGradient: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 45%, #e0f2fe 100%)',
      borderColor: 'border-[#bae6fd]/80',
      iconBg: 'bg-[#e0f2fe]',
      iconColor: '#0284c7',
      textColor: 'text-[#0284c7]',
      deleteBg: 'bg-[#e0f2fe]',
      shadow: 'shadow-[0_4px_16px_rgba(2,132,199,0.06)]',
      iconType: 'atom',
    };
  }

  // 9. EVS / Environment (Mint / Leaf)
  if (s.includes('evs') || s.includes('env')) {
    return {
      cardGradient: 'linear-gradient(135deg, #d1fae5 0%, #ecfdf5 45%, #d1fae5 100%)',
      borderColor: 'border-[#a7f3d0]/80',
      iconBg: 'bg-[#d1fae5]',
      iconColor: '#059669',
      textColor: 'text-[#059669]',
      deleteBg: 'bg-[#d1fae5]',
      shadow: 'shadow-[0_4px_16px_rgba(5,150,105,0.06)]',
      iconType: 'leaf',
    };
  }

  // 10. Computer / IT (Cyan / Laptop)
  if (s.includes('comp') || s.includes('it') || s.includes('cs') || s.includes('info')) {
    return {
      cardGradient: 'linear-gradient(135deg, #cffafe 0%, #ecfeff 45%, #cffafe 100%)',
      borderColor: 'border-[#a5f3fc]/80',
      iconBg: 'bg-[#cffafe]',
      iconColor: '#0891b2',
      textColor: 'text-[#0891b2]',
      deleteBg: 'bg-[#cffafe]',
      shadow: 'shadow-[0_4px_16px_rgba(8,145,178,0.06)]',
      iconType: 'laptop',
    };
  }

  // Harmonious cycle fallback for custom subjects
  const fallbackThemes: SubjectTheme[] = [
    {
      cardGradient: 'linear-gradient(135deg, #e3effe 0%, #edf5ff 45%, #e1eefe 100%)',
      borderColor: 'border-[#bfdbfe]/80',
      iconBg: 'bg-[#dbeafe]',
      iconColor: '#2563eb',
      textColor: 'text-[#2563eb]',
      deleteBg: 'bg-[#dbeafe]',
      shadow: 'shadow-[0_4px_16px_rgba(37,99,235,0.06)]',
      iconType: 'book',
    },
    {
      cardGradient: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 45%, #f1e6ff 100%)',
      borderColor: 'border-[#e9d5ff]/80',
      iconBg: 'bg-[#ede9fe]',
      iconColor: '#7c3aed',
      textColor: 'text-[#7c3aed]',
      deleteBg: 'bg-[#ede9fe]',
      shadow: 'shadow-[0_4px_16px_rgba(124,58,237,0.06)]',
      iconType: 'cap',
    },
    {
      cardGradient: 'linear-gradient(135deg, #ffedd5 0%, #fff7ed 45%, #ffebd5 100%)',
      borderColor: 'border-[#fed7aa]/80',
      iconBg: 'bg-[#ffedd5]',
      iconColor: '#ea580c',
      textColor: 'text-[#ea580c]',
      deleteBg: 'bg-[#ffedd5]',
      shadow: 'shadow-[0_4px_16px_rgba(234,88,12,0.06)]',
      iconType: 'book',
    },
    {
      cardGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fff1f2 45%, #ffe4ec 100%)',
      borderColor: 'border-[#fecdd3]/80',
      iconBg: 'bg-[#fce7f3]',
      iconColor: '#db2777',
      textColor: 'text-[#db2777]',
      deleteBg: 'bg-[#fce7f3]',
      shadow: 'shadow-[0_4px_16px_rgba(219,39,119,0.06)]',
      iconType: 'book',
    },
    {
      cardGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdf4 45%, #dcfce7 100%)',
      borderColor: 'border-[#99f6e4]/80',
      iconBg: 'bg-[#ccfbf1]',
      iconColor: '#0d9488',
      textColor: 'text-[#0d9488]',
      deleteBg: 'bg-[#ccfbf1]',
      shadow: 'shadow-[0_4px_16px_rgba(13,148,136,0.06)]',
      iconType: 'leaf',
    },
    {
      cardGradient: 'linear-gradient(135deg, #fef9c3 0%, #fefce8 45%, #fef3c7 100%)',
      borderColor: 'border-[#fde68a]/80',
      iconBg: 'bg-[#fef3c7]',
      iconColor: '#b45309',
      textColor: 'text-[#b45309]',
      deleteBg: 'bg-[#fef3c7]',
      shadow: 'shadow-[0_4px_16px_rgba(180,83,9,0.06)]',
      iconType: 'cap',
    },
  ];

  return fallbackThemes[index % fallbackThemes.length];
}

function SubjectIcon({ iconType, color }: { iconType: string; color: string }) {
  switch (iconType) {
    case 'atom':
      return <Atom size={24} strokeWidth={2.2} style={{ color }} />;
    case 'flask':
      return <FlaskConical size={24} strokeWidth={2.2} style={{ color }} />;
    case 'dna':
      return <Dna size={24} strokeWidth={2.2} style={{ color }} />;
    case 'math':
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 13.5l3.5 7 5.5-17.5h9" />
          <path d="M15.5 11l4.5 5.5m0-5.5l-4.5 5.5" />
        </svg>
      );
    case 'hindi':
      return (
        <span
          className="text-[23px] font-black leading-none select-none"
          style={{ color, fontFamily: 'system-ui, sans-serif' }}
        >
          अ
        </span>
      );
    case 'book':
      return <BookOpen size={24} strokeWidth={2.2} style={{ color }} />;
    case 'globe':
      return <Globe size={24} strokeWidth={2.2} style={{ color }} />;
    case 'leaf':
      return <Leaf size={24} strokeWidth={2.2} style={{ color }} />;
    case 'laptop':
      return <Laptop size={24} strokeWidth={2.2} style={{ color }} />;
    case 'cap':
    default:
      return <GraduationCap size={24} strokeWidth={2.2} style={{ color }} />;
  }
}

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
        <filter id="classPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
        </filter>
      </defs>

      {/* Floating Gentle Pastel Wash Blooms */}
      <circle cx="35" cy="320" r="55" fill="#bae6fd" opacity="0.4" filter="url(#classPastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#classPastelGlow)" />
      <circle cx="30" cy="490" r="60" fill="#fed7aa" opacity="0.35" filter="url(#classPastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#classPastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.4" filter="url(#classPastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.38" filter="url(#classPastelGlow)" />

      {/* ── LEFT MARGIN DOODLES ── */}
      <g transform="translate(8, 290)" stroke="#60a5fa" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 2 46 L 36 46 L 2 4 Z" />
        <path d="M 7 41 L 26 41 L 7 15 Z" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="2" y1="20" x2="6" y2="20" />
        <line x1="2" y1="28" x2="6" y2="28" />
        <line x1="2" y1="36" x2="6" y2="36" />
      </g>

      <g transform="translate(10, 395)" stroke="#fbbf24" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      <g transform="translate(10, 490)" stroke="#ec4899" strokeOpacity="0.22" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
        <line x1="5" y1="6" x2="13" y2="6" />
        <line x1="7" y1="18" x2="11" y2="18" />
        <line x1="5" y1="30" x2="13" y2="30" />
        <line x1="7" y1="42" x2="11" y2="42" />
      </g>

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

      <text x="14" y="695" fill="#10b981" fillOpacity="0.25" fontSize="16" fontFamily="serif" fontWeight="bold">π</text>
      <text x="22" y="735" fill="#f59e0b" fillOpacity="0.25" fontSize="14" fontFamily="serif" fontWeight="bold">∑</text>
      <text x="12" y="775" fill="#8b5cf6" fillOpacity="0.25" fontSize="16" fontFamily="serif">∞</text>

      {/* ── RIGHT MARGIN DOODLES ── */}
      <g transform="translate(385, 290)" stroke="#8b5cf6" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
        <line x1="8" y1="11" x2="8" y2="21" />
        <line x1="24" y1="11" x2="16" y2="6" />
        <line x1="16" y1="26" x2="24" y2="21" />
        <line x1="28" y1="16" x2="35" y2="16" />
        <circle cx="36" cy="16" r="1.6" fill="#8b5cf6" fillOpacity="0.3" />
      </g>

      <g transform="translate(387, 400)" stroke="#06b6d4" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 12 0 L 18 0 M 15 0 L 15 8 L 24 24 A 3 3 0 0 1 21 28 L 9 28 A 3 3 0 0 1 6 24 L 15 8" />
        <path d="M 8 22 Q 15 20 22 22" />
        <circle cx="13" cy="17" r="1.3" fill="#06b6d4" fillOpacity="0.3" />
        <circle cx="17" cy="15" r="1.1" fill="#06b6d4" fillOpacity="0.3" />
      </g>
      <text x="388" y="450" fill="#0ea5e9" fillOpacity="0.26" fontSize="11" fontFamily="sans-serif" fontWeight="bold">H₂O</text>

      <g transform="translate(385, 510)" stroke="#6366f1" strokeOpacity="0.26" fill="none" strokeWidth="1.3">
        <circle cx="15" cy="15" r="2.6" fill="#6366f1" fillOpacity="0.35" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(60 15 15)" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(120 15 15)" />
        <circle cx="29" cy="15" r="1.3" fill="#6366f1" fillOpacity="0.4" />
        <circle cx="8" cy="8" r="1.3" fill="#6366f1" fillOpacity="0.4" />
      </g>

      <g transform="translate(385, 625)" stroke="#db2777" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
        <path d="M 2 7 Q 10 4 18 6 L 18 21 Q 10 18 2 22 Z" />
        <path d="M 18 6 Q 26 4 34 7 L 34 22 Q 26 18 18 21 Z" />
      </g>
      <text x="388" y="675" fill="#a855f7" fillOpacity="0.25" fontSize="10" fontFamily="sans-serif">CH₃</text>

      <text x="390" y="745" fill="#3b82f6" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">+</text>
      <text x="393" y="780" fill="#ec4899" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">×</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER ARTWORK (Waves, E=mc², H2O, Books, Lightbulb, Leaves)
───────────────────────────────────────────────────────────── */
function ClassHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[180px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 180"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="classHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="classWaveTop1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="classWaveTop2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="bookBlueGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id="bookCyanGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id="bookPinkGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id="bulbGlow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pastel sky base */}
      <rect width="420" height="180" fill="url(#classHeaderGrad)" />

      {/* Top curved pastel decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 48 Q 345 84 275 60 T 130 50 Q 55 75 0 52 Z"
        fill="url(#classWaveTop1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 32 Q 355 65 280 40 T 110 44 L 0 26 Z"
        fill="url(#classWaveTop2)"
      />
      <path
        d="M 180 0 Q 255 45 340 30 T 420 45 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.38"
      />

      {/* ── SCIENCE DOODLES IN HEADER ── */}
      {/* E = mc² Formula (top left / center) */}
      <text
        x="142"
        y="38"
        fill="#60a5fa"
        fillOpacity="0.75"
        fontSize="14"
        fontFamily="serif"
        fontStyle="italic"
        fontWeight="bold"
      >
        E = mc²
      </text>

      {/* H2O (left doodle) */}
      <text
        x="92"
        y="25"
        fill="#60a5fa"
        fillOpacity="0.5"
        fontSize="10"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        H₂O
      </text>

      {/* Paper Airplane gliding left */}
      <g transform="translate(210, 26) rotate(-18)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 22 0 L 15 22 L 9 13 Z" fill="rgba(255,255,255,0.7)" />
        <line x1="22" y1="0" x2="9" y2="13" />
        <path d="M -2 15 Q -10 18 -18 16" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* H2O (right doodle) */}
      <text
        x="320"
        y="30"
        fill="#60a5fa"
        fillOpacity="0.75"
        fontSize="12"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        H₂O
      </text>

      {/* Atom diagram (top right) */}
      <g transform="translate(365, 30)" stroke="#818cf8" strokeWidth="1.1" fill="none" opacity="0.65">
        <circle cx="14" cy="14" r="2.8" fill="#818cf8" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="13" ry="5" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(120 14 14)" />
        <circle cx="26" cy="14" r="1.2" fill="#818cf8" />
      </g>

      {/* Stack of 3 Books on Right */}
      <g transform="translate(270, 75)">
        <ellipse cx="60" cy="54" rx="58" ry="8" fill="#1e293b" opacity="0.1" />

        {/* Bottom Pink/Salmon Book */}
        <g transform="translate(4, 30)">
          <rect x="0" y="0" width="108" height="17" rx="4" fill="url(#bookPinkGrad2)" />
          <rect x="4" y="2" width="100" height="12" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="100" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="14" height="17" rx="4" fill="#e11d48" />
        </g>

        {/* Middle Cyan Book */}
        <g transform="translate(10, 16)">
          <rect x="0" y="0" width="100" height="16" rx="4" fill="url(#bookCyanGrad2)" />
          <rect x="4" y="2" width="92" height="10" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="92" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="13" height="16" rx="4" fill="#0284c7" />
        </g>

        {/* Top Royal Blue Book */}
        <g transform="translate(16, 2)">
          <rect x="0" y="0" width="92" height="16" rx="4" fill="url(#bookBlueGrad2)" />
          <rect x="4" y="2" width="84" height="10" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="84" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="12" height="16" rx="4" fill="#1d4ed8" />
          <path d="M 64 14 L 70 14 L 70 24 L 67 21 L 64 24 Z" fill="#fbbf24" />
        </g>
      </g>

      {/* Foliage leaves */}
      <g fill="#22c55e" opacity="0.8">
        <path d="M 268 98 Q 256 88 260 76 Q 268 86 268 98 Z" />
        <path d="M 266 102 Q 252 100 250 90 Q 262 92 266 102 Z" />
        <path d="M 390 108 Q 402 96 400 82 Q 392 92 390 108 Z" />
      </g>

      {/* Glowing Lightbulb */}
      <g transform="translate(262, 16)">
        <circle cx="16" cy="16" r="20" fill="url(#bulbGlow2)" />
        <line x1="16" y1="-1" x2="16" y2="-5" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="6" x2="-2" y2="3" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="6" x2="34" y2="3" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="-1" y1="18" x2="-5" y2="18" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="33" y1="18" x2="37" y2="18" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M 9 16 C 9 10 12 7 16 7 C 20 7 23 10 23 16 C 23 19 21 21 21 24 L 11 24 C 11 21 9 19 9 16 Z"
          fill="#fef08a"
          stroke="#f59e0b"
          strokeWidth="1.6"
        />
        <path d="M 12 12 Q 13 9 16 9" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <path d="M 14 18 Q 16 13 18 18" stroke="#d97706" strokeWidth="1.2" fill="none" />
        <rect x="12" y="24" width="8" height="2" fill="#94a3b8" />
        <rect x="13" y="26" width="6" height="2" fill="#64748b" />
        <path d="M 14 28 L 18 28 L 16 30 Z" fill="#475569" />
      </g>

      {/* Sparkles */}
      <g fill="#facc15" opacity="0.8">
        <path d="M 252 18 Q 252 21 255 21 Q 252 21 252 24 Q 252 21 249 21 Q 252 21 252 18 Z" />
        <circle cx="348" cy="16" r="1.5" fill="#f472b6" />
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
   MAIN CLASS NOTES PAGE COMPONENT (Subject Selection)
───────────────────────────────────────────────────────────── */
export default function ClassNotesPage() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteSubject, setDeleteSubject] = useState<Subject | null>(null);
  const [deleting, setDeleting] = useState(false);

  const classLabel = CLASS_DISPLAY[classId as ClassType] || `${classId} Class`;

  const fetchSubjects = useCallback(async () => {
    if (!user || !classId) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('class_subjects')
      .select('*')
      .eq('admin_id', user.id)
      .eq('class', classId)
      .order('display_order');

    if (!error && data) {
      setSubjects(data);
    } else {
      setSubjects([]);
    }
    setLoading(false);
  }, [user, classId]);

  useEffect(() => {
    fetchSubjects();
  }, [fetchSubjects]);

  const handleAddSubject = async () => {
    const trimmed = newSubject.trim();
    if (!trimmed || !user || !classId) return;

    // Prevent duplicate subject in same class
    if (subjects.some(s => s.subject.toLowerCase() === trimmed.toLowerCase())) {
      toast.error('Subject already exists in this class');
      return;
    }

    setSaving(true);
    const { error } = await supabase.from('class_subjects').insert({
      admin_id: user.id,
      class: classId,
      subject: trimmed,
      display_order: subjects.length,
    });
    setSaving(false);

    if (error) {
      toast.error('Failed to add subject');
    } else {
      toast.success('Subject added');
      setNewSubject('');
      setShowAddModal(false);
      fetchSubjects();
    }
  };

  const handleDeleteSubject = async () => {
    if (!deleteSubject) return;
    setDeleting(true);
    await supabase.from('class_subjects').delete().eq('id', deleteSubject.id);
    setDeleting(false);
    toast.success('Subject removed');
    setDeleteSubject(null);
    fetchSubjects();
  };

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      {/* Background Educational Line Doodles Pattern */}
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-4 px-4 z-10 overflow-hidden">
        {/* Whimsical Header Artwork (waves, E=mc2, H2O, books, lightbulb) */}
        <ClassHeaderArt />

        <div className="relative z-10">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate('/notes')}
            aria-label="Back to Notes & Syllabus"
            className="w-10 h-10 rounded-2xl bg-white/85 backdrop-blur-xs border border-blue-100/80 shadow-[0_2px_8px_rgba(37,99,235,0.08)] flex items-center justify-center cursor-pointer hover:bg-white active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#2563eb] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Title, Subtitle, and Add Subject Button */}
          <div className="flex items-end justify-between mt-3.5">
            <div>
              <h1 className="text-[27px] font-extrabold text-[#0e1d40] tracking-tight leading-tight font-sans">
                {classLabel}
              </h1>
              <p className="text-[13.5px] font-medium text-[#536582] leading-snug mt-0.5">
                Select a subject
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 bg-[#1d4ed8] hover:bg-[#1e40af] active:scale-95 text-white text-sm font-bold px-4 py-2.5 rounded-2xl shadow-sm shadow-blue-500/25 transition-all cursor-pointer flex-shrink-0"
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Add Subject</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── SUBJECT CARDS LIST ── */}
      <main className="relative z-10 flex-1 px-4 pt-3 pb-28">
        {loading ? (
          <div className="space-y-3.5">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div
                key={i}
                className="h-[80px] rounded-[24px] bg-white/60 animate-pulse border border-slate-100/80 shadow-xs"
              />
            ))}
          </div>
        ) : subjects.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 text-center border border-blue-100/70 shadow-sm mt-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-xs">
              <BookOpen size={26} strokeWidth={2.2} />
            </div>
            <p className="text-slate-800 font-bold text-base">No subjects yet</p>
            <p className="text-slate-500 text-xs mt-1 max-w-xs mx-auto">
              Add subjects to start organizing notes and chapters for {classLabel}
            </p>
            <div className="mt-4 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="btn-primary text-xs py-2.5 px-5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Plus size={16} strokeWidth={2.5} /> Add Subject
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {subjects.map((subj, idx) => {
              const theme = getSubjectTheme(subj.subject, idx);
              return (
                <div
                  key={subj.id}
                  onClick={() => navigate(`/notes/${classId}/${encodeURIComponent(subj.subject)}`)}
                  style={{ background: theme.cardGradient }}
                  className={`group relative w-full rounded-[24px] border ${theme.borderColor} ${theme.shadow} p-3.5 flex items-center gap-3.5 text-left transition-all duration-200 active:scale-[0.98] cursor-pointer hover:shadow-md overflow-hidden`}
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

                  {/* Left Rounded-Square Subject Icon Container */}
                  <div
                    className={`relative z-10 w-13 h-13 ${theme.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs`}
                  >
                    <SubjectIcon iconType={theme.iconType} color={theme.iconColor} />
                  </div>

                  {/* Center Subject Name and Subtitle Text */}
                  <div className="relative z-10 flex-1 min-w-0 pr-2">
                    <p className={`font-bold ${theme.textColor} text-[16.5px] leading-tight truncate`}>
                      {subj.subject}
                    </p>
                    <p className="text-[12px] text-slate-500 font-normal mt-0.5">
                      Tap to view chapters
                    </p>
                  </div>

                  {/* Right Circular Delete Button */}
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      setDeleteSubject(subj);
                    }}
                    aria-label={`Remove ${subj.subject}`}
                    title="Remove subject"
                    className={`relative z-10 w-8.5 h-8.5 ${theme.deleteBg} rounded-full flex items-center justify-center flex-shrink-0 transition-colors hover:bg-red-100 hover:text-red-600 focus:outline-none cursor-pointer shadow-xs`}
                  >
                    <Trash2 size={16} strokeWidth={1.8} className="text-slate-400 hover:text-red-500 transition-colors" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── ADD SUBJECT MODAL ── */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Subject">
        <div className="space-y-4">
          <div>
            <label className="label-text">Subject Name</label>
            <input
              type="text"
              value={newSubject}
              onChange={e => setNewSubject(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddSubject()}
              placeholder="e.g. Physics, Chemistry..."
              className="input-field"
              autoFocus
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddSubject}
              disabled={saving || !newSubject.trim()}
              className="flex-1 btn-primary"
            >
              {saving ? 'Adding...' : 'Add Subject'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE CONFIRMATION DIALOG ── */}
      <ConfirmDialog
        isOpen={!!deleteSubject}
        onClose={() => setDeleteSubject(null)}
        onConfirm={handleDeleteSubject}
        title="Remove Subject?"
        message={`Remove "${deleteSubject?.subject}" from ${classLabel}? Notes and chapters won't be deleted.`}
        loading={deleting}
      />

      {/* ── BOTTOM NAVIGATION BAR ── */}
      <NotesBottomNav />
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import {
  Plus,
  Search,
  BookOpen,
  ChevronLeft,
  Trash2,
  Pencil,
  Home,
  User,
  FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { CLASS_DISPLAY, ClassType, Chapter } from '../../types';

/* ─────────────────────────────────────────────────────────────
   CHAPTER CARD COLOR PALETTE (Exact repeating cycle from reference)
   1. Light Blue
   2. Light Lavender
   3. Light Pink
   4. Light Mint Green
   5. Light Yellow
   6. Light Blue ...
───────────────────────────────────────────────────────────── */
interface ChapterPalette {
  cardGradient: string;
  borderColor: string;
  badgeBg: string;
  badgeColor: string;
  textColor: string;
  actionBg: string;
  shadow: string;
}

const CHAPTER_PALETTE: ChapterPalette[] = [
  // 1. Light Blue (e.g. Chapter 1 "EC", Chapter 6 "Electromagnetic Induction")
  {
    cardGradient: 'linear-gradient(135deg, #e3effe 0%, #edf5ff 45%, #e1eefe 100%)',
    borderColor: 'border-[#bfdbfe]/80',
    badgeBg: 'bg-[#dbeafe]',
    badgeColor: '#1d4ed8',
    textColor: 'text-[#1d4ed8]',
    actionBg: 'bg-[#dbeafe]',
    shadow: 'shadow-[0_4px_16px_rgba(29,78,216,0.06)]',
  },
  // 2. Light Lavender (e.g. Chapter 2 "Electric Charges and Fields", Chapter 7 "Alternating Current")
  {
    cardGradient: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 45%, #f1e6ff 100%)',
    borderColor: 'border-[#e9d5ff]/80',
    badgeBg: 'bg-[#ede9fe]',
    badgeColor: '#7c3aed',
    textColor: 'text-[#7c3aed]',
    actionBg: 'bg-[#ede9fe]',
    shadow: 'shadow-[0_4px_16px_rgba(124,58,237,0.06)]',
  },
  // 3. Light Pink (e.g. Chapter 3 "Current Electricity")
  {
    cardGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fff1f2 45%, #ffe4ec 100%)',
    borderColor: 'border-[#fecdd3]/80',
    badgeBg: 'bg-[#fce7f3]',
    badgeColor: '#db2777',
    textColor: 'text-[#db2777]',
    actionBg: 'bg-[#fce7f3]',
    shadow: 'shadow-[0_4px_16px_rgba(219,39,119,0.06)]',
  },
  // 4. Light Mint Green (e.g. Chapter 4 "Moving Charges and Magnetism")
  {
    cardGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdf4 45%, #dcfce7 100%)',
    borderColor: 'border-[#99f6e4]/80',
    badgeBg: 'bg-[#ccfbf1]',
    badgeColor: '#0d9488',
    textColor: 'text-[#0d9488]',
    actionBg: 'bg-[#ccfbf1]',
    shadow: 'shadow-[0_4px_16px_rgba(13,148,136,0.06)]',
  },
  // 5. Light Yellow / Amber (e.g. Chapter 5 "Magnetism and Matter")
  {
    cardGradient: 'linear-gradient(135deg, #fef9c3 0%, #fefce8 45%, #fef3c7 100%)',
    borderColor: 'border-[#fde68a]/80',
    badgeBg: 'bg-[#fef3c7]',
    badgeColor: '#b45309',
    textColor: 'text-[#b45309]',
    actionBg: 'bg-[#fef3c7]',
    shadow: 'shadow-[0_4px_16px_rgba(180,83,9,0.06)]',
  },
];

function getChapterTheme(index: number): ChapterPalette {
  return CHAPTER_PALETTE[index % CHAPTER_PALETTE.length];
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
        <filter id="chapterPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
        </filter>
      </defs>

      {/* Floating Gentle Pastel Wash Blooms */}
      <circle cx="35" cy="320" r="55" fill="#bae6fd" opacity="0.4" filter="url(#chapterPastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#chapterPastelGlow)" />
      <circle cx="30" cy="490" r="60" fill="#fed7aa" opacity="0.35" filter="url(#chapterPastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#chapterPastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.4" filter="url(#chapterPastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.38" filter="url(#chapterPastelGlow)" />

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
   HEADER ARTWORK (Waves, E=mc2, H2O, Books, Lightbulb, Leaves)
───────────────────────────────────────────────────────────── */
function ChapterHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[180px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 180"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="chapHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="chapWaveTop1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="chapWaveTop2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="chapBookPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <linearGradient id="chapBookCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <linearGradient id="chapBookBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <radialGradient id="chapBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pastel sky base */}
      <rect width="420" height="180" fill="url(#chapHeaderGrad)" />

      {/* Top curved pastel decorative waves */}
      <path
        d="M 0 0 L 420 0 L 420 48 Q 345 84 275 60 T 130 50 Q 55 75 0 52 Z"
        fill="url(#chapWaveTop1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 32 Q 355 65 280 40 T 110 44 L 0 26 Z"
        fill="url(#chapWaveTop2)"
      />
      <path
        d="M 180 0 Q 255 45 340 30 T 420 45 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.38"
      />

      {/* E = mc² Formula */}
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

      {/* H2O (left) */}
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

      {/* Paper Airplane */}
      <g transform="translate(210, 26) rotate(-18)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 22 0 L 15 22 L 9 13 Z" fill="rgba(255,255,255,0.7)" />
        <line x1="22" y1="0" x2="9" y2="13" />
        <path d="M -2 15 Q -10 18 -18 16" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* H2O (right) */}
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

      {/* Atom diagram */}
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
          <rect x="0" y="0" width="108" height="17" rx="4" fill="url(#chapBookPink)" />
          <rect x="4" y="2" width="100" height="12" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="100" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="14" height="17" rx="4" fill="#e11d48" />
        </g>

        {/* Middle Cyan Book */}
        <g transform="translate(10, 16)">
          <rect x="0" y="0" width="100" height="16" rx="4" fill="url(#chapBookCyan)" />
          <rect x="4" y="2" width="92" height="10" rx="2" fill="#ffffff" />
          <line x1="6" y1="6" x2="92" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="13" height="16" rx="4" fill="#0284c7" />
        </g>

        {/* Top Royal Blue Book */}
        <g transform="translate(16, 2)">
          <rect x="0" y="0" width="92" height="16" rx="4" fill="url(#chapBookBlue)" />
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
        <circle cx="16" cy="16" r="20" fill="url(#chapBulbGlow)" />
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
   BOTTOM NAVIGATION BAR (Notes active)
───────────────────────────────────────────────────────────── */
function NotesBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 rounded-t-[30px] shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="max-w-md mx-auto flex items-center justify-between px-6 h-[70px]">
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
   MAIN SUBJECT NOTES PAGE COMPONENT (Chapter Listing)
───────────────────────────────────────────────────────────── */
export default function SubjectNotesPage() {
  const { classId, subject } = useParams<{ classId: string; subject: string }>();
  const decodedSubject = decodeURIComponent(subject || '');
  const navigate = useNavigate();
  const { user } = useAuth();

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Add Chapter state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newChapter, setNewChapter] = useState({ chapter_name: '', chapter_number: '', description: '' });
  const [saving, setSaving] = useState(false);

  // Edit Chapter state
  const [editChapter, setEditChapter] = useState<Chapter | null>(null);
  const [editForm, setEditForm] = useState({ chapter_name: '', chapter_number: '', description: '' });
  const [updating, setUpdating] = useState(false);

  // Delete Chapter state
  const [deleteChapter, setDeleteChapter] = useState<Chapter | null>(null);
  const [deleting, setDeleting] = useState(false);

  const classLabel = CLASS_DISPLAY[classId as ClassType] || `${classId} Class`;

  // Fetch chapters strictly created by the user (No auto-seeding!)
  const fetchChapters = useCallback(async () => {
    if (!user || !classId || !decodedSubject) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('chapters')
      .select('*')
      .eq('admin_id', user.id)
      .eq('class', classId)
      .eq('subject', decodedSubject)
      .order('chapter_number', { ascending: true });

    if (!error && data) {
      setChapters(data);
    } else {
      setChapters([]);
    }
    setLoading(false);
  }, [user, classId, decodedSubject]);

  useEffect(() => {
    fetchChapters();
  }, [fetchChapters]);

  // Real-time search filter (derived directly during render)
  const q = searchQuery.toLowerCase().trim();
  const filtered = q
    ? chapters.filter(
        c =>
          c.chapter_name.toLowerCase().includes(q) ||
          String(c.chapter_number || '').includes(q)
      )
    : chapters;

  // Add Chapter Handler
  const handleAddChapter = async () => {
    const name = newChapter.chapter_name.trim();
    if (!name || !user || !classId) {
      toast.error('Please enter a chapter name');
      return;
    }

    setSaving(true);
    try {
      // Determine chapter number
      const parsedNum = parseInt(newChapter.chapter_number);
      const chapterNum = !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : chapters.length + 1;

      // Insert chapter record into Supabase
      const { error: chapterError } = await supabase
        .from('chapters')
        .insert({
          admin_id: user.id,
          class: classId,
          subject: decodedSubject,
          chapter_name: name,
          chapter_number: chapterNum,
          description: newChapter.description.trim() || null,
          display_order: chapters.length,
        });

      if (chapterError) throw chapterError;

      toast.success('Chapter added successfully');
      setNewChapter({ chapter_name: '', chapter_number: '', description: '' });
      setShowAddModal(false);
      fetchChapters();
    } catch (err: unknown) {
      console.error('Error adding chapter:', err);
      toast.error((err as Error).message || 'Failed to add chapter');
    } finally {
      setSaving(false);
    }
  };

  // Open Edit Modal
  const openEditModal = (chapter: Chapter, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditChapter(chapter);
    setEditForm({
      chapter_name: chapter.chapter_name,
      chapter_number: String(chapter.chapter_number || ''),
      description: chapter.description || '',
    });
  };

  // Save Edit Handler
  const handleUpdateChapter = async () => {
    if (!editChapter || !editForm.chapter_name.trim() || !user) return;

    setUpdating(true);
    try {
      const parsedNum = parseInt(editForm.chapter_number);
      const chapterNum = !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : editChapter.chapter_number;

      const { error } = await supabase
        .from('chapters')
        .update({
          chapter_name: editForm.chapter_name.trim(),
          chapter_number: chapterNum,
          description: editForm.description.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editChapter.id);

      if (error) throw error;

      // Also update chapter_name in associated notes
      await supabase
        .from('notes')
        .update({ chapter_name: editForm.chapter_name.trim() })
        .eq('chapter_id', editChapter.id);

      toast.success('Chapter updated');
      setEditChapter(null);
      fetchChapters();
    } catch (err: unknown) {
      console.error('Error updating chapter:', err);
      toast.error((err as Error).message || 'Failed to update chapter');
    } finally {
      setUpdating(false);
    }
  };

  // Delete Chapter Handler (cleans up any linked notes & files from storage)
  const handleDeleteChapter = async () => {
    if (!deleteChapter) return;
    setDeleting(true);

    try {
      // 1. Fetch any notes belonging to this chapter to clean storage files
      const { data: linkedNotes } = await supabase
        .from('notes')
        .select('*')
        .eq('chapter_id', deleteChapter.id);

      if (linkedNotes && linkedNotes.length > 0) {
        for (const note of linkedNotes) {
          if (note.file_url) {
            const path = note.file_url.split('/notes-files/')[1];
            if (path) {
              await supabase.storage.from('notes-files').remove([path]);
            }
          }
        }
        // Remove linked note records
        await supabase.from('notes').delete().eq('chapter_id', deleteChapter.id);
      }

      // 2. Delete the chapter record
      const { error } = await supabase.from('chapters').delete().eq('id', deleteChapter.id);
      if (error) throw error;

      toast.success('Chapter deleted');
      setDeleteChapter(null);
      fetchChapters();
    } catch (err: unknown) {
      console.error('Error deleting chapter:', err);
      toast.error((err as Error).message || 'Failed to delete chapter');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      {/* Background Educational Line Doodles Pattern */}
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-3 px-4 z-10 overflow-hidden">
        {/* Whimsical Header Artwork (waves, E=mc2, H2O, books, lightbulb) */}
        <ChapterHeaderArt />

        <div className="relative z-10">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(`/notes/${classId}`)}
            aria-label={`Back to ${classLabel} subjects`}
            className="w-10 h-10 rounded-2xl bg-white/85 backdrop-blur-xs border border-blue-100/80 shadow-[0_2px_8px_rgba(37,99,235,0.08)] flex items-center justify-center cursor-pointer hover:bg-white active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#2563eb] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Title, Subtitle, and Add Chapter Button */}
          <div className="flex items-end justify-between mt-3.5">
            <div>
              <h1 className="text-[27px] font-extrabold text-[#0e1d40] tracking-tight leading-tight font-sans">
                {decodedSubject}
              </h1>
              <p className="text-[13.5px] font-medium text-[#536582] leading-snug mt-0.5">
                {classLabel}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setNewChapter({
                  chapter_name: '',
                  chapter_number: String(chapters.length + 1),
                  description: '',
                });
                setShowAddModal(true);
              }}
              className="flex items-center gap-1.5 bg-[#1d4ed8] hover:bg-[#1e40af] active:scale-95 text-white text-sm font-bold px-4 py-2.5 rounded-2xl shadow-sm shadow-blue-500/25 transition-all cursor-pointer flex-shrink-0"
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Add Chapter</span>
            </button>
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
            placeholder="Search chapters..."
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

      {/* ── CHAPTER CARDS LIST ── */}
      <main className="relative z-10 flex-1 px-4 pb-28">
        {loading ? (
          <div className="space-y-3.5">
            {[1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className="h-[80px] rounded-[24px] bg-white/60 animate-pulse border border-slate-100/80 shadow-xs"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 text-center border border-blue-100/70 shadow-sm mt-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-xs">
              <BookOpen size={26} strokeWidth={2.2} />
            </div>
            <p className="text-slate-800 font-bold text-base">
              {searchQuery ? 'No chapters found' : 'No chapters yet'}
            </p>
            <p className="text-slate-500 text-xs mt-1 max-w-xs mx-auto">
              {searchQuery
                ? `No chapters matched "${searchQuery}". Try a different keyword.`
                : `Add your first chapter for ${decodedSubject} to organize your syllabus and study material.`}
            </p>
            <div className="mt-4 flex items-center justify-center">
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Clear Search
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNewChapter({
                      chapter_name: '',
                      chapter_number: '1',
                      description: '',
                    });
                    setShowAddModal(true);
                  }}
                  className="btn-primary text-xs py-2.5 px-5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Plus size={16} strokeWidth={2.5} /> Add Chapter
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filtered.map((chap, idx) => {
              const theme = getChapterTheme(idx);
              const displayNum = chap.chapter_number || idx + 1;

              return (
                <div
                  key={chap.id}
                  onClick={() =>
                    navigate(
                      `/notes/${classId}/${encodeURIComponent(decodedSubject)}/${chap.id}`
                    )
                  }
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

                  {/* Left Rounded-Square Chapter Number Badge */}
                  <div
                    className={`relative z-10 w-13 h-13 ${theme.badgeBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs`}
                  >
                    <span
                      className="text-[19px] font-extrabold leading-none"
                      style={{ color: theme.badgeColor }}
                    >
                      {displayNum}
                    </span>
                  </div>

                  {/* Center Chapter Title and Details */}
                  <div className="relative z-10 flex-1 min-w-0 pr-1">
                    <p className={`font-bold ${theme.textColor} text-[16px] leading-snug line-clamp-2`}>
                      {chap.chapter_name}
                    </p>
                    {chap.description && (
                      <p className="text-[11.5px] text-slate-500 font-normal mt-0.5 truncate">
                        {chap.description}
                      </p>
                    )}
                  </div>

                  {/* Right Actions: Edit & Delete */}
                  <div className="relative z-10 flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={e => openEditModal(chap, e)}
                      aria-label={`Edit ${chap.chapter_name}`}
                      title="Edit chapter"
                      className={`w-8.5 h-8.5 ${theme.actionBg} rounded-full flex items-center justify-center transition-colors hover:bg-white hover:text-blue-600 focus:outline-none cursor-pointer shadow-xs`}
                    >
                      <Pencil size={14} strokeWidth={2} className="text-slate-400 hover:text-blue-600 transition-colors" />
                    </button>

                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation();
                        setDeleteChapter(chap);
                      }}
                      aria-label={`Delete ${chap.chapter_name}`}
                      title="Delete chapter"
                      className={`w-8.5 h-8.5 ${theme.actionBg} rounded-full flex items-center justify-center transition-colors hover:bg-red-100 hover:text-red-600 focus:outline-none cursor-pointer shadow-xs`}
                    >
                      <Trash2 size={15} strokeWidth={1.8} className="text-slate-400 hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── ADD CHAPTER MODAL ── */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Chapter"
      >
        <div className="space-y-4">
          <div>
            <label className="label-text">Chapter Number</label>
            <input
              type="number"
              min="1"
              value={newChapter.chapter_number}
              onChange={e => setNewChapter(p => ({ ...p, chapter_number: e.target.value }))}
              placeholder={String(chapters.length + 1)}
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Chapter Name *</label>
            <input
              type="text"
              value={newChapter.chapter_name}
              onChange={e => setNewChapter(p => ({ ...p, chapter_name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAddChapter()}
              placeholder="e.g. Electric Charges and Fields"
              className="input-field"
              autoFocus
            />
          </div>

          <div>
            <label className="label-text">Description (Optional)</label>
            <input
              type="text"
              value={newChapter.description}
              onChange={e => setNewChapter(p => ({ ...p, description: e.target.value }))}
              placeholder="Brief summary or topic notes"
              className="input-field"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddChapter}
              disabled={saving || !newChapter.chapter_name.trim()}
              className="flex-1 btn-primary"
            >
              {saving ? 'Saving...' : 'Save Chapter'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── EDIT CHAPTER MODAL ── */}
      <Modal
        isOpen={!!editChapter}
        onClose={() => setEditChapter(null)}
        title="Edit Chapter"
      >
        <div className="space-y-4">
          <div>
            <label className="label-text">Chapter Number</label>
            <input
              type="number"
              min="1"
              value={editForm.chapter_number}
              onChange={e => setEditForm(p => ({ ...p, chapter_number: e.target.value }))}
              placeholder="Chapter number"
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Chapter Name *</label>
            <input
              type="text"
              value={editForm.chapter_name}
              onChange={e => setEditForm(p => ({ ...p, chapter_name: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleUpdateChapter()}
              placeholder="Chapter Name"
              className="input-field"
              autoFocus
            />
          </div>

          <div>
            <label className="label-text">Description (Optional)</label>
            <input
              type="text"
              value={editForm.description}
              onChange={e => setEditForm(p => ({ ...p, description: e.target.value }))}
              placeholder="Description"
              className="input-field"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditChapter(null)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdateChapter}
              disabled={updating || !editForm.chapter_name.trim()}
              className="flex-1 btn-primary"
            >
              {updating ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE CHAPTER CONFIRMATION DIALOG ── */}
      <ConfirmDialog
        isOpen={!!deleteChapter}
        onClose={() => setDeleteChapter(null)}
        onConfirm={handleDeleteChapter}
        title="Delete Chapter?"
        message={`Delete "${deleteChapter?.chapter_name}"? All notes and uploaded documents in this chapter will also be removed.`}
        loading={deleting}
      />

      {/* ── BOTTOM NAVIGATION BAR ── */}
      <NotesBottomNav />
    </div>
  );
}

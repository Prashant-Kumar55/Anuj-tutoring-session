import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Mic, GraduationCap, BookOpen, Users, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import BottomNav from '../../components/layout/BottomNav';
import { Student } from '../../types';

interface ClassCardItem {
  id: string;
  name: string;
  icon: 'grad' | 'book';
  bgClass: string;
  borderClass: string;
  waveColor: string;
  iconBg: string;
  iconColor: string;
  chevronBg: string;
  chevronColor: string;
}

const CLASS_ITEMS: ClassCardItem[] = [
  {
    id: '12th',
    name: '12th Class',
    icon: 'grad',
    bgClass: 'bg-[#f0f7ff]',
    borderClass: 'border-[#bfdbfe]/60',
    waveColor: '#dbeafe',
    iconBg: 'bg-[#dbeafe]',
    iconColor: 'text-[#0055ff]',
    chevronBg: 'bg-[#dbeafe]',
    chevronColor: 'text-[#0055ff]',
  },
  {
    id: '11th',
    name: '11th Class',
    icon: 'grad',
    bgClass: 'bg-[#faf5ff]',
    borderClass: 'border-[#e9d5ff]/60',
    waveColor: '#f3e8ff',
    iconBg: 'bg-[#f3e8ff]',
    iconColor: 'text-[#9333ea]',
    chevronBg: 'bg-[#f3e8ff]',
    chevronColor: 'text-[#9333ea]',
  },
  {
    id: '10th',
    name: '10th Class',
    icon: 'grad',
    bgClass: 'bg-[#fff7ed]',
    borderClass: 'border-[#fed7aa]/60',
    waveColor: '#ffedd5',
    iconBg: 'bg-[#ffedd5]',
    iconColor: 'text-[#ea580c]',
    chevronBg: 'bg-[#ffedd5]',
    chevronColor: 'text-[#ea580c]',
  },
  {
    id: '9th',
    name: '9th Class',
    icon: 'grad',
    bgClass: 'bg-[#fdf2f8]',
    borderClass: 'border-[#fbcfe8]/60',
    waveColor: '#fce7f3',
    iconBg: 'bg-[#fce7f3]',
    iconColor: 'text-[#db2777]',
    chevronBg: 'bg-[#fce7f3]',
    chevronColor: 'text-[#db2777]',
  },
  {
    id: '6th-8th',
    name: '6th–8th Class',
    icon: 'book',
    bgClass: 'bg-[#f0fdf4]',
    borderClass: 'border-[#bbf7d0]/60',
    waveColor: '#dcfce7',
    iconBg: 'bg-[#dcfce7]',
    iconColor: 'text-[#16a34a]',
    chevronBg: 'bg-[#dcfce7]',
    chevronColor: 'text-[#16a34a]',
  },
  {
    id: '1st-5th',
    name: '1st–5th Class',
    icon: 'book',
    bgClass: 'bg-[#fefce8]',
    borderClass: 'border-[#fef08a]/60',
    waveColor: '#fef9c3',
    iconBg: 'bg-[#fef9c3]',
    iconColor: 'text-[#ca8a04]',
    chevronBg: 'bg-[#fef9c3]',
    chevronColor: 'text-[#ca8a04]',
  },
];

/** Subtle educational vector doodles layer matching the reference artwork */
function EducationalBackgroundPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 440 920"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
        </filter>
      </defs>

      {/* Very Soft Floating Pastel Color Washes */}
      <circle cx="30" cy="380" r="45" fill="#bae6fd" opacity="0.35" filter="url(#softGlow)" />
      <circle cx="410" cy="390" r="50" fill="#f3e8ff" opacity="0.4" filter="url(#softGlow)" />
      <circle cx="20" cy="560" r="50" fill="#fef08a" opacity="0.3" filter="url(#softGlow)" />
      <circle cx="415" cy="580" r="50" fill="#fbcfe8" opacity="0.35" filter="url(#softGlow)" />
      <circle cx="35" cy="740" r="45" fill="#bbf7d0" opacity="0.35" filter="url(#softGlow)" />
      <circle cx="405" cy="760" r="55" fill="#e9d5ff" opacity="0.4" filter="url(#softGlow)" />

      {/* --- LEFT MARGIN DOODLES --- */}

      {/* Set Square / Triangle Ruler with millimeter ticks (near 10th class) */}
      <g transform="translate(6, 365)" stroke="#60a5fa" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <path d="M 2 48 L 38 48 L 2 4 Z" />
        <path d="M 7 43 L 28 43 L 7 16 Z" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="2" y1="20" x2="6" y2="20" />
        <line x1="2" y1="28" x2="6" y2="28" />
        <line x1="2" y1="36" x2="6" y2="36" />
        <line x1="12" y1="48" x2="12" y2="44" />
        <line x1="20" y1="48" x2="20" y2="44" />
        <line x1="28" y1="48" x2="28" y2="44" />
      </g>

      {/* DNA Double Helix (near 10th / 6th-8th class) */}
      <g transform="translate(10, 480)" stroke="#ec4899" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
        <line x1="5" y1="6" x2="13" y2="6" />
        <line x1="7" y1="18" x2="11" y2="18" />
        <line x1="5" y1="30" x2="13" y2="30" />
        <line x1="7" y1="42" x2="11" y2="42" />
      </g>

      {/* Spiral Ruled Notebook (near 6th-8th class) */}
      <g transform="translate(6, 580)" stroke="#3b82f6" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <rect x="7" y="2" width="26" height="36" rx="4" />
        <line x1="12" y1="9" x2="29" y2="9" />
        <line x1="12" y1="16" x2="29" y2="16" />
        <line x1="12" y1="23" x2="29" y2="23" />
        <line x1="12" y1="30" x2="25" y2="30" />
        <circle cx="7" cy="7" r="1.5" />
        <circle cx="7" cy="14" r="1.5" />
        <circle cx="7" cy="21" r="1.5" />
        <circle cx="7" cy="28" r="1.5" />
      </g>

      {/* Physics / Math symbols on left */}
      <text x="12" y="690" fill="#10b981" fillOpacity="0.28" fontSize="16" fontFamily="serif" fontWeight="bold">π</text>
      <text x="24" y="725" fill="#f59e0b" fillOpacity="0.28" fontSize="14" fontFamily="serif" fontWeight="bold">∑</text>
      <text x="8" y="760" fill="#8b5cf6" fillOpacity="0.28" fontSize="16" fontFamily="serif">∞</text>
      <text x="18" y="795" fill="#ec4899" fillOpacity="0.28" fontSize="13" fontFamily="sans-serif">θ</text>

      {/* --- RIGHT MARGIN DOODLES --- */}

      {/* Chemical Benzene Ring with branch (near 11th class) */}
      <g transform="translate(402, 360)" stroke="#8b5cf6" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
        <line x1="8" y1="11" x2="8" y2="21" />
        <line x1="24" y1="11" x2="16" y2="6" />
        <line x1="16" y1="26" x2="24" y2="21" />
        <line x1="28" y1="16" x2="35" y2="16" />
        <circle cx="36" cy="16" r="1.8" fill="#8b5cf6" fillOpacity="0.3" />
      </g>

      {/* Chemistry Erlenmeyer Flask with Bubbles (near 9th class) */}
      <g transform="translate(404, 475)" stroke="#06b6d4" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <path d="M 12 0 L 20 0 M 16 0 L 16 10 L 26 28 A 3 3 0 0 1 23 33 L 9 33 A 3 3 0 0 1 6 28 L 16 10" />
        <path d="M 9 25 Q 16 23 23 25" />
        <circle cx="14" cy="20" r="1.4" fill="#06b6d4" fillOpacity="0.3" />
        <circle cx="19" cy="17" r="1.2" fill="#06b6d4" fillOpacity="0.3" />
      </g>
      <text x="408" y="535" fill="#0ea5e9" fillOpacity="0.28" fontSize="11" fontFamily="sans-serif" fontWeight="bold">H₂O</text>

      {/* Atom Model with Orbiting Electrons (near 1st-5th class) */}
      <g transform="translate(404, 605)" stroke="#6366f1" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <circle cx="16" cy="16" r="2.8" fill="#6366f1" fillOpacity="0.3" />
        <ellipse cx="16" cy="16" rx="15" ry="6" />
        <ellipse cx="16" cy="16" rx="15" ry="6" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="15" ry="6" transform="rotate(120 16 16)" />
        <circle cx="31" cy="16" r="1.3" fill="#6366f1" fillOpacity="0.4" />
        <circle cx="8" cy="8" r="1.3" fill="#6366f1" fillOpacity="0.4" />
      </g>

      {/* Open Book Outline (near Teaching Staff / bottom right) */}
      <g transform="translate(404, 725)" stroke="#db2777" strokeOpacity="0.26" fill="none" strokeWidth="1.3">
        <path d="M 2 8 Q 11 4 20 7 L 20 24 Q 11 21 2 25 Z" />
        <path d="M 20 7 Q 29 4 38 8 L 38 25 Q 29 21 20 24 Z" />
      </g>
      <text x="406" y="780" fill="#a855f7" fillOpacity="0.28" fontSize="11" fontFamily="sans-serif">CH₃</text>

      {/* --- CENTER / BETWEEN-CARD CONNECTIONS --- */}
      {/* Lightbulb outline between cards */}
      <g transform="translate(210, 485)" stroke="#f59e0b" strokeOpacity="0.22" fill="none" strokeWidth="1.2">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      {/* Subtle connecting constellation nodes between cards */}
      <g stroke="#3b82f6" strokeOpacity="0.2" fill="none" strokeWidth="1.1" strokeDasharray="2,3">
        <line x1="210" y1="360" x2="230" y2="395" />
        <line x1="230" y1="395" x2="215" y2="430" />
      </g>
      <circle cx="210" cy="360" r="2.2" fill="#3b82f6" fillOpacity="0.25" />
      <circle cx="230" cy="395" r="2.2" fill="#8b5cf6" fillOpacity="0.25" />
      <circle cx="215" cy="430" r="2.2" fill="#06b6d4" fillOpacity="0.25" />

      {/* Subtle math floating operators */}
      <text x="214" y="650" fill="#3b82f6" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">+</text>
      <text x="222" y="760" fill="#ec4899" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif" fontWeight="bold">×</text>
      <text x="212" y="810" fill="#10b981" fillOpacity="0.22" fontSize="13" fontFamily="sans-serif">÷</text>
    </svg>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Student[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    setSearching(true);
    setShowResults(true);
    try {
      let qb = supabase
        .from('students')
        .select('*')
        .ilike('name', `%${query}%`)
        .eq('is_active', true);

      if (user) {
        qb = qb.eq('admin_id', user.id);
      }

      const { data } = await qb.limit(10);
      setSearchResults(data || []);
    } catch {
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  }, [user]);

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast('Voice search is not supported in this browser.', { icon: '🎙️' });
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleSearch(transcript);
      };
      recognition.start();
    } catch {
      toast('Could not activate microphone.', { icon: '⚠️' });
    }
  };

  const handleNotificationClick = () => {
    toast('No new notifications', {
      icon: '🔔',
      style: {
        background: '#1e293b',
        color: '#f8fafc',
        borderRadius: '12px',
        fontSize: '13px',
      },
    });
  };

  return (
    <div
      className="page-container relative min-h-screen flex flex-col pb-24 overflow-x-hidden"
      style={{
        background: `
          radial-gradient(circle at 10% 18%, rgba(224, 242, 254, 0.75) 0%, transparent 42%),
          radial-gradient(circle at 90% 22%, rgba(243, 232, 255, 0.75) 0%, transparent 45%),
          radial-gradient(circle at 8% 48%, rgba(254, 243, 199, 0.55) 0%, transparent 38%),
          radial-gradient(circle at 92% 52%, rgba(252, 231, 243, 0.65) 0%, transparent 42%),
          radial-gradient(circle at 12% 82%, rgba(220, 252, 231, 0.55) 0%, transparent 40%),
          radial-gradient(circle at 88% 86%, rgba(237, 233, 254, 0.75) 0%, transparent 45%),
          linear-gradient(180deg, #eff6ff 0%, #faf5ff 28%, #fdf2f8 56%, #f0fdf4 82%, #f5f3ff 100%)
        `,
      }}
    >
      {/* Educational Background Doodles (Behind Cards) */}
      <EducationalBackgroundPattern />

      {/* Educational Header Banner */}
      <header className="relative w-full overflow-hidden select-none z-10">
        <img
          src="/header-bg.png"
          alt="Anuj Tutoring Session"
          className="w-full aspect-[616/236] object-cover block"
        />

        {/* Top-Right Notification Bell Action Overlay */}
        <button
          type="button"
          onClick={handleNotificationClick}
          aria-label="Notifications"
          title="Notifications"
          className="absolute top-2.5 right-3.5 sm:top-3.5 sm:right-4 w-11 h-11 sm:w-12 sm:h-12 rounded-full cursor-pointer hover:bg-white/20 active:scale-95 transition-all focus:outline-none"
        />
      </header>

      {/* Floating Pill Search Bar - Placed Below Header with Clear Spacing */}
      <div className="relative z-20 px-4 mt-2.5 sm:mt-3 mb-4">
        <div className="bg-white rounded-full shadow-[0_4px_20px_rgba(37,99,235,0.06)] border border-slate-100 flex items-center px-4 py-2.5 sm:py-3 gap-2.5 transition-shadow hover:shadow-[0_6px_24px_rgba(37,99,235,0.1)]">
          <Search size={19} className="text-slate-500 flex-shrink-0" strokeWidth={2.2} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
            onFocus={() => searchQuery && setShowResults(true)}
            placeholder="Search students by name..."
            className="flex-1 text-sm text-slate-700 placeholder-slate-400 font-normal outline-none bg-transparent"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSearchResults([]);
                setShowResults(false);
              }}
              className="text-slate-400 hover:text-slate-600 text-lg leading-none px-1"
            >
              ×
            </button>
          )}
          <button
            type="button"
            onClick={handleVoiceSearch}
            title="Voice search"
            className="text-slate-500 hover:text-[#0055ff] transition-colors p-1"
          >
            <Mic size={19} strokeWidth={2.2} />
          </button>
        </div>

        {/* Search Results Dropdown */}
        {showResults && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-30 max-h-80 overflow-y-auto">
            {searching ? (
              <div className="px-4 py-4 text-center text-sm text-slate-500">Searching...</div>
            ) : searchResults.length === 0 ? (
              <div className="px-4 py-4 text-center text-sm text-slate-500">No students found</div>
            ) : (
              searchResults.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  onMouseDown={() => navigate(`/student/${student.id}`)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left border-b border-slate-50 last:border-0 transition-colors"
                >
                  <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-700 font-bold text-sm">
                      {student.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{student.name}</p>
                    <p className="text-xs text-slate-500">{student.class} Class</p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Six Class Cards — Compact 2-Column Grid */}
      <main className="px-4 flex-1 relative z-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mb-3.5">
          {CLASS_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/class/${item.id}`)}
              className={`relative overflow-hidden rounded-[22px] p-3.5 sm:p-4 ${item.bgClass} border ${item.borderClass} shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 active:scale-[0.98] transition-all text-left flex flex-col justify-between min-h-[126px]`}
            >
              {/* Soft Organic Wave Background */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none rounded-[22px]"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M 38 100 C 60 85, 78 55, 100 38 L 100 100 Z"
                  fill={item.waveColor}
                  opacity="0.8"
                />
              </svg>

              {/* Class Icon */}
              <div
                className={`w-11 h-11 rounded-2xl ${item.iconBg} flex items-center justify-center relative z-10 shadow-xs`}
              >
                {item.icon === 'grad' ? (
                  <GraduationCap size={24} className={item.iconColor} strokeWidth={2} />
                ) : (
                  <BookOpen size={24} className={item.iconColor} strokeWidth={2} />
                )}
              </div>

              {/* Class Info and Right Arrow */}
              <div className="relative z-10 flex items-end justify-between mt-3">
                <div>
                  <p className="font-bold text-slate-900 text-[15px] leading-tight">{item.name}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-normal">Tap to view</p>
                </div>
                <div
                  className={`w-7 h-7 rounded-full ${item.chevronBg} flex items-center justify-center flex-shrink-0 mb-0.5`}
                >
                  <ChevronRight size={16} className={item.chevronColor} strokeWidth={2.5} />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Full-Width Teaching Staff Card */}
        <button
          type="button"
          onClick={() => navigate('/teachers')}
          className="w-full relative overflow-hidden rounded-[22px] p-3.5 sm:p-4 bg-[#faf5ff] border border-[#e9d5ff]/70 shadow-[0_2px_12px_rgba(147,51,234,0.03)] hover:shadow-[0_6px_20px_rgba(147,51,234,0.1)] hover:-translate-y-0.5 active:scale-[0.98] transition-all text-left flex items-center justify-between"
        >
          {/* Lavender Organic Wave Background */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none rounded-[22px]"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M 52 100 C 68 70, 75 35, 100 20 L 100 100 Z"
              fill="#ede9fe"
              opacity="0.8"
            />
          </svg>

          {/* Left: Icon & Text */}
          <div className="flex items-center gap-3.5 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-[#ede9fe] flex items-center justify-center flex-shrink-0 shadow-xs">
              <Users size={26} className="text-[#7c3aed]" strokeWidth={2} />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-[16px] leading-tight">Teaching Staff</p>
              <p className="text-xs text-slate-500 mt-0.5 font-normal">Manage teaching staff</p>
            </div>
          </div>

          {/* Right: Chevron Circle */}
          <div className="relative z-10 w-8 h-8 rounded-full bg-[#ede9fe] flex items-center justify-center flex-shrink-0">
            <ChevronRight size={18} className="text-[#7c3aed]" strokeWidth={2.5} />
          </div>
        </button>
      </main>

      {/* Fixed Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

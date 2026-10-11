import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  School,
  Edit2,
  Save,
  X,
  LogOut,
  Lock,
  ChevronLeft,
  ChevronRight,
  Camera,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { db as supabase } from '../../lib/db';
import BottomNav from '../../components/layout/BottomNav';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import {
  uploadProfilePhoto,
  getCachedAvatar,
  validateAvatarFile,
} from '../../lib/avatarStorage';

/* ─────────────────────────────────────────────────────────────
   BACKGROUND EDUCATIONAL DOODLES PATTERN (Margin & Bottom Art)
───────────────────────────────────────────────────────────── */
function EducationalBackgroundPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 960"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="profilePastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" result="blur" />
        </filter>
        <linearGradient id="bottomLeavesTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>

      {/* Floating Gentle Pastel Ambient Blooms */}
      <circle cx="35" cy="310" r="65" fill="#bae6fd" opacity="0.35" filter="url(#profilePastelGlow)" />
      <circle cx="390" cy="330" r="70" fill="#f3e8ff" opacity="0.4" filter="url(#profilePastelGlow)" />
      <circle cx="30" cy="500" r="65" fill="#fed7aa" opacity="0.32" filter="url(#profilePastelGlow)" />
      <circle cx="395" cy="520" r="70" fill="#fbcfe8" opacity="0.38" filter="url(#profilePastelGlow)" />
      <circle cx="45" cy="720" r="60" fill="#bbf7d0" opacity="0.35" filter="url(#profilePastelGlow)" />
      <circle cx="385" cy="740" r="70" fill="#fef08a" opacity="0.35" filter="url(#profilePastelGlow)" />

      {/* ── LEFT MARGIN DOODLES ── */}
      {/* Lightbulb (left) */}
      <g transform="translate(10, 320)" stroke="#fbbf24" strokeOpacity="0.32" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      {/* Atom diagram (left) */}
      <g transform="translate(8, 420)" stroke="#60a5fa" strokeOpacity="0.3" fill="none" strokeWidth="1.2">
        <circle cx="14" cy="14" r="2.5" fill="#60a5fa" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="13" ry="5" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(120 14 14)" />
      </g>

      {/* Star sparkle (left) */}
      <g transform="translate(18, 545)" fill="#f472b6" fillOpacity="0.35">
        <path d="M 6 0 L 8 4 L 12 6 L 8 8 L 6 12 L 4 8 L 0 6 L 4 4 Z" />
      </g>

      {/* Math symbol & DNA (left) */}
      <g transform="translate(10, 640)" stroke="#a855f7" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
        <line x1="5" y1="6" x2="13" y2="6" />
        <line x1="7" y1="18" x2="11" y2="18" />
        <line x1="5" y1="30" x2="13" y2="30" />
        <line x1="7" y1="42" x2="11" y2="42" />
      </g>

      {/* ── RIGHT MARGIN DOODLES ── */}
      {/* Atom diagram (right) */}
      <g transform="translate(382, 330)" stroke="#818cf8" strokeOpacity="0.3" fill="none" strokeWidth="1.2">
        <circle cx="14" cy="14" r="2.5" fill="#818cf8" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="13" ry="5" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(120 14 14)" />
      </g>

      {/* Chemistry flask (right) */}
      <g transform="translate(386, 435)" stroke="#06b6d4" strokeOpacity="0.3" fill="none" strokeWidth="1.3">
        <path d="M 10 0 L 16 0 M 13 0 L 13 8 L 22 22 A 3 3 0 0 1 19 26 L 7 26 A 3 3 0 0 1 4 22 L 13 8" />
        <path d="M 7 20 Q 13 18 19 20" />
        <circle cx="11" cy="16" r="1.2" fill="#06b6d4" fillOpacity="0.35" />
      </g>

      {/* Star sparkle (right) */}
      <g transform="translate(388, 540)" fill="#facc15" fillOpacity="0.35">
        <path d="M 6 0 L 8 4 L 12 6 L 8 8 L 6 12 L 4 8 L 0 6 L 4 4 Z" />
      </g>

      {/* Math formula symbols (right) */}
      <text x="388" y="660" fill="#38bdf8" fillOpacity="0.32" fontSize="13" fontFamily="sans-serif" fontWeight="bold">H₂O</text>
      <text x="390" y="720" fill="#ec4899" fillOpacity="0.28" fontSize="15" fontFamily="serif" fontWeight="bold">∑</text>

      {/* ── BOTTOM WAVY HILLS & TEAL LEAF CLUSTERS ── */}
      {/* Lower wave 1 */}
      <path
        d="M -20 890 Q 70 850 180 875 T 440 860 L 440 960 L -20 960 Z"
        fill="#bae6fd"
        opacity="0.35"
      />
      {/* Lower wave 2 */}
      <path
        d="M -20 910 Q 110 870 230 895 T 440 885 L 440 960 L -20 960 Z"
        fill="#c4b5fd"
        opacity="0.28"
      />

      {/* Left side leaf cluster at bottom */}
      <g transform="translate(-10, 840)" fill="url(#bottomLeavesTeal)" opacity="0.75">
        <path d="M 22 75 Q 10 45 32 30 Q 38 52 22 75 Z" />
        <path d="M 34 78 Q 28 50 52 42 Q 50 64 34 78 Z" />
        <path d="M 12 82 Q 4 60 22 52 Q 22 70 12 82 Z" />
      </g>

      {/* Right side leaf cluster at bottom */}
      <g transform="translate(370, 830)" fill="url(#bottomLeavesTeal)" opacity="0.75">
        <path d="M 20 85 Q 40 50 15 35 Q 12 60 20 85 Z" />
        <path d="M 8 88 Q 22 55 -5 48 Q 2 72 8 88 Z" />
        <path d="M 28 92 Q 45 68 30 58 Q 30 78 28 92 Z" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   PROFILE HEADER ARTWORK (Pastel Waves, 3D Books, Bulb, Doodles)
───────────────────────────────────────────────────────────── */
function ProfileHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[270px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 270"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="profSkyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#ede9fe" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#cffafe" stopOpacity="0.7" />
        </linearGradient>

        <linearGradient id="profTopWave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#c4b5fd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id="profTopWave2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.7" />
          <stop offset="60%" stopColor="#f3e8ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.5" />
        </linearGradient>

        {/* 3D Book Gradients */}
        <linearGradient id="profBookBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id="profBookPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id="profBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pastel sky base */}
      <rect width="420" height="270" fill="url(#profSkyGrad)" />

      {/* Top curved decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 52 Q 330 92 250 65 T 110 52 Q 45 78 0 54 Z"
        fill="url(#profTopWave1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 34 Q 340 68 260 42 T 90 45 L 0 28 Z"
        fill="url(#profTopWave2)"
      />
      <path
        d="M 160 0 Q 240 48 330 32 T 420 46 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.4"
      />

      {/* ── HEADER SCIENCE & MATH DOODLES ── */}
      {/* H2O doodle (top left/center) */}
      <text
        x="135"
        y="42"
        fill="#38bdf8"
        fillOpacity="0.8"
        fontSize="12"
        fontFamily="sans-serif"
        fontWeight="bold"
      >
        H₂O
      </text>

      {/* E = mc² Formula */}
      <text
        x="156"
        y="96"
        fill="#3b82f6"
        fillOpacity="0.75"
        fontSize="14.5"
        fontFamily="serif"
        fontStyle="italic"
        fontWeight="bold"
      >
        E = mc²
      </text>

      {/* Paper Airplane (gliding toward top center) */}
      <g transform="translate(205, 42) rotate(-14)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 24 0 L 16 23 L 10 14 Z" fill="rgba(255,255,255,0.85)" />
        <line x1="24" y1="0" x2="10" y2="14" />
        <path d="M -3 16 Q -12 20 -20 18" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* Glowing Lightbulb (above books) */}
      <g transform="translate(262, 34)">
        <circle cx="16" cy="16" r="22" fill="url(#profBulbGlow)" />
        <line x1="16" y1="-2" x2="16" y2="-6" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="1" y1="5" x2="-3" y2="2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="31" y1="5" x2="35" y2="2" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="-2" y1="17" x2="-6" y2="17" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="17" x2="38" y2="17" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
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

      {/* Atom diagram (top right) */}
      <g transform="translate(362, 32)" stroke="#818cf8" strokeWidth="1.2" fill="none" opacity="0.75">
        <circle cx="14" cy="14" r="2.8" fill="#818cf8" fillOpacity="0.5" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(120 14 14)" />
        <circle cx="27" cy="14" r="1.3" fill="#818cf8" />
      </g>

      {/* Sparkles / Stars in header */}
      <g fill="#facc15" opacity="0.85">
        <path d="M 235 22 Q 235 25 238 25 Q 235 25 235 28 Q 235 25 232 25 Q 235 25 235 22 Z" />
        <path d="M 315 88 Q 315 91 318 91 Q 315 91 315 94 Q 315 91 312 91 Q 315 91 315 88 Z" />
        <circle cx="340" cy="20" r="1.6" fill="#f472b6" />
      </g>

      {/* ── 3D STACKED BOOKS ON THE RIGHT ── */}
      <g transform="translate(258, 128)">
        {/* Soft cyan/lavender podium shadow */}
        <ellipse cx="78" cy="74" rx="72" ry="14" fill="#a5b4fc" opacity="0.25" />
        <ellipse cx="78" cy="72" rx="66" ry="11" fill="#e0e7ff" opacity="0.45" />

        {/* Bottom Pink/Magenta 3D Book */}
        <g transform="translate(6, 42)">
          {/* Main book spine & base */}
          <rect x="0" y="0" width="124" height="20" rx="5" fill="url(#profBookPink)" />
          {/* White pages block */}
          <rect x="6" y="2" width="114" height="15" rx="3" fill="#ffffff" />
          {/* Page lines */}
          <line x1="8" y1="7" x2="114" y2="7" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="8" y1="11" x2="114" y2="11" stroke="#f1f5f9" strokeWidth="1" />
          {/* Left book spine cap */}
          <rect x="0" y="0" width="16" height="20" rx="5" fill="#e11d48" />
          {/* Yellow bookmark ribbon */}
          <path d="M 78 18 L 84 18 L 84 27 L 81 24 L 78 27 Z" fill="#fbbf24" />
        </g>

        {/* Top Royal Blue 3D Book */}
        <g transform="translate(18, 20)">
          {/* Main book spine & base */}
          <rect x="0" y="0" width="112" height="20" rx="5" fill="url(#profBookBlue)" />
          {/* White pages block */}
          <rect x="6" y="2" width="102" height="15" rx="3" fill="#ffffff" />
          {/* Page lines */}
          <line x1="8" y1="7" x2="102" y2="7" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="8" y1="11" x2="102" y2="11" stroke="#f1f5f9" strokeWidth="1" />
          {/* Left book spine cap */}
          <rect x="0" y="0" width="15" height="20" rx="5" fill="#1d4ed8" />
          {/* White bookmark ribbon */}
          <path d="M 82 17 L 88 17 L 88 26 L 85 23 L 82 26 Z" fill="#f8fafc" />
        </g>

        {/* Green / Teal foliage leaves behind & beside books */}
        <g fill="#10b981" opacity="0.85">
          <path d="M 8 72 Q -6 54 2 36 Q 16 52 8 72 Z" fill="#14b8a6" />
          <path d="M 12 76 Q -4 72 -2 58 Q 12 62 12 76 Z" fill="#10b981" />
          <path d="M 134 78 Q 150 60 144 42 Q 134 56 134 78 Z" fill="#10b981" />
          <path d="M 128 82 Q 146 80 142 66 Q 130 70 128 82 Z" fill="#14b8a6" />
        </g>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN PROFILE PAGE COMPONENT
───────────────────────────────────────────────────────────── */
export default function ProfilePage() {
  const { user, profile, updateProfile, signOut, resetPassword, isOwnerAdmin } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    coaching_centre_name: '',
  });

  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string>(() => {
    return profile?.avatar_url || getCachedAvatar(user?.id) || '/images/default-avatar.jpg';
  });

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  // Sync form and avatar when profile or user changes
  useEffect(() => {
    if (profile || user) {
      setEditForm({
        full_name: profile?.full_name || '',
        email: profile?.email || user?.email || '',
        phone: profile?.phone || '',
        coaching_centre_name: profile?.coaching_centre_name || 'Anuj Tutoring Session',
      });

      if (profile?.avatar_url) {
        setPhotoUrl(profile.avatar_url);
      } else {
        const cached = getCachedAvatar(user?.id);
        if (cached) {
          setPhotoUrl(cached);
        } else {
          setPhotoUrl('/images/default-avatar.jpg');
        }
      }
    }
  }, [profile, user]);

  // Safe back navigation
  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  // Handle Profile Photo Upload
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    const validation = validateAvatarFile(file);
    if (!validation.valid) {
      toast.error(validation.error || 'Invalid image file');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setUploadingPhoto(true);
    const toastId = toast.loading('Uploading profile picture...');

    try {
      const userId = user?.id || 'admin';
      const uploadedUrl = await uploadProfilePhoto(file, userId);

      // Save persistent profile avatar_url
      const { error } = await updateProfile({ avatar_url: uploadedUrl });

      if (error) {
        console.warn('Profile update notice:', error.message);
      }

      setPhotoUrl(uploadedUrl);
      toast.success('Profile picture updated!', { id: toastId });
    } catch (err: unknown) {
      console.error('Photo upload error:', err);
      const msg = err instanceof Error ? err.message : 'Failed to upload photo';
      toast.error(msg, { id: toastId });
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Handle Edit Save
  const handleSave = async () => {
    const trimmedName = editForm.full_name.trim();
    const trimmedEmail = editForm.email.trim();
    const trimmedPhone = editForm.phone.trim();
    const trimmedCentre = editForm.coaching_centre_name.trim();

    if (!trimmedName) {
      toast.error('Full Name cannot be empty');
      return;
    }

    if (!trimmedEmail) {
      toast.error('Email cannot be empty');
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setSaving(true);
    try {
      // 1. Update profiles table
      const { error } = await updateProfile({
        full_name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone || null,
        coaching_centre_name: trimmedCentre || null,
      });

      if (error) {
        toast.error('Failed to update profile: ' + error.message);
        setSaving(false);
        return;
      }

      // 2. If email changed and different from auth user email, attempt auth email update
      if (user?.email && trimmedEmail !== user.email) {
        const { error: authError } = await supabase.auth.updateUser({ email: trimmedEmail });
        if (authError) {
          console.warn('Auth email update notice:', authError.message);
        } else {
          toast.success('Confirmation email sent to verify new address');
        }
      }

      toast.success('Profile updated successfully');
      setEditing(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to save changes';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  // Handle Edit Cancel
  const handleCancel = () => {
    setEditForm({
      full_name: profile?.full_name || 'Anuj Yadav',
      email: profile?.email || user?.email || 'pryadavai63@gamil.com',
      phone: profile?.phone || '+91 98765 43210',
      coaching_centre_name: profile?.coaching_centre_name || 'AK',
    });
    setEditing(false);
  };

  // Handle Password Reset
  const handleResetPassword = async () => {
    const targetEmail = user?.email || profile?.email || editForm.email;
    if (!targetEmail) {
      toast.error('No email address available for password reset');
      return;
    }

    setSendingReset(true);
    const { error } = await resetPassword(targetEmail);
    setSendingReset(false);

    if (error) {
      toast.error('Failed to send reset email: ' + error.message);
    } else {
      toast.success('Password reset email sent! Check your inbox.');
    }
  };

  // Handle Sign Out
  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
      navigate('/login');
    } catch (err: unknown) {
      console.error('Logout error:', err);
      toast.error('Failed to sign out');
    } finally {
      setLoggingOut(false);
      setShowLogoutConfirm(false);
    }
  };

  // Formatted display values
  const displayName = profile?.full_name || 'Teacher / Admin';
  const displayEmail = profile?.email || user?.email || '';
  const displayPhone = profile?.phone || 'Not added';
  const displayCentre = profile?.coaching_centre_name || 'Anuj Tutoring Session';

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf2ff] via-[#f4f0ff] to-[#edf7ff] overflow-x-hidden selection:bg-purple-100">
      {/* Educational Background Doodles Pattern */}
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-2 px-4 z-10 overflow-hidden">
        {/* Whimsical Header Artwork (Waves, E=mc², H2O, 3D Books, Lightbulb) */}
        <ProfileHeaderArt />

        <div className="relative z-10">
          {/* Circular Back Button */}
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(37,99,235,0.08)] border border-blue-100/80 flex items-center justify-center cursor-pointer hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#0e1d40] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Heading & Subtitle */}
          <div className="mt-3">
            <h1 className="text-[28px] font-extrabold text-[#0e1d40] tracking-tight leading-tight font-sans">
              Profile
            </h1>
            <p className="text-[14px] font-medium text-[#536582] leading-snug mt-0.5">
              Manage your account
            </p>
          </div>

          {/* Circular Profile Photo with Overlapping Camera Button */}
          <div className="mt-3.5 mb-2 flex items-center">
            <div className="relative">
              {/* Profile Photo Avatar Frame */}
              <div className="w-[88px] h-[88px] rounded-full ring-4 ring-white shadow-[0_4px_16px_rgba(37,99,235,0.12)] overflow-hidden bg-white flex items-center justify-center">
                <img
                  src={photoUrl}
                  alt={displayName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to default avatar image
                    const target = e.currentTarget;
                    if (target.src !== window.location.origin + '/images/default-avatar.jpg') {
                      target.src = '/images/default-avatar.jpg';
                    }
                  }}
                />

                {/* Uploading loading overlay */}
                {uploadingPhoto && (
                  <div className="absolute inset-0 bg-black/45 rounded-full flex items-center justify-center backdrop-blur-xs">
                    <Loader2 size={24} className="text-white animate-spin" />
                  </div>
                )}
              </div>

              {/* Overlapping Camera Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingPhoto}
                aria-label="Upload profile photo"
                title="Upload profile photo"
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#1d64f2] text-white flex items-center justify-center shadow-md ring-2 ring-white hover:bg-[#1a56d0] active:scale-95 transition-all cursor-pointer focus:outline-none disabled:opacity-60"
              >
                <Camera size={15} strokeWidth={2.4} />
              </button>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT: CARDS ── */}
      <main className="relative z-10 flex-1 px-4 pt-2 pb-28">
        {/* ── CARD 1: ACCOUNT DETAILS ── */}
        <div className="bg-white rounded-[26px] p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100/90 mb-4 transition-all">
          {/* Card Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-extrabold text-[#0e1d40] tracking-tight">
              Account Details
            </h2>

            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 bg-[#e0edff] hover:bg-[#d0e3ff] text-[#2563eb] font-bold text-xs px-3.5 py-1.5 rounded-full transition-colors cursor-pointer active:scale-95"
              >
                <Edit2 size={13} strokeWidth={2.5} />
                <span>Edit</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCancel}
                className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer rounded-full hover:bg-slate-100"
                aria-label="Cancel editing"
              >
                <X size={18} strokeWidth={2.3} />
              </button>
            )}
          </div>

          {/* Card Body: Display Mode or Edit Mode */}
          {editing ? (
            /* ── EDIT MODE ── */
            <div className="space-y-3.5 pt-1">
              {/* Full Name Input */}
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">
                  Full Name
                </label>
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-[#f3e8ff] flex items-center justify-center absolute left-1.5 top-1">
                    <User size={18} className="text-[#9333ea]" />
                  </div>
                  <input
                    type="text"
                    value={editForm.full_name}
                    onChange={(e) => setEditForm((p) => ({ ...p, full_name: e.target.value }))}
                    placeholder="Full Name"
                    className="w-full pl-13 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">
                  Email
                </label>
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-[#ffe4e6] flex items-center justify-center absolute left-1.5 top-1">
                    <Mail size={18} className="text-[#f43f5e]" />
                  </div>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Email address"
                    className="w-full pl-13 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-400 bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-[#dcfce7] flex items-center justify-center absolute left-1.5 top-1">
                    <Phone size={18} className="text-[#10b981]" />
                  </div>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 Phone number"
                    className="w-full pl-13 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400 bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Coaching Centre Input */}
              <div>
                <label className="text-xs font-semibold text-slate-500 mb-1 block">
                  Coaching Centre
                </label>
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-[#fef3c7] flex items-center justify-center absolute left-1.5 top-1">
                    <School size={18} className="text-[#f59e0b]" />
                  </div>
                  <input
                    type="text"
                    value={editForm.coaching_centre_name}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, coaching_centre_name: e.target.value }))
                    }
                    placeholder="Coaching Centre name"
                    className="w-full pl-13 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-400 bg-slate-50/50"
                  />
                </div>
              </div>

              {/* Action Buttons: Cancel & Save */}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm bg-[#1d64f2] hover:bg-[#1a56d0] text-white flex items-center justify-center gap-1.5 shadow-sm shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* ── DISPLAY MODE (Matching Reference Image) ── */
            <div className="space-y-4">
              {/* Full Name */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#f3e8ff] flex items-center justify-center flex-shrink-0 shadow-xs">
                  <User size={20} className="text-[#9333ea]" strokeWidth={2.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                    Full Name
                  </p>
                  <p className="text-[15.5px] font-bold text-[#0e1d40] truncate leading-snug">
                    {displayName}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#ffe4e6] flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Mail size={20} className="text-[#f43f5e]" strokeWidth={2.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                    Email
                  </p>
                  <p className="text-[15.5px] font-bold text-[#0e1d40] truncate leading-snug">
                    {displayEmail}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#dcfce7] flex items-center justify-center flex-shrink-0 shadow-xs">
                  <Phone size={20} className="text-[#10b981]" strokeWidth={2.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                    Phone
                  </p>
                  <p className="text-[15.5px] font-bold text-[#0e1d40] truncate leading-snug">
                    {displayPhone}
                  </p>
                </div>
              </div>

              {/* Coaching Centre */}
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#fef3c7] flex items-center justify-center flex-shrink-0 shadow-xs">
                  <School size={20} className="text-[#f59e0b]" strokeWidth={2.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                    Coaching Centre
                  </p>
                  <p className="text-[15.5px] font-bold text-[#0e1d40] truncate leading-snug">
                    {displayCentre}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── CARD: OWNER ADMIN (ONLY visible to verified owner_admin) ── */}
        {isOwnerAdmin && (
          <div className="bg-[#eff6ff]/90 border border-[#bfdbfe] rounded-[26px] p-4 shadow-[0_2px_12px_rgba(37,99,235,0.06)] mb-4">
            <div className="flex items-center justify-between mb-2 px-1">
              <h2 className="text-[#1d4ed8] font-extrabold text-[16px] tracking-tight flex items-center gap-1.5">
                <ShieldCheck size={19} className="text-[#2563eb]" />
                Owner Administration
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#dbeafe] text-[#1e40af] px-2 py-0.5 rounded-full">
                Authorized
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="w-full bg-white rounded-[20px] p-3 shadow-xs border border-blue-100 flex items-center justify-between hover:bg-white/95 active:scale-[0.99] transition-all cursor-pointer focus:outline-none"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#dbeafe] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={22} className="text-[#2563eb]" strokeWidth={2.2} />
                </div>
                <div className="text-left">
                  <p className="text-[15px] font-bold text-[#0e1d40] leading-tight">
                    Admin Management Console
                  </p>
                  <p className="text-[12px] font-medium text-[#64748b] leading-tight mt-0.5">
                    User accounts, records inspection & security
                  </p>
                </div>
              </div>

              <ChevronRight size={19} className="text-[#94a3b8] flex-shrink-0 mr-1" strokeWidth={2.3} />
            </button>
          </div>
        )}

        {/* ── CARD 2: SECURITY ── */}
        <div className="bg-[#faf5ff]/85 border border-[#f3e8ff] rounded-[26px] p-4 shadow-[0_2px_12px_rgba(168,85,247,0.04)] mb-4">
          <h2 className="text-[#7e22ce] font-extrabold text-[16px] mb-2 px-1 tracking-tight">
            Security
          </h2>

          <button
            type="button"
            onClick={handleResetPassword}
            disabled={sendingReset}
            className="w-full bg-white rounded-[20px] p-3 shadow-xs border border-purple-50/70 flex items-center justify-between hover:bg-white/95 active:scale-[0.99] transition-all cursor-pointer focus:outline-none disabled:opacity-60"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#e0f2fe] flex items-center justify-center flex-shrink-0">
                <Lock size={20} className="text-[#0284c7]" strokeWidth={2.2} />
              </div>
              <div className="text-left">
                <p className="text-[15px] font-bold text-[#0e1d40] leading-tight">
                  {sendingReset ? 'Sending Reset Link...' : 'Change Password'}
                </p>
                <p className="text-[12px] font-medium text-[#64748b] leading-tight mt-0.5">
                  Send a reset link to your email
                </p>
              </div>
            </div>

            <ChevronRight size={19} className="text-[#94a3b8] flex-shrink-0 mr-1" strokeWidth={2.3} />
          </button>
        </div>

        {/* ── CARD 3: ACCOUNT INFO (LOGOUT) ── */}
        <div className="bg-[#f0fdf4]/85 border border-[#d1fae5] rounded-[26px] p-4 shadow-[0_2px_12px_rgba(16,185,129,0.04)] mb-6">
          <h2 className="text-[#059669] font-extrabold text-[16px] mb-2 px-1 tracking-tight">
            Account Info
          </h2>

          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full bg-white rounded-[20px] p-3 shadow-xs border border-emerald-50/70 flex items-center justify-between hover:bg-white/95 active:scale-[0.99] transition-all cursor-pointer focus:outline-none"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#ffe4e6] flex items-center justify-center flex-shrink-0">
                <LogOut size={20} className="text-[#f43f5e]" strokeWidth={2.2} />
              </div>
              <div className="text-left">
                <p className="text-[15px] font-bold text-[#0e1d40] leading-tight">
                  Logout
                </p>
                <p className="text-[12px] font-medium text-[#64748b] leading-tight mt-0.5">
                  Sign out from your account
                </p>
              </div>
            </div>

            <ChevronRight size={19} className="text-[#94a3b8] flex-shrink-0 mr-1" strokeWidth={2.3} />
          </button>
        </div>
      </main>

      {/* Confirmation Dialog for Logout */}
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
        title="Sign Out?"
        message="Are you sure you want to sign out from your account?"
        confirmText="Sign Out"
        loading={loggingOut}
      />

      {/* Fixed Bottom Navigation with Purple Active Highlight for Profile */}
      <BottomNav activeTab="profile" />
    </div>
  );
}

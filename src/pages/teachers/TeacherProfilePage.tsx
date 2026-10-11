import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Pencil,
  GraduationCap,
  Phone,
  Mail,
  FileText,
  User,
  School,
  Camera,
  Trash2,
  Save,
  Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import { Teacher } from '../../types';
import Modal from '../../components/ui/Modal';
import BottomNav from '../../components/layout/BottomNav';
import {
  validateImageFile,
  uploadTeacherPhoto,
  deleteTeacherPhoto,
  ensureValidPhotoUrl,
} from '../../lib/teacherStorage';

/* ─────────────────────────────────────────────────────────────
   BACKGROUND EDUCATIONAL DOODLES PATTERN (Margin & Bottom Art)
───────────────────────────────────────────────────────────── */
function TeacherProfileBackgroundPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0 select-none overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 960"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="teachProfPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" result="blur" />
        </filter>
        <linearGradient id="teachProfBottomLeaves" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>

      {/* Floating Gentle Pastel Ambient Blooms */}
      <circle cx="35" cy="310" r="65" fill="#bae6fd" opacity="0.35" filter="url(#teachProfPastelGlow)" />
      <circle cx="390" cy="330" r="70" fill="#f3e8ff" opacity="0.4" filter="url(#teachProfPastelGlow)" />
      <circle cx="30" cy="500" r="65" fill="#fed7aa" opacity="0.32" filter="url(#teachProfPastelGlow)" />
      <circle cx="395" cy="520" r="70" fill="#fbcfe8" opacity="0.38" filter="url(#teachProfPastelGlow)" />
      <circle cx="45" cy="720" r="60" fill="#bbf7d0" opacity="0.35" filter="url(#teachProfPastelGlow)" />
      <circle cx="385" cy="740" r="70" fill="#fef08a" opacity="0.35" filter="url(#teachProfPastelGlow)" />

      {/* ── LEFT MARGIN DOODLES ── */}
      {/* Lightbulb (left) */}
      <g transform="translate(10, 320)" stroke="#fbbf24" strokeOpacity="0.32" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17 M 8 19 L 12 19" />
        <line x1="10" y1="0" x2="10" y2="2" />
        <line x1="2" y1="10" x2="0" y2="10" />
        <line x1="18" y1="10" x2="20" y2="10" />
      </g>

      {/* Open book outline (left) */}
      <g transform="translate(10, 240)" stroke="#60a5fa" strokeOpacity="0.28" fill="none" strokeWidth="1.2">
        <path d="M 2 7 Q 10 4 18 6 L 18 21 Q 10 18 2 22 Z" />
        <path d="M 18 6 Q 26 4 34 7 L 34 22 Q 26 18 18 21 Z" />
      </g>

      {/* Atom diagram (left) */}
      <g transform="translate(8, 430)" stroke="#60a5fa" strokeOpacity="0.3" fill="none" strokeWidth="1.2">
        <circle cx="14" cy="14" r="2.5" fill="#60a5fa" fillOpacity="0.4" />
        <ellipse cx="14" cy="14" rx="13" ry="5" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="13" ry="5" transform="rotate(120 14 14)" />
      </g>

      {/* Star sparkle (left) */}
      <g transform="translate(18, 550)" fill="#f472b6" fillOpacity="0.35">
        <path d="M 6 0 L 8 4 L 12 6 L 8 8 L 6 12 L 4 8 L 0 6 L 4 4 Z" />
      </g>

      {/* Math / DNA (left) */}
      <g transform="translate(10, 640)" stroke="#a855f7" strokeOpacity="0.28" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
        <line x1="5" y1="6" x2="13" y2="6" />
        <line x1="7" y1="18" x2="11" y2="18" />
        <line x1="5" y1="30" x2="13" y2="30" />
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
      <g transform="translate(386, 440)" stroke="#06b6d4" strokeOpacity="0.3" fill="none" strokeWidth="1.3">
        <path d="M 10 0 L 16 0 M 13 0 L 13 8 L 22 22 A 3 3 0 0 1 19 26 L 7 26 A 3 3 0 0 1 4 22 L 13 8" />
        <path d="M 7 20 Q 13 18 19 20" />
        <circle cx="11" cy="16" r="1.2" fill="#06b6d4" fillOpacity="0.35" />
      </g>

      {/* Star sparkle (right) */}
      <g transform="translate(388, 545)" fill="#facc15" fillOpacity="0.35">
        <path d="M 6 0 L 8 4 L 12 6 L 8 8 L 6 12 L 4 8 L 0 6 L 4 4 Z" />
      </g>

      {/* Formulas right */}
      <text x="388" y="660" fill="#38bdf8" fillOpacity="0.32" fontSize="13" fontFamily="sans-serif" fontWeight="bold">H₂O</text>
      <text x="390" y="720" fill="#ec4899" fillOpacity="0.28" fontSize="15" fontFamily="serif" fontWeight="bold">∑</text>

      {/* ── BOTTOM WAVY HILLS & TEAL LEAF CLUSTERS ── */}
      <path
        d="M -20 890 Q 70 850 180 875 T 440 860 L 440 960 L -20 960 Z"
        fill="#bae6fd"
        opacity="0.35"
      />
      <path
        d="M -20 910 Q 110 870 230 895 T 440 885 L 440 960 L -20 960 Z"
        fill="#c4b5fd"
        opacity="0.28"
      />

      {/* Left side leaf cluster at bottom */}
      <g transform="translate(-10, 840)" fill="url(#teachProfBottomLeaves)" opacity="0.75">
        <path d="M 22 75 Q 10 45 32 30 Q 38 52 22 75 Z" />
        <path d="M 34 78 Q 28 50 52 42 Q 50 64 34 78 Z" />
        <path d="M 12 82 Q 4 60 22 52 Q 22 70 12 82 Z" />
      </g>

      {/* Right side leaf cluster at bottom */}
      <g transform="translate(370, 830)" fill="url(#teachProfBottomLeaves)" opacity="0.75">
        <path d="M 20 85 Q 40 50 15 35 Q 12 60 20 85 Z" />
        <path d="M 8 88 Q 22 55 -5 48 Q 2 72 8 88 Z" />
        <path d="M 28 92 Q 45 68 30 58 Q 30 78 28 92 Z" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER ARTWORK (Waves, 3D Books, Bulb, Leaves, Doodles)
───────────────────────────────────────────────────────────── */
function TeacherProfileHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[290px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 290"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="tpSkyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#ede9fe" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#cffafe" stopOpacity="0.7" />
        </linearGradient>

        <linearGradient id="tpTopWave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#c4b5fd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id="tpTopWave2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.7" />
          <stop offset="60%" stopColor="#f3e8ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.5" />
        </linearGradient>

        <linearGradient id="tpBookBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id="tpBookPink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>

        <radialGradient id="tpBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Pastel sky base */}
      <rect width="420" height="290" fill="url(#tpSkyGrad)" />

      {/* Top curved decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 52 Q 330 92 250 65 T 110 52 Q 45 78 0 54 Z"
        fill="url(#tpTopWave1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 34 Q 340 68 260 42 T 90 45 L 0 28 Z"
        fill="url(#tpTopWave2)"
      />
      <path
        d="M 160 0 Q 240 48 330 32 T 420 46 L 420 0 Z"
        fill="#fbcfe8"
        opacity="0.4"
      />

      {/* ── SCIENCE & MATH DOODLES IN HEADER ── */}
      {/* H2O (top center-left) */}
      <text
        x="138"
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
        x="158"
        y="96"
        fill="#3b82f6"
        fillOpacity="0.75"
        fontSize="14"
        fontFamily="serif"
        fontStyle="italic"
        fontWeight="bold"
      >
        E = mc²
      </text>

      {/* Paper Airplane gliding left */}
      <g transform="translate(205, 42) rotate(-14)" stroke="#60a5fa" strokeWidth="1.2" fill="none">
        <path d="M 0 10 L 24 0 L 16 23 L 10 14 Z" fill="rgba(255,255,255,0.85)" />
        <line x1="24" y1="0" x2="10" y2="14" />
        <path d="M -3 16 Q -12 20 -20 18" strokeDasharray="2,2" stroke="#93c5fd" />
      </g>

      {/* Glowing Lightbulb */}
      <g transform="translate(258, 44)">
        <circle cx="16" cy="16" r="20" fill="url(#tpBulbGlow)" />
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
      <g transform="translate(340, 78)" stroke="#818cf8" strokeWidth="1.2" fill="none" opacity="0.75">
        <circle cx="14" cy="14" r="2.8" fill="#818cf8" fillOpacity="0.5" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="14" ry="5.5" transform="rotate(120 14 14)" />
        <circle cx="27" cy="14" r="1.3" fill="#818cf8" />
      </g>

      {/* ── 3D STACKED BOOKS ON THE RIGHT ── */}
      <g transform="translate(296, 160)">
        {/* Soft cyan/lavender podium shadow */}
        <ellipse cx="58" cy="54" rx="54" ry="11" fill="#a5b4fc" opacity="0.22" />

        {/* Bottom Pink/Magenta 3D Book */}
        <g transform="translate(4, 30)">
          <rect x="0" y="0" width="102" height="17" rx="4" fill="url(#tpBookPink)" />
          <rect x="5" y="2" width="94" height="13" rx="2" fill="#ffffff" />
          <line x1="7" y1="6" x2="94" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="7" y1="10" x2="94" y2="10" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="13" height="17" rx="4" fill="#e11d48" />
          <path d="M 64 15 L 70 15 L 70 23 L 67 20 L 64 23 Z" fill="#fbbf24" />
        </g>

        {/* Top Royal Blue 3D Book */}
        <g transform="translate(14, 12)">
          <rect x="0" y="0" width="92" height="17" rx="4" fill="url(#tpBookBlue)" />
          <rect x="5" y="2" width="84" height="13" rx="2" fill="#ffffff" />
          <line x1="7" y1="6" x2="84" y2="6" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="7" y1="10" x2="84" y2="10" stroke="#f1f5f9" strokeWidth="1" />
          <rect x="0" y="0" width="12" height="17" rx="4" fill="#1d4ed8" />
          <path d="M 68 14 L 74 14 L 74 22 L 71 19 L 68 22 Z" fill="#f8fafc" />
        </g>

        {/* Foliage leaves framing the books */}
        <g fill="#10b981" opacity="0.85">
          <path d="M 2 54 Q -10 38 -2 24 Q 10 38 2 54 Z" fill="#14b8a6" />
          <path d="M 6 58 Q -6 54 -4 44 Q 6 48 6 58 Z" fill="#10b981" />
          <path d="M 110 58 Q 124 44 118 30 Q 110 42 110 58 Z" fill="#10b981" />
          <path d="M 106 62 Q 120 60 116 50 Q 106 52 106 62 Z" fill="#14b8a6" />
        </g>
      </g>

      {/* Left side foliage leaves framing photo */}
      <g transform="translate(8, 120)" fill="#14b8a6" opacity="0.85">
        <path d="M 12 70 Q -4 48 4 30 Q 18 46 12 70 Z" fill="#10b981" />
        <path d="M 18 74 Q 2 68 6 54 Q 18 58 18 74 Z" fill="#14b8a6" />
        <path d="M 26 78 Q 38 56 46 42 Q 40 62 26 78 Z" fill="#10b981" />
      </g>

      {/* Sparkles / Stars in header */}
      <g fill="#facc15" opacity="0.85">
        <path d="M 90 290 Q 90 293 93 293 Q 90 293 90 296 Q 90 293 87 293 Q 90 293 90 290 Z" />
        <path d="M 326 318 Q 326 321 329 321 Q 326 321 326 324 Q 326 321 323 321 Q 326 321 326 318 Z" />
        <circle cx="376" cy="180" r="1.8" fill="#f472b6" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN TEACHER PROFILE DETAILS PAGE COMPONENT
───────────────────────────────────────────────────────────── */
export default function TeacherProfilePage() {
  const { teacherId } = useParams<{ teacherId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);
  const [additionalInfo, setAdditionalInfo] = useState<string>('');

  // Edit Modal State
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    role: 'Teacher',
    qualification: '',
    institution: '',
    phone: '',
    email: '',
    additional_info: '',
  });

  // Photo upload in edit modal
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [photoRemoved, setPhotoRemoved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Fetch teacher details
  const fetchTeacher = async () => {
    if (!teacherId || !user) return;
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('teachers')
        .select('*')
        .eq('id', teacherId)
        .eq('admin_id', user.id)
        .single();

      if (error || !data) {
        console.error('Teacher fetch error:', error);
        toast.error('Teacher not found');
        setTeacher(null);
      } else {
        const t = data as Teacher;
        // Verify photo URL if notes-files signed URL is needed
        if (t.photo_url && t.photo_url.includes('/notes-files/') && !t.photo_url.includes('/object/sign/')) {
          const validUrl = await ensureValidPhotoUrl(t.photo_url);
          if (validUrl) t.photo_url = validUrl;
        }

        // Load additional information from localStorage or teacher object
        const savedInfo =
          t.additional_info ||
          localStorage.getItem(`ats_teacher_info_${t.id}`) ||
          '';

        setTeacher(t);
        setAdditionalInfo(savedInfo);
      }
    } catch (err) {
      console.error('Fetch teacher error:', err);
      toast.error('Failed to load teacher profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeacher();
  }, [teacherId, user]);

  // Open edit modal
  const handleOpenEdit = () => {
    if (!teacher) return;

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPhotoRemoved(false);
    setPreviewUrl(teacher.photo_url || null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setEditForm({
      name: teacher.name || '',
      role: teacher.role || 'Teacher',
      qualification: teacher.qualification || '',
      institution: teacher.institution || '',
      phone: teacher.phone || '',
      email: teacher.email || '',
      additional_info: additionalInfo || '',
    });

    setShowEditModal(true);
  };

  // Close edit modal
  const handleCloseEdit = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setPhotoRemoved(false);
    setShowEditModal(false);
  };

  // Handle Photo selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error || 'Invalid image file');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPhotoRemoved(false);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemovePhoto = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setPhotoRemoved(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle Save
  const handleSave = async () => {
    if (!teacher || !user) return;

    const trimmedName = editForm.name.trim();
    if (!trimmedName) {
      toast.error('Teacher name is required');
      return;
    }

    // Basic email format check if email provided
    if (editForm.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(editForm.email.trim())) {
        toast.error('Please enter a valid email address');
        return;
      }
    }

    setSaving(true);
    try {
      let finalPhotoUrl = teacher.photo_url;

      if (photoRemoved) {
        if (teacher.photo_url) {
          await deleteTeacherPhoto(teacher.photo_url, teacher.id);
        }
        finalPhotoUrl = null;
      } else if (selectedFile) {
        finalPhotoUrl = await uploadTeacherPhoto(selectedFile, teacher.id);
      }

      const newAdditionalInfo = editForm.additional_info.trim();
      const updatePayload: Record<string, unknown> = {
        name: trimmedName,
        role: editForm.role,
        qualification: editForm.qualification.trim() || null,
        institution: editForm.institution.trim() || null,
        phone: editForm.phone.trim() || null,
        email: editForm.email.trim() || null,
        photo_url: finalPhotoUrl,
        additional_info: newAdditionalInfo || null,
        updated_at: new Date().toISOString(),
      };

      // Try updating in Supabase with additional_info
      let { error } = await supabase
        .from('teachers')
        .update(updatePayload)
        .eq('id', teacher.id)
        .eq('admin_id', user.id);

      // If additional_info column is not yet present in live DB cache, fallback safely
      if (error && error.message?.includes('additional_info')) {
        delete updatePayload.additional_info;
        const retry = await supabase
          .from('teachers')
          .update(updatePayload)
          .eq('id', teacher.id)
          .eq('admin_id', user.id);
        error = retry.error;
      }

      if (error) {
        throw new Error(error.message || 'Database update failed');
      }

      // Persist additional information in localStorage and state
      localStorage.setItem(`ats_teacher_info_${teacher.id}`, newAdditionalInfo);
      setAdditionalInfo(newAdditionalInfo);

      // Update local teacher object
      setTeacher((prev) =>
        prev
          ? {
              ...prev,
              name: trimmedName,
              role: editForm.role,
              qualification: editForm.qualification.trim() || null,
              institution: editForm.institution.trim() || null,
              phone: editForm.phone.trim() || null,
              email: editForm.email.trim() || null,
              photo_url: finalPhotoUrl,
              additional_info: newAdditionalInfo,
            }
          : null
      );

      toast.success('Teacher details updated successfully');
      handleCloseEdit();
    } catch (err: unknown) {
      console.error('Update teacher error:', err);
      toast.error((err as Error).message || 'Failed to update teacher details');
    } finally {
      setSaving(false);
    }
  };

  // Safe back navigation
  const handleBack = () => {
    navigate('/teachers');
  };

  // Loading state
  if (loading) {
    return (
      <div className="relative min-h-screen max-w-md mx-auto flex flex-col items-center justify-center bg-gradient-to-b from-[#eaf2ff] via-[#f4f0ff] to-[#edf7ff]">
        <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mb-3" />
        <p className="text-slate-600 font-semibold text-sm">Loading teacher profile...</p>
      </div>
    );
  }

  // Not found state
  if (!teacher) {
    return (
      <div className="relative min-h-screen max-w-md mx-auto flex flex-col items-center justify-center px-4 bg-gradient-to-b from-[#eaf2ff] via-[#f4f0ff] to-[#edf7ff]">
        <div className="bg-white rounded-3xl p-8 shadow-sm text-center max-w-xs border border-blue-100">
          <User size={48} className="text-blue-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-800 mb-1">Teacher Not Found</h2>
          <p className="text-slate-500 text-sm mb-5">The requested teacher profile could not be found.</p>
          <button
            type="button"
            onClick={handleBack}
            className="w-full btn-primary py-2.5 rounded-xl font-bold text-sm"
          >
            Back to Teachers
          </button>
        </div>
      </div>
    );
  }

  // Format education details: qualification & institution
  const educationParts = [teacher.qualification, teacher.institution].filter(Boolean);
  const educationText = educationParts.length > 0 ? educationParts.join(' — ') : '—';

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf2ff] via-[#f4f0ff] to-[#edf7ff] overflow-x-hidden selection:bg-purple-100">
      {/* Educational Background Doodles Pattern */}
      <TeacherProfileBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-2 px-4 z-10 overflow-hidden">
        {/* Whimsical Header Artwork (Waves, E=mc², H2O, 3D Books, Lightbulb) */}
        <TeacherProfileHeaderArt />

        <div className="relative z-10">
          {/* Top Control Bar: Back Button (Left) & Edit Button (Right) */}
          <div className="flex items-center justify-between">
            {/* Circular Back Button */}
            <button
              type="button"
              onClick={handleBack}
              aria-label="Back to Teachers"
              title="Back to Teachers"
              className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(37,99,235,0.08)] border border-blue-100/80 flex items-center justify-center cursor-pointer hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
            >
              <ChevronLeft size={22} className="text-[#0e1d40] -ml-0.5" strokeWidth={2.6} />
            </button>

            {/* Pill Edit Button */}
            <button
              type="button"
              onClick={handleOpenEdit}
              aria-label="Edit Teacher"
              title="Edit Teacher"
              className="flex items-center gap-1.5 bg-[#e0edff] hover:bg-[#d0e3ff] text-[#2563eb] font-bold text-xs px-4 py-2 rounded-full transition-colors cursor-pointer active:scale-95 shadow-xs"
            >
              <Pencil size={13} strokeWidth={2.5} />
              <span>Edit</span>
            </button>
          </div>

          {/* Centered Teacher Profile Photo */}
          <div className="mt-2 flex flex-col items-center">
            <div className="w-[104px] h-[104px] rounded-full ring-4 ring-white shadow-[0_6px_20px_rgba(37,99,235,0.12)] overflow-hidden bg-white flex items-center justify-center">
              {teacher.photo_url ? (
                <img
                  src={teacher.photo_url}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to initial avatar if photo fails loading
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector('.avatar-fallback')) {
                      const fallback = document.createElement('div');
                      fallback.className =
                        'avatar-fallback w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-3xl select-none';
                      fallback.innerText = teacher.name.charAt(0).toUpperCase();
                      parent.appendChild(fallback);
                    }
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-3xl select-none">
                  {teacher.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {/* Teacher's Full Name */}
            <h1 className="text-[23px] sm:text-[25px] font-extrabold text-[#0e1d40] tracking-tight leading-tight text-center mt-3 font-sans">
              {teacher.name}
            </h1>

            {/* Role Badge */}
            <div className="mt-1.5 flex justify-center">
              <span className="inline-block px-4 py-1 rounded-full text-xs font-bold bg-[#dbeafe] text-[#1d4ed8] shadow-2xs">
                {teacher.role || 'Teacher'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT: TEACHER DETAILS CARD ── */}
      <main className="relative z-10 flex-1 px-4 pt-4 pb-28">
        <div className="bg-white rounded-[28px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(15,23,42,0.04)] border border-slate-100/90 mb-5">
          {/* Card Header Title */}
          <h2 className="text-[18px] font-extrabold text-[#0e1d40] tracking-tight mb-4">
            Teacher Details
          </h2>

          <div className="space-y-4">
            {/* Row 1: Education */}
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#f3e8ff] flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                <GraduationCap size={20} className="text-[#9333ea]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                  Education
                </p>
                <p className="text-[14.5px] font-bold text-[#0e1d40] leading-snug break-words">
                  {educationText}
                </p>
              </div>
            </div>

            {/* Row 2: Phone Number */}
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#dcfce7] flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                <Phone size={20} className="text-[#10b981]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                  Phone Number
                </p>
                <p className="text-[14.5px] font-bold text-[#0e1d40] leading-snug">
                  {teacher.phone || '—'}
                </p>
              </div>
            </div>

            {/* Row 3: Email Address */}
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#ffe4e6] flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                <Mail size={20} className="text-[#f43f5e]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                  Email Address
                </p>
                <p className="text-[14.5px] font-bold text-[#0e1d40] leading-snug break-all">
                  {teacher.email || '—'}
                </p>
              </div>
            </div>

            {/* Row 4: Additional Information */}
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#fef3c7] flex items-center justify-center flex-shrink-0 shadow-xs mt-0.5">
                <FileText size={20} className="text-[#f59e0b]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-slate-400 leading-tight mb-0.5">
                  Additional Information
                </p>
                <p className="text-[13.5px] font-medium text-slate-700 leading-relaxed whitespace-pre-line break-words">
                  {additionalInfo || 'No additional information provided.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── EDIT TEACHER MODAL ── */}
      <Modal isOpen={showEditModal} onClose={handleCloseEdit} title="Edit Teacher Details">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
          className="space-y-3.5"
        >
          {/* Photo Upload Area */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1.5">Profile Photo</label>
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 ring-2 ring-blue-100 flex-shrink-0 flex items-center justify-center shadow-xs">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <User size={28} className="text-slate-400" />
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Camera size={14} />
                  <span>{previewUrl ? 'Change Photo' : 'Upload Photo'}</span>
                </button>

                {previewUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Mr. Anuj Yadav"
                className="input-field pl-10 text-sm"
                required
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Role</label>
            <select
              value={editForm.role}
              onChange={(e) => setEditForm((p) => ({ ...p, role: e.target.value }))}
              className="input-field text-sm"
            >
              <option value="Teacher">Teacher</option>
              <option value="Assistant Teacher">Assistant Teacher</option>
              <option value="Subject Expert">Subject Expert</option>
            </select>
          </div>

          {/* Qualification */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Qualification</label>
            <div className="relative">
              <GraduationCap size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                value={editForm.qualification}
                onChange={(e) => setEditForm((p) => ({ ...p, qualification: e.target.value }))}
                placeholder="e.g. B.Sc."
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          {/* Institution */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Institution</label>
            <div className="relative">
              <School size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                value={editForm.institution}
                onChange={(e) => setEditForm((p) => ({ ...p, institution: e.target.value }))}
                placeholder="e.g. Dr. B R Ambedkar Vishwavidyalaya, Agra"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))}
                placeholder="e.g. +91 98765 43210"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="e.g. anuj.yadav@example.com"
                className="input-field pl-10 text-sm"
              />
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">
              Additional Information
            </label>
            <div className="relative">
              <textarea
                value={editForm.additional_info}
                onChange={(e) => setEditForm((p) => ({ ...p, additional_info: e.target.value }))}
                placeholder="Enter details, bio, or experience..."
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 bg-white"
              />
            </div>
          </div>

          {/* Modal Action Buttons: Cancel & Save */}
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCloseEdit}
              disabled={saving}
              className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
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
        </form>
      </Modal>

      {/* Fixed Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

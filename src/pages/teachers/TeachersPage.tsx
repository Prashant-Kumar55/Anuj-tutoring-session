import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Award,
  Camera,
  Upload,
  ChevronLeft,
  Pencil,
  BookOpen,
  Home,
  User,
  GraduationCap,
  Phone,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { Teacher } from '../../types';
import {
  validateImageFile,
  uploadTeacherPhoto,
  deleteTeacherPhoto,
  ensureValidPhotoUrl,
} from '../../lib/teacherStorage';

/* ─────────────────────────────────────────────────────────────
   TEACHER CARD COLOR THEMES (Matching reference image)
   1. Blue (Mr. Anuj Yadav)
   2. Lavender / Purple (Mrs. Priya)
   3. Mint Green / Teal (Mrs. Divya Bansal)
   4. Soft Pink
   5. Light Yellow
───────────────────────────────────────────────────────────── */
interface TeacherCardTheme {
  topBorder: string;
  cardGradient: string;
  borderColor: string;
  shadow: string;
}

const TEACHER_CARD_THEMES: TeacherCardTheme[] = [
  // 1. Blue
  {
    topBorder: 'border-t-[3.5px] border-t-[#2563eb]',
    cardGradient: 'linear-gradient(135deg, #e3effe 0%, #edf5ff 45%, #e1eefe 100%)',
    borderColor: 'border-[#bfdbfe]/80',
    shadow: 'shadow-[0_4px_16px_rgba(37,99,235,0.06)]',
  },
  // 2. Lavender / Purple
  {
    topBorder: 'border-t-[3.5px] border-t-[#9333ea]',
    cardGradient: 'linear-gradient(135deg, #f3e8ff 0%, #faf5ff 45%, #f1e6ff 100%)',
    borderColor: 'border-[#e9d5ff]/80',
    shadow: 'shadow-[0_4px_16px_rgba(124,58,237,0.06)]',
  },
  // 3. Mint Green / Teal
  {
    topBorder: 'border-t-[3.5px] border-t-[#0d9488]',
    cardGradient: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdf4 45%, #dcfce7 100%)',
    borderColor: 'border-[#99f6e4]/80',
    shadow: 'shadow-[0_4px_16px_rgba(13,148,136,0.06)]',
  },
  // 4. Soft Pink
  {
    topBorder: 'border-t-[3.5px] border-t-[#db2777]',
    cardGradient: 'linear-gradient(135deg, #ffe4e6 0%, #fff1f2 45%, #ffe4ec 100%)',
    borderColor: 'border-[#fecdd3]/80',
    shadow: 'shadow-[0_4px_16px_rgba(219,39,119,0.06)]',
  },
  // 5. Light Yellow
  {
    topBorder: 'border-t-[3.5px] border-t-[#d97706]',
    cardGradient: 'linear-gradient(135deg, #fef9c3 0%, #fefce8 45%, #fef3c7 100%)',
    borderColor: 'border-[#fde68a]/80',
    shadow: 'shadow-[0_4px_16px_rgba(180,83,9,0.06)]',
  },
];

/* ─────────────────────────────────────────────────────────────
   BACKGROUND EDUCATIONAL DOODLES PATTERN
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
        <filter id="teacherPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
        </filter>
      </defs>

      <circle cx="35" cy="320" r="55" fill="#bae6fd" opacity="0.4" filter="url(#teacherPastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#teacherPastelGlow)" />
      <circle cx="30" cy="490" r="60" fill="#fed7aa" opacity="0.35" filter="url(#teacherPastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#teacherPastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.4" filter="url(#teacherPastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.38" filter="url(#teacherPastelGlow)" />

      {/* Doodles Left */}
      <g transform="translate(8, 290)" stroke="#60a5fa" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 2 46 L 36 46 L 2 4 Z" />
        <path d="M 7 41 L 26 41 L 7 15 Z" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="2" y1="20" x2="6" y2="20" />
      </g>
      <g transform="translate(10, 395)" stroke="#fbbf24" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17" />
      </g>
      <g transform="translate(10, 490)" stroke="#ec4899" strokeOpacity="0.22" fill="none" strokeWidth="1.3">
        <path d="M 3 0 Q 15 12 3 24 T 3 48" />
        <path d="M 15 0 Q 3 12 15 24 T 15 48" />
      </g>

      {/* Doodles Right */}
      <g transform="translate(385, 290)" stroke="#8b5cf6" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
      </g>
      <g transform="translate(385, 510)" stroke="#6366f1" strokeOpacity="0.26" fill="none" strokeWidth="1.3">
        <circle cx="15" cy="15" r="2.6" fill="#6366f1" fillOpacity="0.35" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(60 15 15)" />
      </g>
      <g transform="translate(385, 625)" stroke="#db2777" strokeOpacity="0.24" fill="none" strokeWidth="1.3">
        <path d="M 2 7 Q 10 4 18 6 L 18 21 Q 10 18 2 22 Z" />
        <path d="M 18 6 Q 26 4 34 7 L 34 22 Q 26 18 18 21 Z" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER ARTWORK (Waves, E=mc2, H2O, Books, Lightbulb, Foliage)
───────────────────────────────────────────────────────────── */
function TeacherHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[180px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 180"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="teachHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="teachWave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="teachWave2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <radialGradient id="teachBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="420" height="180" fill="url(#teachHeaderGrad)" />

      {/* Top curved pastel decorative wave ribbons */}
      <path
        d="M 0 0 L 420 0 L 420 48 Q 345 84 275 60 T 130 50 Q 55 75 0 52 Z"
        fill="url(#teachWave1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 32 Q 355 65 280 40 T 110 44 L 0 26 Z"
        fill="url(#teachWave2)"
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
        <rect x="4" y="30" width="108" height="17" rx="4" fill="#fb7185" />
        <rect x="8" y="32" width="100" height="12" rx="2" fill="#ffffff" />
        <rect x="10" y="16" width="100" height="16" rx="4" fill="#67e8f9" />
        <rect x="14" y="18" width="92" height="10" rx="2" fill="#ffffff" />
        <rect x="16" y="2" width="92" height="16" rx="4" fill="#38bdf8" />
        <rect x="20" y="4" width="84" height="10" rx="2" fill="#ffffff" />
      </g>

      {/* Foliage leaves */}
      <g fill="#22c55e" opacity="0.8">
        <path d="M 268 98 Q 256 88 260 76 Q 268 86 268 98 Z" />
        <path d="M 266 102 Q 252 100 250 90 Q 262 92 266 102 Z" />
        <path d="M 390 108 Q 402 96 400 82 Q 392 92 390 108 Z" />
      </g>

      {/* Glowing Lightbulb */}
      <g transform="translate(262, 16)">
        <circle cx="16" cy="16" r="20" fill="url(#teachBulbGlow)" />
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
   BOTTOM NAVIGATION BAR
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
          <div className="w-14 h-9 rounded-2xl bg-[#fae8ff] hover:bg-[#f3e8ff] flex items-center justify-center transition-colors">
            <User size={21} strokeWidth={2} className="text-[#a855f7]" />
          </div>
          <span className="text-[11px] font-semibold text-[#a855f7] mt-1">
            Profile
          </span>
        </NavLink>
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN TEACHERS PAGE COMPONENT
───────────────────────────────────────────────────────────── */
export default function TeachersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [deleteTeacher, setDeleteTeacher] = useState<Teacher | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    role: 'Teacher',
    qualification: '',
    institution: '',
    phone: '',
    email: '',
  });
  const [saving, setSaving] = useState(false);

  // Photo upload and preview state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [photoRemoved, setPhotoRemoved] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Concurrency & duplicate submission guards
  const isSavingRef = useRef(false);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  /**
   * Deduplicates teacher records in memory and database.
   */
  const deduplicateAndCleanTeachers = async (
    rows: Teacher[],
    adminId: string
  ): Promise<Teacher[]> => {
    if (!rows || rows.length <= 1) return rows || [];

    const seen = new Map<string, Teacher>();
    const duplicateIdsToDelete: string[] = [];

    for (const t of rows) {
      const key = `${(t.name || '').trim().toLowerCase()}__${(t.role || '').trim().toLowerCase()}`;
      const existing = seen.get(key);

      if (!existing) {
        seen.set(key, t);
      } else {
        if (t.photo_url && !existing.photo_url) {
          duplicateIdsToDelete.push(existing.id);
          seen.set(key, t);
        } else {
          duplicateIdsToDelete.push(t.id);
        }
      }
    }

    if (duplicateIdsToDelete.length > 0) {
      try {
        await supabase
          .from('teachers')
          .delete()
          .in('id', duplicateIdsToDelete)
          .eq('admin_id', adminId);
      } catch (err) {
        console.warn('Failed to delete duplicate rows from DB:', err);
      }
    }

    const cleanedList: Teacher[] = [];
    for (const teacher of seen.values()) {
      if (
        teacher.photo_url &&
        teacher.photo_url.includes('/notes-files/') &&
        !teacher.photo_url.includes('/object/sign/')
      ) {
        const validUrl = await ensureValidPhotoUrl(teacher.photo_url);
        if (validUrl && validUrl !== teacher.photo_url) {
          teacher.photo_url = validUrl;
          try {
            await supabase
              .from('teachers')
              .update({ photo_url: validUrl })
              .eq('id', teacher.id)
              .eq('admin_id', adminId);
          } catch (err) {
            console.warn('Failed to update valid photo URL:', err);
          }
        }
      }
      cleanedList.push(teacher);
    }

    return cleanedList;
  };

  const fetchTeachers = async () => {
    if (!user) return;
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('teachers')
        .select('*')
        .eq('admin_id', user.id)
        .order('display_order');

      if (error) {
        console.error('Fetch teachers error:', error);
        toast.error('Failed to load teachers');
        setLoading(false);
        return;
      }

      const rawTeachers = data || [];
      const cleanTeachers = await deduplicateAndCleanTeachers(rawTeachers, user.id);
      setTeachers(cleanTeachers);
    } catch (err) {
      console.error('fetchTeachers error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [user]);

  const closeModal = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setPhotoRemoved(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setShowModal(false);
  };

  const openModal = (teacher?: Teacher) => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPhotoRemoved(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    if (teacher) {
      setEditingTeacher(teacher);
      setPreviewUrl(teacher.photo_url || null);
      setImageErrors((prev) => {
        const next = { ...prev };
        delete next[teacher.id];
        return next;
      });
      setForm({
        name: teacher.name,
        role: teacher.role || 'Teacher',
        qualification: teacher.qualification || '',
        institution: teacher.institution || '',
        phone: teacher.phone || '',
        email: teacher.email || '',
      });
    } else {
      setEditingTeacher(null);
      setPreviewUrl(null);
      setForm({
        name: '',
        role: 'Teacher',
        qualification: '',
        institution: '',
        phone: '',
        email: '',
      });
    }
    setShowModal(true);
  };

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
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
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

  const handleSave = async () => {
    if (!form.name.trim() || !user) {
      toast.error('Name is required');
      return;
    }

    if (saving || isSavingRef.current) return;
    isSavingRef.current = true;
    setSaving(true);

    try {
      const teacherId = editingTeacher?.id || crypto.randomUUID();
      let finalPhotoUrl = editingTeacher ? editingTeacher.photo_url : null;

      if (photoRemoved) {
        if (editingTeacher?.photo_url) {
          await deleteTeacherPhoto(editingTeacher.photo_url, teacherId);
        }
        finalPhotoUrl = null;
      } else if (selectedFile) {
        finalPhotoUrl = await uploadTeacherPhoto(selectedFile, teacherId);
      }

      if (editingTeacher) {
        const updatePayload = {
          name: form.name.trim(),
          role: form.role,
          qualification: form.qualification.trim() || null,
          institution: form.institution.trim() || null,
          phone: form.phone.trim() || null,
          email: form.email.trim() || null,
          photo_url: finalPhotoUrl,
          updated_at: new Date().toISOString(),
        };

        const { error } = await supabase
          .from('teachers')
          .update(updatePayload)
          .eq('id', teacherId)
          .eq('admin_id', user.id);

        if (error) {
          throw new Error(error.message || 'Database update failed');
        }
      } else {
        const insertPayload = {
          id: teacherId,
          admin_id: user.id,
          name: form.name.trim(),
          role: form.role,
          qualification: form.qualification.trim() || null,
          institution: form.institution.trim() || null,
          phone: form.phone.trim() || null,
          email: form.email.trim() || null,
          photo_url: finalPhotoUrl,
          display_order: teachers.length,
          is_active: true,
        };

        const { error } = await supabase.from('teachers').insert(insertPayload);

        if (error) {
          throw new Error(error.message || 'Database insert failed');
        }
      }

      toast.success(editingTeacher ? 'Teacher updated successfully' : 'Teacher added successfully');

      setImageErrors((prev) => {
        const next = { ...prev };
        delete next[teacherId];
        return next;
      });

      closeModal();
      await fetchTeachers();
    } catch (err: unknown) {
      console.error('Save teacher error:', err);
      toast.error((err as Error).message || 'Unable to save changes. Please try again.');
    } finally {
      isSavingRef.current = false;
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTeacher || !user) return;
    setDeleting(true);
    try {
      if (deleteTeacher.photo_url) {
        await deleteTeacherPhoto(deleteTeacher.photo_url, deleteTeacher.id);
      }

      const { error } = await supabase
        .from('teachers')
        .delete()
        .eq('id', deleteTeacher.id)
        .eq('admin_id', user.id);

      if (error) {
        console.error('Delete teacher error:', error);
        toast.error('Failed to remove teacher');
      } else {
        toast.success(`${deleteTeacher.name} removed`);
        setTeachers((prev) => prev.filter((t) => t.id !== deleteTeacher.id));
        setDeleteTeacher(null);
      }
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Failed to remove teacher');
    } finally {
      setDeleting(false);
    }
  };

  const renderRoleBadge = (role: string) => {
    if (role === 'Teacher') {
      return (
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#dbeafe] text-[#1d4ed8]">
          Teacher
        </span>
      );
    }
    if (role === 'Assistant Teacher') {
      return (
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#fed7aa] text-[#c2410c]">
          Assistant Teacher
        </span>
      );
    }
    if (role === 'Subject Expert') {
      return (
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#ccfbf1] text-[#0f766e]">
          Subject Expert
        </span>
      );
    }
    return (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
        {role}
      </span>
    );
  };

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      {/* Background Educational Line Doodles Pattern */}
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-4 px-4 z-10 overflow-hidden">
        <TeacherHeaderArt />

        <div className="relative z-10">
          {/* Back Button */}
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs border border-blue-100/80 shadow-[0_2px_8px_rgba(37,99,235,0.08)] flex items-center justify-center cursor-pointer hover:bg-white active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#2563eb] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Heading, Subtitle, and Add Teacher Button */}
          <div className="flex items-end justify-between mt-3.5">
            <div>
              <h1 className="text-[27px] font-extrabold text-[#0e1d40] tracking-tight leading-tight font-sans">
                Teachers
              </h1>
              <p className="text-[13.5px] font-medium text-[#536582] leading-snug mt-0.5">
                Teaching staff
              </p>
            </div>

            <button
              type="button"
              onClick={() => openModal()}
              className="flex items-center gap-1.5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] active:scale-95 text-white text-sm font-bold px-4 py-2.5 rounded-full shadow-md shadow-blue-500/25 transition-all cursor-pointer flex-shrink-0"
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Add Teacher</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── TEACHER CARDS LIST ── */}
      <main className="relative z-10 flex-1 px-4 pt-2 pb-28">
        {loading ? (
          <div className="space-y-3.5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[125px] rounded-[26px] bg-white/60 animate-pulse border border-slate-100/80 shadow-xs"
              />
            ))}
          </div>
        ) : teachers.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 text-center border border-blue-100/70 shadow-sm mt-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-xs">
              <User size={26} strokeWidth={2.2} />
            </div>
            <p className="text-slate-800 font-bold text-base">No teachers added yet</p>
            <p className="text-slate-500 text-xs mt-1 max-w-xs mx-auto">
              Add teaching staff and mentors to display their profiles, qualifications, and photos.
            </p>
            <div className="mt-4 flex items-center justify-center">
              <button
                type="button"
                onClick={() => openModal()}
                className="btn-primary text-xs py-2.5 px-5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Plus size={16} strokeWidth={2.5} /> Add Teacher
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {teachers.map((teacher, idx) => {
              const theme = TEACHER_CARD_THEMES[idx % TEACHER_CARD_THEMES.length];
              const detailsText = [teacher.qualification, teacher.institution]
                .filter(Boolean)
                .join(' — ');

              return (
                <div
                  key={teacher.id}
                  style={{ background: theme.cardGradient }}
                  onClick={() => navigate(`/teachers/${teacher.id}`)}
                  className={`group relative w-full rounded-[26px] border ${theme.borderColor} ${theme.topBorder} ${theme.shadow} p-3.5 sm:p-4 flex items-start gap-3.5 text-left transition-all duration-200 active:scale-[0.99] hover:shadow-md overflow-hidden cursor-pointer`}
                >
                  {/* Inner Soft Organic Wave Swoosh Graphic */}
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none rounded-[26px] overflow-hidden"
                    preserveAspectRatio="none"
                    viewBox="0 0 360 90"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M 125 90 Q 180 66 225 48 T 360 12 L 360 90 Z"
                      fill="rgba(255, 255, 255, 0.55)"
                    />
                    <path
                      d="M 190 90 Q 250 62 295 40 T 360 22 L 360 90 Z"
                      fill="rgba(255, 255, 255, 0.35)"
                    />
                  </svg>

                  {/* Left: Circular Teacher Profile Photo */}
                  <div className="relative z-10 w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-white ring-2 ring-white/90 shadow-xs flex items-center justify-center mt-0.5">
                    {teacher.photo_url && !imageErrors[teacher.id] ? (
                      <img
                        src={teacher.photo_url}
                        alt={teacher.name}
                        className="w-full h-full object-cover"
                        onError={() => {
                          setImageErrors((prev) => ({ ...prev, [teacher.id]: true }));
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl select-none">
                        {teacher.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  {/* Center & Right: Teacher Information and Actions */}
                  <div className="relative z-10 flex-1 min-w-0 pr-0.5">
                    {/* Top Row: Name & Role on Left, Edit & Delete Buttons on Right */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-[#0e1d40] text-[16.5px] leading-tight truncate">
                          {teacher.name}
                        </h3>

                        {/* Role Badge */}
                        <div className="mt-1">
                          {renderRoleBadge(teacher.role)}
                        </div>
                      </div>

                      {/* Right: Edit & Delete Circular Action Buttons */}
                      <div className="flex items-center gap-1.5 flex-shrink-0 ml-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(teacher);
                          }}
                          aria-label={`Edit ${teacher.name}`}
                          title="Edit teacher"
                          className="w-8.5 h-8.5 rounded-full bg-[#dbeafe]/80 hover:bg-[#dbeafe] text-[#2563eb] flex items-center justify-center transition-colors cursor-pointer shadow-xs focus:outline-none"
                        >
                          <Pencil size={14} strokeWidth={2.2} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteTeacher(teacher);
                          }}
                          aria-label={`Delete ${teacher.name}`}
                          title="Delete teacher"
                          className="w-8.5 h-8.5 rounded-full bg-[#fee2e2]/80 hover:bg-[#fee2e2] text-[#ef4444] flex items-center justify-center transition-colors cursor-pointer shadow-xs focus:outline-none"
                        >
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                    </div>

                    {/* Qualification & Institution with GraduationCap Icon */}
                    {detailsText ? (
                      <div className="flex items-start gap-1.5 text-slate-600 text-[12px] font-medium mt-2 leading-snug">
                        <GraduationCap size={14} className="text-slate-500 flex-shrink-0 mt-0.5" />
                        <span className="break-words">{detailsText}</span>
                      </div>
                    ) : null}

                    {/* Phone Number with Phone Icon directly below Education */}
                    {teacher.phone ? (
                      <div className="flex items-center gap-1.5 text-slate-600 text-[12px] font-medium mt-1.5 leading-snug">
                        <Phone size={13} className="text-slate-500 flex-shrink-0" />
                        <span>{teacher.phone}</span>
                      </div>
                    ) : null}

                    {/* If neither education nor phone exists, display email if present */}
                    {!detailsText && !teacher.phone && teacher.email ? (
                      <div className="flex items-center gap-1.5 text-slate-500 text-[11.5px] mt-1.5 truncate">
                        <span>{teacher.email}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── ADD / EDIT TEACHER MODAL ── */}
      <Modal
        isOpen={showModal}
        onClose={closeModal}
        title={editingTeacher ? 'Edit Teacher' : 'Add Teacher'}
      >
        <div className="space-y-4">
          {/* Profile Photo Upload & Preview Section */}
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50/80 rounded-2xl border border-slate-100">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Profile Photo
            </span>

            {/* Circular Preview */}
            <div className="relative mb-2">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-white shadow-sm border-2 border-primary-200 flex items-center justify-center">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={() => setPreviewUrl(null)}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {form.name.trim()
                        ? form.name.trim().charAt(0).toUpperCase()
                        : (editingTeacher?.name.charAt(0).toUpperCase() || '?')}
                    </span>
                  </div>
                )}
              </div>

              {/* Camera Trigger Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 bg-primary-800 hover:bg-primary-700 active:bg-primary-900 text-white rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer"
                title={previewUrl ? 'Change Photo' : 'Upload Photo'}
                aria-label="Upload photo"
              >
                <Camera size={14} />
              </button>
            </div>

            {/* Hidden native file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
              id="teacher-photo-input"
            />

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
              {previewUrl ? (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary-800 bg-white hover:bg-primary-50 active:bg-primary-100 border border-primary-200 rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    <Upload size={13} />
                    Change Photo
                  </button>
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 bg-white hover:bg-red-50 active:bg-red-100 border border-red-200 rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    Remove Photo
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary-800 bg-white hover:bg-primary-50 active:bg-primary-100 border border-primary-200 rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  <Upload size={13} />
                  Upload Photo
                </button>
              )}
            </div>

            <p className="text-[11px] text-slate-400 mt-2 text-center">
              JPG, PNG, or WebP • Max 5 MB
            </p>
          </div>

          <div>
            <label className="label-text">Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Mr. Anuj Yadav"
              className="input-field"
              autoFocus
            />
          </div>

          <div>
            <label className="label-text">Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="input-field"
            >
              <option value="Teacher">Teacher</option>
              <option value="Assistant Teacher">Assistant Teacher</option>
              <option value="Subject Expert">Subject Expert</option>
            </select>
          </div>

          <div>
            <label className="label-text">Qualification</label>
            <input
              type="text"
              value={form.qualification}
              onChange={(e) => setForm((p) => ({ ...p, qualification: e.target.value }))}
              placeholder="e.g. B.Sc., M.Sc., B.Ed."
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Institution</label>
            <input
              type="text"
              value={form.institution}
              onChange={(e) => setForm((p) => ({ ...p, institution: e.target.value }))}
              placeholder="e.g. Dr. B R Ambedkar Vishwavidyalaya, Agra"
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Phone (Optional)</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="Phone number"
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Email (Optional)</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="Email address"
              className="input-field"
            />
          </div>

          {/* Form action buttons */}
          <div className="pt-3 pb-1 space-y-2">
            <button
              id="save-teacher-btn"
              type="button"
              onClick={handleSave}
              disabled={saving || !form.name.trim()}
              className="w-full btn-primary py-3 px-6 rounded-xl font-semibold text-base flex items-center justify-center shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {saving ? 'Saving...' : editingTeacher ? 'Save Changes' : 'Save Teacher'}
            </button>
            <button
              type="button"
              onClick={closeModal}
              disabled={saving}
              className="w-full py-2.5 px-4 text-sm font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer text-center"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE CONFIRMATION DIALOG ── */}
      <ConfirmDialog
        isOpen={!!deleteTeacher}
        onClose={() => setDeleteTeacher(null)}
        onConfirm={handleDelete}
        title="Remove Teacher?"
        message={`Remove ${deleteTeacher?.name} from the teaching staff?`}
        loading={deleting}
      />

      {/* ── BOTTOM NAVIGATION ── */}
      <NotesBottomNav />
    </div>
  );
}

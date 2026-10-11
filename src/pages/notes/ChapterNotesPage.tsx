import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import {
  FileText,
  Trash2,
  Download,
  Eye,
  ChevronLeft,
  Pencil,
  BookOpen,
  Home,
  User,
  File as FileIcon,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import { Note, Chapter, CLASS_DISPLAY, ClassType } from '../../types';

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
        <filter id="detailPastelGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
        </filter>
      </defs>

      <circle cx="35" cy="320" r="55" fill="#bae6fd" opacity="0.4" filter="url(#detailPastelGlow)" />
      <circle cx="390" cy="330" r="60" fill="#f3e8ff" opacity="0.45" filter="url(#detailPastelGlow)" />
      <circle cx="30" cy="490" r="60" fill="#fed7aa" opacity="0.35" filter="url(#detailPastelGlow)" />
      <circle cx="395" cy="510" r="60" fill="#fbcfe8" opacity="0.4" filter="url(#detailPastelGlow)" />
      <circle cx="35" cy="670" r="55" fill="#bbf7d0" opacity="0.4" filter="url(#detailPastelGlow)" />
      <circle cx="390" cy="690" r="65" fill="#fef08a" opacity="0.38" filter="url(#detailPastelGlow)" />

      {/* Doodles */}
      <g transform="translate(8, 290)" stroke="#60a5fa" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <path d="M 2 46 L 36 46 L 2 4 Z" />
        <path d="M 7 41 L 26 41 L 7 15 Z" />
      </g>
      <g transform="translate(10, 395)" stroke="#fbbf24" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <circle cx="10" cy="10" r="7" />
        <path d="M 7 17 L 13 17" />
      </g>
      <g transform="translate(385, 290)" stroke="#8b5cf6" strokeOpacity="0.25" fill="none" strokeWidth="1.3">
        <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" />
      </g>
      <g transform="translate(385, 510)" stroke="#6366f1" strokeOpacity="0.26" fill="none" strokeWidth="1.3">
        <circle cx="15" cy="15" r="2.6" fill="#6366f1" fillOpacity="0.35" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" />
        <ellipse cx="15" cy="15" rx="14" ry="5.5" transform="rotate(60 15 15)" />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER ARTWORK (Matching Master Design)
───────────────────────────────────────────────────────────── */
function DetailHeaderArt() {
  return (
    <svg
      className="absolute top-0 right-0 w-full h-[180px] pointer-events-none select-none z-0 overflow-visible"
      viewBox="0 0 420 180"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="detailHeaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id="detailWave1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="detailWave2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.45" />
        </linearGradient>

        <radialGradient id="detailBulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="420" height="180" fill="url(#detailHeaderGrad)" />

      <path
        d="M 0 0 L 420 0 L 420 48 Q 345 84 275 60 T 130 50 Q 55 75 0 52 Z"
        fill="url(#detailWave1)"
      />
      <path
        d="M 0 0 L 420 0 L 420 32 Q 355 65 280 40 T 110 44 L 0 26 Z"
        fill="url(#detailWave2)"
      />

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

      {/* Stack of 3 Books */}
      <g transform="translate(270, 75)">
        <ellipse cx="60" cy="54" rx="58" ry="8" fill="#1e293b" opacity="0.1" />
        <rect x="4" y="30" width="108" height="17" rx="4" fill="#fb7185" />
        <rect x="8" y="32" width="100" height="12" rx="2" fill="#ffffff" />
        <rect x="10" y="16" width="100" height="16" rx="4" fill="#67e8f9" />
        <rect x="14" y="18" width="92" height="10" rx="2" fill="#ffffff" />
        <rect x="16" y="2" width="92" height="16" rx="4" fill="#38bdf8" />
        <rect x="20" y="4" width="84" height="10" rx="2" fill="#ffffff" />
      </g>

      {/* Glowing Lightbulb */}
      <g transform="translate(262, 16)">
        <circle cx="16" cy="16" r="20" fill="url(#detailBulbGlow)" />
        <path
          d="M 9 16 C 9 10 12 7 16 7 C 20 7 23 10 23 16 C 23 19 21 21 21 24 L 11 24 C 11 21 9 19 9 16 Z"
          fill="#fef08a"
          stroke="#f59e0b"
          strokeWidth="1.6"
        />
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
   CHAPTER NOTES PAGE (Details & Study Material Management)
───────────────────────────────────────────────────────────── */
export default function ChapterNotesPage() {
  const { classId, subject, chapterId } = useParams<{
    classId: string;
    subject: string;
    chapterId: string;
  }>();
  const decodedSubject = decodeURIComponent(subject || '');
  const navigate = useNavigate();
  const { user } = useAuth();

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Chapter modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({ chapter_name: '', chapter_number: '', description: '' });
  const [updatingChapter, setUpdatingChapter] = useState(false);

  // Delete note state
  const [deleteNote, setDeleteNote] = useState<Note | null>(null);
  const [deletingNote, setDeletingNote] = useState(false);

  const classLabel = CLASS_DISPLAY[classId as ClassType] || `${classId} Class`;

  const fetchData = useCallback(async () => {
    if (!user || !chapterId) return;
    setLoading(true);
    try {
      const [chapterRes, notesRes] = await Promise.all([
        supabase.from('chapters').select('*').eq('id', chapterId).single(),
        supabase
          .from('notes')
          .select('*')
          .eq('admin_id', user.id)
          .eq('chapter_id', chapterId)
          .order('created_at', { ascending: false }),
      ]);
      if (chapterRes.data) {
        const chap = chapterRes.data as Chapter;
        setChapter(chap);
        setEditForm({
          chapter_name: chap.chapter_name,
          chapter_number: String(chap.chapter_number || ''),
          description: chap.description || '',
        });
      }
      setNotes((notesRes.data as Note[]) || []);
    } catch (err) {
      console.error('Error fetching chapter data:', err);
    }
    setLoading(false);
  }, [user, chapterId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleUpdateChapter = async () => {
    if (!chapter || !editForm.chapter_name.trim() || !user) return;
    setUpdatingChapter(true);
    try {
      const parsedNum = parseInt(editForm.chapter_number);
      const chapterNum = !isNaN(parsedNum) && parsedNum > 0 ? parsedNum : chapter.chapter_number;

      const { error } = await supabase
        .from('chapters')
        .update({
          chapter_name: editForm.chapter_name.trim(),
          chapter_number: chapterNum,
          description: editForm.description.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', chapter.id);

      if (error) throw error;

      await supabase
        .from('notes')
        .update({ chapter_name: editForm.chapter_name.trim() })
        .eq('chapter_id', chapter.id);

      toast.success('Chapter updated');
      setShowEditModal(false);
      fetchData();
    } catch (err: unknown) {
      console.error('Error updating chapter:', err);
      toast.error((err as Error).message || 'Failed to update chapter');
    } finally {
      setUpdatingChapter(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!deleteNote) return;
    setDeletingNote(true);
    try {
      if (deleteNote.file_url) {
        const path = deleteNote.file_url.split('/notes-files/')[1];
        if (path) await supabase.storage.from('notes-files').remove([path]);
      }

      const { error } = await supabase.from('notes').delete().eq('id', deleteNote.id);
      if (error) throw error;

      toast.success('Note deleted');
      setDeleteNote(null);
      await fetchData();
    } catch (err) {
      console.error('Delete error:', err);
      toast.error('Failed to delete note');
    } finally {
      setDeletingNote(false);
    }
  };

  const formatSize = (bytes: number | null) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (type: string | null) => {
    if (!type) return <FileText size={22} className="text-blue-600" />;
    if (type.includes('pdf')) return <FileText size={22} className="text-rose-600" />;
    if (type.includes('image')) return <FileIcon size={22} className="text-emerald-600" />;
    return <FileText size={22} className="text-indigo-600" />;
  };

  const openNote = async (note: Note) => {
    if (!note.file_url) return;
    let url = note.file_url;
    if (url.includes('notes-files') && !url.includes('/object/sign/')) {
      const path = url.split('notes-files/')[1]?.split('?')[0];
      if (path) {
        try {
          const { data } = await supabase.storage
            .from('notes-files')
            .createSignedUrl(decodeURIComponent(path), 3600);
          if (data?.signedUrl) url = data.signedUrl;
        } catch (e) {
          console.warn('Error signing note url:', e);
        }
      }
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-gradient-to-b from-[#eaf0ff] via-[#f3f0ff] to-[#edf4ff] overflow-x-hidden selection:bg-blue-100">
      <EducationalBackgroundPattern />

      {/* ── HEADER SECTION ── */}
      <header className="relative pt-4 pb-4 px-4 z-10 overflow-hidden">
        <DetailHeaderArt />

        <div className="relative z-10">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(`/notes/${classId}/${encodeURIComponent(decodedSubject)}`)}
            aria-label="Back to Chapters"
            className="w-10 h-10 rounded-2xl bg-white/85 backdrop-blur-xs border border-blue-100/80 shadow-[0_2px_8px_rgba(37,99,235,0.08)] flex items-center justify-center cursor-pointer hover:bg-white active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#2563eb] -ml-0.5" strokeWidth={2.6} />
          </button>

          {/* Title, Subtitle, and Chapter Edit Button */}
          <div className="flex items-end justify-between mt-3.5">
            <div className="pr-2 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[24px] font-extrabold text-[#0e1d40] tracking-tight leading-tight line-clamp-1 font-sans">
                  {chapter?.chapter_name || 'Chapter Notes'}
                </h1>
                <button
                  type="button"
                  onClick={() => setShowEditModal(true)}
                  aria-label="Edit Chapter"
                  className="p-1 rounded-lg text-slate-400 hover:text-blue-600 transition-colors"
                >
                  <Pencil size={15} />
                </button>
              </div>
              <p className="text-[13px] font-medium text-[#536582] leading-snug mt-0.5">
                {chapter?.chapter_number ? `Chapter ${chapter.chapter_number} • ` : ''}
                {decodedSubject} • {classLabel}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ── NOTES / DOCUMENTS LIST ── */}
      <main className="relative z-10 flex-1 px-4 pt-2 pb-28">
        {loading ? (
          <div className="space-y-3.5">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="h-[84px] rounded-[24px] bg-white/60 animate-pulse border border-slate-100/80 shadow-xs"
              />
            ))}
          </div>
        ) : notes.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 text-center border border-blue-100/70 shadow-sm mt-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-xs">
              <FileText size={26} strokeWidth={2.2} />
            </div>
            <p className="text-slate-800 font-bold text-base">No study material available</p>
            <p className="text-slate-500 text-xs mt-1 max-w-xs mx-auto">
              You can manage your chapters and subjects from the Notes section.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map(note => (
              <div
                key={note.id}
                className="bg-white/95 rounded-[22px] border border-blue-100/70 p-4 shadow-[0_3px_14px_rgba(29,78,216,0.04)] flex items-start gap-3.5 transition-shadow hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 shadow-xs">
                  {getFileIcon(note.file_type)}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-[15px] truncate leading-tight">
                    {note.title}
                  </p>
                  {note.file_name && (
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {note.file_name} {note.file_size ? `• ${formatSize(note.file_size)}` : ''}
                    </p>
                  )}
                  {note.description && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {note.description}
                    </p>
                  )}
                  <p className="text-[11px] text-slate-400 mt-1">
                    {new Date(note.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0 pt-0.5">
                  {note.file_url && (
                    <>
                      <button
                        type="button"
                        onClick={() => openNote(note)}
                        className="w-8.5 h-8.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
                        title="View Note"
                      >
                        <Eye size={16} strokeWidth={2} />
                      </button>

                      <a
                        href={note.file_url}
                        download={note.file_name || 'note'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8.5 h-8.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                        title="Download Note"
                      >
                        <Download size={16} strokeWidth={2} />
                      </a>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setDeleteNote(note)}
                    className="w-8.5 h-8.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-500 flex items-center justify-center transition-colors cursor-pointer"
                    title="Delete Note"
                  >
                    <Trash2 size={15} strokeWidth={2} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>


      {/* ── EDIT CHAPTER MODAL ── */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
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
              onClick={() => setShowEditModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdateChapter}
              disabled={updatingChapter || !editForm.chapter_name.trim()}
              className="flex-1 btn-primary"
            >
              {updatingChapter ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE NOTE CONFIRMATION ── */}
      <ConfirmDialog
        isOpen={!!deleteNote}
        onClose={() => setDeleteNote(null)}
        onConfirm={handleDeleteNote}
        title="Delete Note?"
        message={`Delete "${deleteNote?.title}"? This cannot be undone.`}
        loading={deletingNote}
      />

      <NotesBottomNav />
    </div>
  );
}

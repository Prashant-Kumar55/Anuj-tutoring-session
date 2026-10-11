import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Plus, UserX, Trash2, MoreVertical, Calendar, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import BottomNav from '../../components/layout/BottomNav';
import EducationalPageBackground from '../../components/layout/EducationalPageBackground';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';
import { Student, CLASS_DISPLAY, ClassType } from '../../types';

export default function ClassStudentsPage() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [filtered, setFiltered] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [deleteStudent, setDeleteStudent] = useState<Student | null>(null);
  const [deleting, setDeleting] = useState(false);

  const classLabel = CLASS_DISPLAY[classId as ClassType] || `${classId} Class`;

  const fetchStudents = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('admin_id', user.id)
      .eq('class', classId)
      .eq('is_active', true)
      .order('name');
    if (!error) setStudents(data || []);
    setLoading(false);
  }, [user, classId]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setFiltered(students);
    } else {
      setFiltered(
        students.filter((s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, students]);

  const handleDelete = async () => {
    if (!deleteStudent) return;
    setDeleting(true);
    const { error } = await supabase
      .from('students')
      .update({ is_active: false })
      .eq('id', deleteStudent.id);
    setDeleting(false);
    if (error) {
      toast.error('Failed to delete student');
    } else {
      toast.success(`${deleteStudent.name} removed successfully`);
      setStudents((prev) => prev.filter((s) => s.id !== deleteStudent.id));
      setDeleteStudent(null);
    }
  };

  // Pastel avatar color palette matching the reference image aesthetic
  const avatarColors = [
    'bg-[#ede9fe] text-[#8b5cf6]', // Lavender / Purple (matches Payal Kumari in reference)
    'bg-[#dbeafe] text-[#2563eb]', // Pastel Blue
    'bg-[#fce7f3] text-[#db2777]', // Pastel Pink
    'bg-[#e0e7ff] text-[#4f46e5]', // Pastel Indigo
    'bg-[#ccfbf1] text-[#0d9488]', // Pastel Teal
    'bg-[#fef3c7] text-[#d97706]', // Pastel Amber
  ];
  const getAvatarColor = (name: string) => {
    return avatarColors[name.charCodeAt(0) % avatarColors.length];
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <EducationalPageBackground>
      {/* ── HEADER SECTION ── */}
      <header className="pt-4 pb-3 px-4 z-10">
        {/* Top Control Row: Circular Back Button & Circular Menu Button */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-slate-100/90 flex items-center justify-center text-[#2563eb] hover:bg-slate-50 active:scale-95 transition-all focus:outline-none cursor-pointer"
          >
            <ArrowLeft size={20} strokeWidth={2.2} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              aria-label="More options"
              className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-slate-100/90 flex items-center justify-center text-[#2563eb] hover:bg-slate-50 active:scale-95 transition-all focus:outline-none cursor-pointer"
            >
              <MoreVertical size={20} strokeWidth={2.2} />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 min-w-48 z-30">
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    navigate(`/class/${classId}/add-student`);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 text-left transition-colors cursor-pointer"
                >
                  <Plus size={16} className="text-[#2563eb]" /> Add Student
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 text-left transition-colors cursor-pointer"
                >
                  <UserX size={16} className="text-red-500" /> Manage Students
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Second Row: Class Title, Student Count & Add Student Button */}
        <div className="flex items-end justify-between mt-3.5">
          <div>
            <h1 className="text-[26px] font-extrabold text-[#0e1d40] tracking-tight leading-tight">
              {classLabel}
            </h1>
            <p className="text-[13.5px] font-medium text-[#536582] mt-0.5">
              {students.length} student{students.length !== 1 ? 's' : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/class/${classId}/add-student`)}
            className="bg-[#0055ff] hover:bg-blue-700 active:scale-95 text-white font-semibold text-sm px-4 py-2 rounded-full flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,85,255,0.25)] transition-all cursor-pointer"
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>Add Student</span>
          </button>
        </div>
      </header>

      {/* ── SEARCH BAR ── */}
      <div className="px-4 mt-2 mb-3 z-10">
        <div className="bg-white rounded-full shadow-[0_4px_18px_rgba(29,78,216,0.05)] border border-slate-100/90 flex items-center px-4 py-3 gap-2.5 transition-shadow hover:shadow-[0_6px_22px_rgba(29,78,216,0.08)]">
          <Search size={18} className="text-slate-400 flex-shrink-0" strokeWidth={2} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search students..."
            className="flex-1 text-[14px] text-slate-800 placeholder-slate-400 outline-none bg-transparent font-normal"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-slate-400 hover:text-slate-600 text-lg leading-none cursor-pointer"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* ── STUDENT CARDS LIST ── */}
      <main className="px-4 pb-28 flex-1 z-10">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white/80 rounded-[26px] p-4 border border-white/80 shadow-xs animate-pulse flex items-center gap-3"
              >
                <div className="w-14 h-14 bg-slate-200 rounded-full" />
                <div className="flex-1">
                  <div className="h-4 bg-slate-200 rounded w-32 mb-2" />
                  <div className="h-3 bg-slate-100 rounded w-24" />
                </div>
                <div className="w-10 h-10 bg-slate-100 rounded-2xl" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-[28px] p-8 border border-white/80 shadow-xs mt-2">
            <EmptyState
              icon={User}
              title={searchQuery ? 'No students found' : 'No students yet'}
              description={
                searchQuery
                  ? 'Try a different student name'
                  : 'Add your first student using the button above'
              }
              action={
                !searchQuery ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/class/${classId}/add-student`)}
                    className="bg-[#0055ff] hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(0,85,255,0.25)] flex items-center gap-2 mx-auto cursor-pointer"
                  >
                    <Plus size={18} strokeWidth={2.4} /> Add Student
                  </button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((student) => (
              <div
                key={student.id}
                onClick={() => navigate(`/student/${student.id}`)}
                className="group bg-gradient-to-r from-white/95 via-white/90 to-blue-50/70 backdrop-blur-sm border border-blue-100/70 rounded-[26px] p-4 shadow-[0_4px_16px_rgba(37,99,235,0.04)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.08)] hover:-translate-y-0.5 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                {/* Avatar Initial or Photo */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl shadow-xs ${getAvatarColor(
                    student.name
                  )}`}
                >
                  {student.name.charAt(0).toUpperCase()}
                </div>

                {/* Student Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#0e1d40] text-[17px] truncate leading-tight">
                    {student.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#64748b] mt-1 font-medium">
                    <Calendar size={14} className="text-[#94a3b8] flex-shrink-0" />
                    <span>
                      Joined{' '}
                      {new Date(student.joining_date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                {/* Delete Button (Soft Blue Squircle) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteStudent(student);
                  }}
                  aria-label={`Remove ${student.name}`}
                  className="w-10 h-10 rounded-2xl bg-[#eff6ff] text-[#3b82f6] hover:bg-red-50 hover:text-red-500 active:scale-95 flex items-center justify-center transition-all flex-shrink-0 cursor-pointer"
                >
                  <Trash2 size={17} strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── DELETE CONFIRMATION DIALOG ── */}
      <ConfirmDialog
        isOpen={!!deleteStudent}
        onClose={() => setDeleteStudent(null)}
        onConfirm={handleDelete}
        title="Remove Student?"
        message={`Are you sure you want to remove ${deleteStudent?.name}? This action cannot be undone.`}
        confirmText="Remove"
        loading={deleting}
      />

      {/* ── BOTTOM NAVIGATION (Notes active as in reference image) ── */}
      <BottomNav activeTab="notes" />
    </EducationalPageBackground>
  );
}

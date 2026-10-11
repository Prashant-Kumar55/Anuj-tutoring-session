import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Edit2,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import BottomNav from '../../components/layout/BottomNav';
import EducationalPageBackground from '../../components/layout/EducationalPageBackground';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import {
  Student,
  FeeRecord,
  PerformanceRecord,
  MONTH_NAMES,
  FEE_STATUS_COLORS,
  FeeStatus,
  DEFAULT_SUBJECTS,
  ClassType,
} from '../../types';

type Tab = 'info' | 'fees' | 'performance';

export default function StudentDetailPage() {
  const { studentId } = useParams<{ studentId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [performance, setPerformance] = useState<PerformanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('info');
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Student>>({});
  const [savingEdit, setSavingEdit] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [editingFee, setEditingFee] = useState<FeeRecord | null>(null);
  const [feeForm, setFeeForm] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    amount: '',
    status: 'Pending' as FeeStatus,
    paid_on: '',
    notes: '',
  });
  const [savingFee, setSavingFee] = useState(false);
  const [showPerformanceModal, setShowPerformanceModal] = useState(false);
  const [perfForm, setPerfForm] = useState({
    subject: '',
    test_name: '',
    marks_obtained: '',
    total_marks: '',
    test_date: '',
    remarks: '',
  });
  const [savingPerf, setSavingPerf] = useState(false);
  const [deletePerf, setDeletePerf] = useState<PerformanceRecord | null>(null);
  const [deletingPerf, setDeletingPerf] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!studentId) return;
    setLoading(true);
    const [studentRes, subjectsRes, feesRes, perfRes] = await Promise.all([
      supabase.from('students').select('*').eq('id', studentId).single(),
      supabase.from('student_subjects').select('subject').eq('student_id', studentId),
      supabase
        .from('fee_records')
        .select('*')
        .eq('student_id', studentId)
        .order('year', { ascending: false })
        .order('month', { ascending: false }),
      supabase
        .from('performance_records')
        .select('*')
        .eq('student_id', studentId)
        .order('test_date', { ascending: false }),
    ]);
    if (studentRes.data) {
      setStudent(studentRes.data);
      setEditForm(studentRes.data);
    } else {
      navigate(-1);
    }
    setSubjects((subjectsRes.data || []).map((s: { subject: string }) => s.subject));
    setFees(feesRes.data || []);
    setPerformance(perfRes.data || []);
    setLoading(false);
  }, [studentId, navigate]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSaveInfo = async () => {
    if (!student || !user) return;
    setSavingEdit(true);
    const { error } = await supabase
      .from('students')
      .update({
        name: editForm.name,
        class: editForm.class,
        joining_date: editForm.joining_date,
        phone: editForm.phone,
        parent_name: editForm.parent_name,
        parent_phone: editForm.parent_phone,
        remarks: editForm.remarks,
      })
      .eq('id', student.id);
    if (!error) {
      setStudent((prev) => (prev ? { ...prev, ...editForm } : null));
      setEditing(false);
      toast.success('Student updated successfully');
    } else {
      toast.error('Failed to update student');
    }
    setSavingEdit(false);
  };

  const openFeeModal = (fee?: FeeRecord) => {
    if (fee) {
      setEditingFee(fee);
      setFeeForm({
        month: fee.month,
        year: fee.year,
        amount: String(fee.amount || ''),
        status: fee.status,
        paid_on: fee.paid_on || '',
        notes: fee.notes || '',
      });
    } else {
      setEditingFee(null);
      setFeeForm({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        amount: '',
        status: 'Pending',
        paid_on: '',
        notes: '',
      });
    }
    setShowFeeModal(true);
  };

  const handleSaveFee = async () => {
    if (!student || !user) return;
    setSavingFee(true);
    const payload = {
      student_id: student.id,
      admin_id: user.id,
      month: feeForm.month,
      year: feeForm.year,
      amount: parseFloat(feeForm.amount) || 0,
      status: feeForm.status,
      paid_on: feeForm.paid_on || null,
      notes: feeForm.notes || null,
    };
    let error;
    if (editingFee) {
      const res = await supabase.from('fee_records').update(payload).eq('id', editingFee.id);
      error = res.error;
    } else {
      const res = await supabase
        .from('fee_records')
        .upsert(payload, { onConflict: 'student_id,month,year' });
      error = res.error;
    }
    setSavingFee(false);
    if (error) {
      toast.error('Failed to save fee record');
    } else {
      toast.success('Fee record saved');
      setShowFeeModal(false);
      fetchAll();
    }
  };

  const handleSavePerformance = async () => {
    if (!student || !user) return;
    setSavingPerf(true);
    const { error } = await supabase.from('performance_records').insert({
      student_id: student.id,
      admin_id: user.id,
      subject: perfForm.subject,
      test_name: perfForm.test_name || null,
      marks_obtained: parseFloat(perfForm.marks_obtained) || null,
      total_marks: parseFloat(perfForm.total_marks) || null,
      test_date: perfForm.test_date || null,
      remarks: perfForm.remarks || null,
    });
    setSavingPerf(false);
    if (error) {
      toast.error('Failed to save');
    } else {
      toast.success('Performance record added');
      setShowPerformanceModal(false);
      fetchAll();
    }
  };

  const handleDeletePerf = async () => {
    if (!deletePerf) return;
    setDeletingPerf(true);
    const { error } = await supabase
      .from('performance_records')
      .delete()
      .eq('id', deletePerf.id);
    setDeletingPerf(false);
    if (error) {
      toast.error('Failed to delete');
    } else {
      toast.success('Record deleted');
      setDeletePerf(null);
      fetchAll();
    }
  };

  const availableSubjects = student
    ? DEFAULT_SUBJECTS[student.class as ClassType] || subjects
    : [];

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(`/class/${student?.class || '12th'}`);
    }
  };

  if (loading) {
    return (
      <EducationalPageBackground>
        <div className="pt-4 pb-3 px-4 animate-pulse">
          <div className="w-10 h-10 bg-white/80 rounded-full mb-3" />
          <div className="h-7 bg-white/80 rounded w-48 mb-2" />
          <div className="h-4 bg-white/60 rounded w-24" />
        </div>
        <div className="px-4 pb-24 space-y-4 animate-pulse">
          <div className="bg-white/80 rounded-[24px] p-4 h-20" />
          <div className="bg-white/80 rounded-[26px] p-6 h-64" />
        </div>
      </EducationalPageBackground>
    );
  }

  if (!student) return null;

  const feeStatusIcon = (status: FeeStatus) => {
    if (status === 'Paid') return <CheckCircle size={16} className="text-green-600" />;
    if (status === 'Pending') return <Clock size={16} className="text-amber-500" />;
    return <AlertCircle size={16} className="text-blue-500" />;
  };

  return (
    <EducationalPageBackground>
      {/* ── HEADER SECTION ── */}
      <header className="pt-4 pb-3 px-4 z-10">
        {/* Top Control Row: Circular Back Button & Edit/Add Action Button */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-slate-100/90 flex items-center justify-center text-[#2563eb] hover:bg-slate-50 active:scale-95 transition-all focus:outline-none cursor-pointer"
          >
            <ArrowLeft size={20} strokeWidth={2.2} />
          </button>

          {/* Action button on right (Edit in Info tab, Add in other tabs) */}
          {activeTab === 'info' ? (
            <button
              type="button"
              onClick={() => (editing ? handleSaveInfo() : setEditing(true))}
              className={`text-sm font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer ${
                editing
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-white/80 backdrop-blur-xs border border-blue-200/80 text-[#2563eb] hover:bg-white'
              }`}
            >
              {editing ? (
                <>
                  <Save size={14} /> {savingEdit ? 'Saving...' : 'Save'}
                </>
              ) : (
                <>
                  <Edit2 size={14} /> Edit
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                activeTab === 'fees' ? openFeeModal() : setShowPerformanceModal(true)
              }
              className="bg-[#0055ff] hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>{activeTab === 'fees' ? 'Add Fee' : 'Add Record'}</span>
            </button>
          )}
        </div>

        {/* Second Row: Prominent Student Name & Class */}
        <div className="mt-3.5">
          <h1 className="text-[26px] font-extrabold text-[#0e1d40] tracking-tight leading-tight">
            {student.name}
          </h1>
          <p className="text-[13.5px] font-medium text-[#536582] mt-0.5">
            {student.class} Class
          </p>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="px-4 pb-28 space-y-4 z-10 flex-1">
        {/* Student Profile Card (Matching Reference Image 2) */}
        <div className="bg-gradient-to-r from-white/95 via-white/90 to-blue-50/70 backdrop-blur-sm rounded-[24px] p-4 shadow-[0_4px_16px_rgba(37,99,235,0.04)] border border-blue-100/60 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#8b5cf6] text-white flex items-center justify-center flex-shrink-0 font-bold text-2xl shadow-xs">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-[18px] font-bold text-[#0e1d40] truncate leading-tight">
              {student.name}
            </h2>
            <p className="text-[13.5px] font-medium text-[#536582] mt-0.5">
              {student.class} Class
            </p>
          </div>
        </div>

        {/* Information Tabs (Info | Fees | Performance) */}
        <div className="flex bg-[#e8f0fe]/70 backdrop-blur-xs p-1 rounded-2xl gap-1">
          {(['info', 'fees', 'performance'] as Tab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                if (editing) setEditing(false);
              }}
              className={`flex-1 py-2 text-[14px] font-semibold rounded-xl capitalize transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-[#2563eb] shadow-sm font-bold'
                  : 'text-[#64748b] hover:text-[#0e1d40]'
              }`}
            >
              {tab === 'info' ? 'Info' : tab === 'fees' ? 'Fees' : 'Performance'}
            </button>
          ))}
        </div>

        {/* ── TAB 1: INFO ── */}
        {activeTab === 'info' && (
          <div className="bg-white/90 backdrop-blur-sm rounded-[26px] p-5 shadow-[0_4px_18px_rgba(37,99,235,0.05)] border border-blue-100/60 space-y-4">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider">
              BASIC INFORMATION
            </h3>

            {editing ? (
              <div className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Student Name
                  </label>
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Class
                  </label>
                  <select
                    value={editForm.class || ''}
                    onChange={(e) => setEditForm((p) => ({ ...p, class: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  >
                    {['12th', '11th', '10th', '9th', '6th-8th', '1st-5th'].map((c) => (
                      <option key={c} value={c}>
                        {c} Class
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    value={editForm.joining_date || ''}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, joining_date: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                    placeholder="Student phone"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Parent Name
                  </label>
                  <input
                    type="text"
                    value={editForm.parent_name || ''}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, parent_name: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                    placeholder="Parent / guardian name"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Parent Phone
                  </label>
                  <input
                    type="tel"
                    value={editForm.parent_phone || ''}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, parent_phone: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                    placeholder="Parent phone"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#64748b] mb-1 block">
                    Remarks
                  </label>
                  <textarea
                    value={editForm.remarks || ''}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, remarks: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none"
                    rows={2}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveInfo}
                    disabled={savingEdit}
                    className="flex-1 py-2.5 rounded-xl bg-[#0055ff] hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
                  >
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {[
                  ['Student Name', student.name],
                  ['Class', `${student.class} Class`],
                  ['Subjects', subjects.length > 0 ? subjects.join(', ') : '—'],
                  [
                    'Joining Date',
                    student.joining_date
                      ? new Date(student.joining_date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : '—',
                  ],
                  ['Phone', student.phone || '—'],
                  ['Parent Name', student.parent_name || '—'],
                  ['Parent Phone', student.parent_phone || '—'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4">
                    <span className="text-[13.5px] font-medium text-[#64748b] flex-shrink-0">
                      {label}
                    </span>
                    <span className="text-[14px] font-semibold text-[#0e1d40] text-right truncate">
                      {value}
                    </span>
                  </div>
                ))}

                {student.remarks && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-xs font-semibold text-[#64748b] block mb-1">
                      Remarks
                    </span>
                    <p className="text-sm text-slate-700 bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                      {student.remarks}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 2: FEES ── */}
        {activeTab === 'fees' && (
          <div className="space-y-3">
            {fees.length === 0 ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-[26px] p-8 text-center border border-blue-100/60 shadow-xs">
                <p className="text-slate-500 text-sm font-medium">No fee records yet.</p>
                <button
                  type="button"
                  onClick={() => openFeeModal()}
                  className="bg-[#0055ff] hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(0,85,255,0.25)] flex items-center gap-1.5 mx-auto mt-4 transition-all cursor-pointer"
                >
                  <Plus size={16} strokeWidth={2.5} /> Add Fee Record
                </button>
              </div>
            ) : (
              fees.map((fee) => (
                <div
                  key={fee.id}
                  className="bg-white/90 backdrop-blur-sm rounded-[22px] p-4 border border-blue-100/60 shadow-xs flex items-center gap-3 transition-all"
                >
                  {feeStatusIcon(fee.status)}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#0e1d40] text-[15px]">
                      {MONTH_NAMES[fee.month - 1]} {fee.year}
                    </p>
                    {fee.amount > 0 && (
                      <p className="text-xs text-[#64748b] font-medium mt-0.5">
                        ₹{fee.amount.toLocaleString('en-IN')}
                      </p>
                    )}
                  </div>
                  <span className={FEE_STATUS_COLORS[fee.status]}>{fee.status}</span>
                  <button
                    type="button"
                    onClick={() => openFeeModal(fee)}
                    aria-label="Edit fee"
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#2563eb] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Edit2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── TAB 3: PERFORMANCE ── */}
        {activeTab === 'performance' && (
          <div className="space-y-3">
            {performance.length === 0 ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-[26px] p-8 text-center border border-blue-100/60 shadow-xs">
                <p className="text-slate-500 text-sm font-medium">
                  No performance records yet.
                </p>
                <button
                  type="button"
                  onClick={() => setShowPerformanceModal(true)}
                  className="bg-[#0055ff] hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(0,85,255,0.25)] flex items-center gap-1.5 mx-auto mt-4 transition-all cursor-pointer"
                >
                  <Plus size={16} strokeWidth={2.5} /> Add Record
                </button>
              </div>
            ) : (
              performance.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white/90 backdrop-blur-sm rounded-[22px] p-4 border border-blue-100/60 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#0e1d40] text-[15px]">
                        {rec.test_name || 'Test'} — {rec.subject}
                      </p>
                      {rec.test_date && (
                        <p className="text-xs text-[#64748b] mt-0.5 font-medium">
                          {new Date(rec.test_date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      )}
                      {rec.marks_obtained !== null && rec.total_marks !== null && (
                        <p className="text-sm text-[#2563eb] font-bold mt-1.5">
                          {rec.marks_obtained}/{rec.total_marks} (
                          {Math.round((rec.marks_obtained / rec.total_marks) * 100)}%)
                        </p>
                      )}
                      {rec.remarks && (
                        <p className="text-xs text-slate-600 mt-1.5 bg-slate-50 p-2 rounded-lg">
                          {rec.remarks}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDeletePerf(rec)}
                      aria-label="Delete performance record"
                      className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-500 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* ── FEE MODAL ── */}
      <Modal
        isOpen={showFeeModal}
        onClose={() => setShowFeeModal(false)}
        title={editingFee ? 'Edit Fee Record' : 'Add Fee Record'}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-text">Month</label>
              <select
                value={feeForm.month}
                onChange={(e) =>
                  setFeeForm((p) => ({ ...p, month: parseInt(e.target.value) }))
                }
                className="input-field"
              >
                {MONTH_NAMES.map((m, i) => (
                  <option key={i} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text">Year</label>
              <select
                value={feeForm.year}
                onChange={(e) =>
                  setFeeForm((p) => ({ ...p, year: parseInt(e.target.value) }))
                }
                className="input-field"
              >
                {[2024, 2025, 2026, 2027].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label-text">Amount (₹)</label>
            <input
              type="number"
              value={feeForm.amount}
              onChange={(e) => setFeeForm((p) => ({ ...p, amount: e.target.value }))}
              className="input-field"
              placeholder="0"
            />
          </div>
          <div>
            <label className="label-text">Status</label>
            <select
              value={feeForm.status}
              onChange={(e) =>
                setFeeForm((p) => ({ ...p, status: e.target.value as FeeStatus }))
              }
              className="input-field"
            >
              {(['Paid', 'Pending', 'Partial', 'Waived'] as FeeStatus[]).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          {feeForm.status === 'Paid' && (
            <div>
              <label className="label-text">Paid On</label>
              <input
                type="date"
                value={feeForm.paid_on}
                onChange={(e) => setFeeForm((p) => ({ ...p, paid_on: e.target.value }))}
                className="input-field"
              />
            </div>
          )}
          <div>
            <label className="label-text">Notes</label>
            <input
              type="text"
              value={feeForm.notes}
              onChange={(e) => setFeeForm((p) => ({ ...p, notes: e.target.value }))}
              className="input-field"
              placeholder="Optional notes"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowFeeModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveFee}
              disabled={savingFee}
              className="flex-1 btn-primary"
            >
              {savingFee ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── PERFORMANCE MODAL ── */}
      <Modal
        isOpen={showPerformanceModal}
        onClose={() => setShowPerformanceModal(false)}
        title="Add Performance Record"
      >
        <div className="space-y-4">
          <div>
            <label className="label-text">Subject</label>
            <select
              value={perfForm.subject}
              onChange={(e) => setPerfForm((p) => ({ ...p, subject: e.target.value }))}
              className="input-field"
            >
              <option value="">Select subject</option>
              {(availableSubjects.length > 0 ? availableSubjects : subjects).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-text">Test Name</label>
            <input
              type="text"
              value={perfForm.test_name}
              onChange={(e) => setPerfForm((p) => ({ ...p, test_name: e.target.value }))}
              className="input-field"
              placeholder="e.g. Unit Test 1"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-text">Marks Obtained</label>
              <input
                type="number"
                value={perfForm.marks_obtained}
                onChange={(e) =>
                  setPerfForm((p) => ({ ...p, marks_obtained: e.target.value }))
                }
                className="input-field"
                placeholder="0"
              />
            </div>
            <div>
              <label className="label-text">Total Marks</label>
              <input
                type="number"
                value={perfForm.total_marks}
                onChange={(e) =>
                  setPerfForm((p) => ({ ...p, total_marks: e.target.value }))
                }
                className="input-field"
                placeholder="100"
              />
            </div>
          </div>
          <div>
            <label className="label-text">Test Date</label>
            <input
              type="date"
              value={perfForm.test_date}
              onChange={(e) => setPerfForm((p) => ({ ...p, test_date: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Remarks</label>
            <input
              type="text"
              value={perfForm.remarks}
              onChange={(e) => setPerfForm((p) => ({ ...p, remarks: e.target.value }))}
              className="input-field"
              placeholder="Optional remarks"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowPerformanceModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSavePerformance}
              disabled={savingPerf || !perfForm.subject}
              className="flex-1 btn-primary"
            >
              {savingPerf ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DELETE PERFORMANCE DIALOG ── */}
      <ConfirmDialog
        isOpen={!!deletePerf}
        onClose={() => setDeletePerf(null)}
        onConfirm={handleDeletePerf}
        title="Delete Record?"
        message="Are you sure you want to delete this performance record?"
        loading={deletingPerf}
      />

      {/* ── BOTTOM NAVIGATION (Notes active as in reference image) ── */}
      <BottomNav activeTab="notes" />
    </EducationalPageBackground>
  );
}

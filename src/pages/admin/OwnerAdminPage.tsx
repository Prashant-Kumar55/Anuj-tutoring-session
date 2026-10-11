import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  GraduationCap,
  Award,
  BookOpen,
  DollarSign,
  ChevronLeft,
  Search,
  KeyRound,
  UserX,
  UserCheck,
  RefreshCw,
  Eye,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { db as supabase } from '../../lib/db';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Modal from '../../components/ui/Modal';
import { Profile, Student, Teacher, Note, FeeRecord } from '../../types';

export default function OwnerAdminPage() {
  const { isOwnerAdmin, profile: currentProfile } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'users' | 'records'>('users');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Stats
  const [userList, setUserList] = useState<Profile[]>([]);
  const [totalStudents, setTotalStudents] = useState<number>(0);
  const [totalTeachers, setTotalTeachers] = useState<number>(0);
  const [totalNotes, setTotalNotes] = useState<number>(0);
  const [totalFees, setTotalFees] = useState<number>(0);

  // User search & filters
  const [searchQuery, setSearchQuery] = useState('');

  // Password reset action
  const [resetTargetUser, setResetTargetUser] = useState<Profile | null>(null);
  const [sendingReset, setSendingReset] = useState(false);

  // Status toggle action (suspend/activate)
  const [statusTargetUser, setStatusTargetUser] = useState<Profile | null>(null);
  const [togglingStatus, setTogglingStatus] = useState(false);

  // Workspace Inspection Modal
  const [inspectUser, setInspectUser] = useState<Profile | null>(null);
  const [inspectStudents, setInspectStudents] = useState<Student[]>([]);
  const [inspectTeachers, setInspectTeachers] = useState<Teacher[]>([]);
  const [inspectNotes, setInspectNotes] = useState<Note[]>([]);
  const [inspectFees, setInspectFees] = useState<FeeRecord[]>([]);
  const [inspectLoading, setInspectLoading] = useState(false);

  const fetchAdminData = useCallback(async () => {
    if (!isOwnerAdmin) return;
    setLoading(true);

    try {
      // 1. Fetch all profiles
      const { data: profiles, error: pErr } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (pErr) throw pErr;
      setUserList(profiles || []);

      // 2. Fetch stats across workspaces (RLS allows owner_admin via policy)
      const [studRes, teachRes, notesRes, feeRes] = await Promise.all([
        supabase.from('students').select('*', { count: 'exact', head: true }),
        supabase.from('teachers').select('*', { count: 'exact', head: true }),
        supabase.from('notes').select('*', { count: 'exact', head: true }),
        supabase.from('fee_records').select('*', { count: 'exact', head: true }),
      ]);

      setTotalStudents(studRes.count || 0);
      setTotalTeachers(teachRes.count || 0);
      setTotalNotes(notesRes.count || 0);
      setTotalFees(feeRes.count || 0);
    } catch (err: unknown) {
      console.error('Failed to load admin data:', err);
      toast.error('Unable to fetch admin records. Ensure RLS owner policies are configured.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [isOwnerAdmin]);

  useEffect(() => {
    if (!isOwnerAdmin && !loading) {
      navigate('/', { replace: true });
      return;
    }
    fetchAdminData();
  }, [isOwnerAdmin, fetchAdminData, loading, navigate]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAdminData();
  };

  // Trigger secure Supabase password reset flow for target user
  const handleConfirmResetPassword = async () => {
    if (!resetTargetUser) return;
    setSendingReset(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetTargetUser.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      toast.success(`Password reset link sent to ${resetTargetUser.email}`);
      setResetTargetUser(null);
    } catch (err: unknown) {
      toast.error((err as Error).message || 'Failed to dispatch password reset');
    } finally {
      setSendingReset(false);
    }
  };

  // Toggle account active / suspended status
  const handleConfirmToggleStatus = async () => {
    if (!statusTargetUser) return;
    if (statusTargetUser.id === currentProfile?.id) {
      toast.error('You cannot deactivate your own owner administrator account.');
      setStatusTargetUser(null);
      return;
    }

    setTogglingStatus(true);
    const newStatus = statusTargetUser.is_active === false ? true : false;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_active: newStatus, updated_at: new Date().toISOString() })
        .eq('id', statusTargetUser.id);

      if (error) throw error;

      toast.success(
        newStatus
          ? `Account for ${statusTargetUser.email} has been activated.`
          : `Account for ${statusTargetUser.email} has been suspended.`
      );

      setUserList((prev) =>
        prev.map((u) => (u.id === statusTargetUser.id ? { ...u, is_active: newStatus } : u))
      );
      setStatusTargetUser(null);
    } catch (err: unknown) {
      toast.error((err as Error).message || 'Failed to change account status');
    } finally {
      setTogglingStatus(false);
    }
  };

  // Inspect data workspace for specific user
  const handleOpenInspect = async (u: Profile) => {
    setInspectUser(u);
    setInspectLoading(true);

    try {
      const [sRes, tRes, nRes, fRes] = await Promise.all([
        supabase.from('students').select('*').eq('admin_id', u.id),
        supabase.from('teachers').select('*').eq('admin_id', u.id),
        supabase.from('notes').select('*').eq('admin_id', u.id),
        supabase.from('fee_records').select('*').eq('admin_id', u.id),
      ]);

      setInspectStudents(sRes.data || []);
      setInspectTeachers(tRes.data || []);
      setInspectNotes(nRes.data || []);
      setInspectFees(fRes.data || []);
    } catch (err) {
      console.error('Inspect error:', err);
      toast.error('Failed to load user workspace data');
    } finally {
      setInspectLoading(false);
    }
  };

  const filteredUsers = userList.filter((u) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      (u.email || '').toLowerCase().includes(q) ||
      (u.full_name || '').toLowerCase().includes(q) ||
      (u.coaching_centre_name || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="relative min-h-screen max-w-2xl mx-auto flex flex-col bg-gradient-to-b from-[#eaf2ff] via-[#f4f0ff] to-[#edf7ff] overflow-x-hidden selection:bg-purple-100 pb-16">
      {/* ── HEADER ── */}
      <header className="pt-4 pb-3 px-4 z-10">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            aria-label="Back to Profile"
            className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(37,99,235,0.08)] border border-blue-100/80 flex items-center justify-center cursor-pointer hover:bg-slate-50 active:scale-95 transition-all focus:outline-none"
          >
            <ChevronLeft size={22} className="text-[#0e1d40] -ml-0.5" strokeWidth={2.6} />
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#dbeafe] text-[#1e40af] border border-[#bfdbfe]">
              <ShieldCheck size={14} className="text-[#2563eb]" />
              Owner Admin Console
            </span>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              title="Refresh Records"
              className="w-9 h-9 rounded-full bg-white shadow-xs border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 active:scale-95 transition-all cursor-pointer"
            >
              <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        <div className="mt-3">
          <h1 className="text-[26px] font-extrabold text-[#0e1d40] tracking-tight leading-tight">
            System Administration
          </h1>
          <p className="text-[13px] font-medium text-[#536582] mt-0.5">
            Cloud data oversight, multi-user isolation & security management
          </p>
        </div>
      </header>

      <main className="px-4 flex-1 space-y-4">
        {/* ── METRIC STAT CARDS ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-white/90 border border-blue-100 rounded-2xl p-3 shadow-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <Users size={16} />
              </div>
              <span className="text-xs font-semibold text-slate-500">Users</span>
            </div>
            <p className="text-xl font-extrabold text-slate-800">{userList.length}</p>
          </div>

          <div className="bg-white/90 border border-purple-100 rounded-2xl p-3 shadow-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                <GraduationCap size={16} />
              </div>
              <span className="text-xs font-semibold text-slate-500">Students</span>
            </div>
            <p className="text-xl font-extrabold text-slate-800">{totalStudents}</p>
          </div>

          <div className="bg-white/90 border border-emerald-100 rounded-2xl p-3 shadow-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <Award size={16} />
              </div>
              <span className="text-xs font-semibold text-slate-500">Teachers</span>
            </div>
            <p className="text-xl font-extrabold text-slate-800">{totalTeachers}</p>
          </div>

          <div className="bg-white/90 border border-amber-100 rounded-2xl p-3 shadow-xs">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                <BookOpen size={16} />
              </div>
              <span className="text-xs font-semibold text-slate-500">Notes</span>
            </div>
            <p className="text-xl font-extrabold text-slate-800">{totalNotes}</p>
          </div>
        </div>

        {/* ── SECURITY NOTICE ── */}
        <div className="bg-[#f8fafc]/90 border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 flex items-start gap-2.5 shadow-xs">
          <ShieldCheck size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Security Enforced:</strong> Passwords are cryptographic hashes managed securely by Supabase Auth and never stored in plaintext or exposed to anyone. Multi-user isolation is enforced by PostgreSQL Row Level Security.
          </p>
        </div>

        {/* ── TABS ── */}
        <div className="flex rounded-2xl bg-white p-1 border border-slate-200 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-[#6366f1] to-[#3b82f6] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Registered Users ({userList.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('records')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'records'
                ? 'bg-gradient-to-r from-[#6366f1] to-[#3b82f6] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Workspaces Inspection
          </button>
        </div>

        {/* ── TAB 1: USER ACCOUNTS MANAGEMENT ── */}
        {activeTab === 'users' && (
          <div className="space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search size={18} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users by email, name or coaching centre..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>

            {loading ? (
              <div className="bg-white rounded-2xl p-8 text-center text-slate-500 font-medium text-sm">
                Loading accounts...
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center text-slate-500 font-medium text-sm">
                No user accounts found matching your query.
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredUsers.map((u) => {
                  const isOwner = u.role === 'owner_admin';
                  const isActive = u.is_active !== false;

                  return (
                    <div
                      key={u.id}
                      className="bg-white/95 border border-slate-200/90 rounded-2xl p-3.5 shadow-xs transition-all hover:border-slate-300"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-bold text-slate-800 text-sm truncate">
                              {u.email}
                            </span>
                            {isOwner && (
                              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                                Owner Admin
                              </span>
                            )}
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isActive
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-rose-100 text-rose-700'
                              }`}
                            >
                              {isActive ? 'Active' : 'Suspended'}
                            </span>
                          </div>

                          <p className="text-xs text-slate-500 mt-1">
                            {u.full_name ? u.full_name + ' • ' : ''}
                            {u.coaching_centre_name || 'Anuj Tutoring Session'}
                          </p>

                          <p className="text-[11px] text-slate-400 mt-0.5">
                            User ID: <code className="text-slate-600 font-mono text-[10px]">{u.id}</code>
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenInspect(u)}
                            title="Inspect workspace data"
                            className="p-1.5 text-slate-500 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setResetTargetUser(u)}
                            title="Send Password Reset Email"
                            className="p-1.5 text-slate-500 hover:text-amber-600 bg-slate-50 hover:bg-amber-50 rounded-xl transition-colors cursor-pointer"
                          >
                            <KeyRound size={17} />
                          </button>

                          {!isOwner && (
                            <button
                              type="button"
                              onClick={() => setStatusTargetUser(u)}
                              title={isActive ? 'Suspend Account' : 'Reactivate Account'}
                              className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                                isActive
                                  ? 'text-slate-500 hover:text-rose-600 bg-slate-50 hover:bg-rose-50'
                                  : 'text-slate-500 hover:text-emerald-600 bg-slate-50 hover:bg-emerald-50'
                              }`}
                            >
                              {isActive ? <UserX size={17} /> : <UserCheck size={17} />}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 2: SYSTEM WORKSPACES & DATA INSPECTION ── */}
        {activeTab === 'records' && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4 border border-slate-200">
              <h2 className="text-sm font-bold text-slate-800 mb-2">Workspaces Directory</h2>
              <p className="text-xs text-slate-500 mb-4">
                Select a registered coaching centre account below to inspect its data structure, students, teachers, and notes in isolated read-only view.
              </p>

              <div className="space-y-2">
                {userList.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleOpenInspect(u)}
                    className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-indigo-200 bg-slate-50/50 hover:bg-indigo-50/40 flex items-center justify-between transition-all cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-800">{u.coaching_centre_name || 'Coaching Centre'}</p>
                      <p className="text-[11px] text-slate-500">{u.email}</p>
                    </div>
                    <span className="text-xs font-bold text-indigo-600 flex items-center gap-1">
                      Inspect <Eye size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── MODAL: WORKSPACE INSPECTION ── */}
      <Modal
        isOpen={!!inspectUser}
        onClose={() => setInspectUser(null)}
        title={`Workspace: ${inspectUser?.coaching_centre_name || inspectUser?.email || ''}`}
      >
        <div className="space-y-4">
          <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1">
            <p><strong>Owner Email:</strong> {inspectUser?.email}</p>
            <p><strong>User ID:</strong> <span className="font-mono text-[11px]">{inspectUser?.id}</span></p>
            <p><strong>Role:</strong> {inspectUser?.role || 'user'}</p>
            <p><strong>Status:</strong> {inspectUser?.is_active !== false ? 'Active' : 'Suspended'}</p>
          </div>

          {inspectLoading ? (
            <div className="py-6 text-center text-xs text-slate-500 font-medium">
              Loading workspace records...
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold">
                <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl border border-blue-100">
                  <p className="text-base">{inspectStudents.length}</p>
                  <span>Students</span>
                </div>
                <div className="bg-purple-50 text-purple-700 p-2.5 rounded-xl border border-purple-100">
                  <p className="text-base">{inspectTeachers.length}</p>
                  <span>Teachers</span>
                </div>
                <div className="bg-amber-50 text-amber-700 p-2.5 rounded-xl border border-amber-100">
                  <p className="text-base">{inspectNotes.length}</p>
                  <span>Notes</span>
                </div>
                <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-xl border border-emerald-100">
                  <p className="text-base">{inspectFees.length}</p>
                  <span>Fee Records</span>
                </div>
              </div>

              {inspectStudents.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-1.5">Students in this Workspace</h4>
                  <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
                    {inspectStudents.map((s) => (
                      <div key={s.id} className="text-xs bg-slate-50 p-2 rounded-lg flex justify-between">
                        <span className="font-semibold text-slate-800">{s.name}</span>
                        <span className="text-slate-500">{s.class} Class</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {inspectTeachers.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-1.5">Teachers in this Workspace</h4>
                  <div className="max-h-36 overflow-y-auto space-y-1 pr-1">
                    {inspectTeachers.map((t) => (
                      <div key={t.id} className="text-xs bg-slate-50 p-2 rounded-lg flex justify-between">
                        <span className="font-semibold text-slate-800">{t.name}</span>
                        <span className="text-slate-500">{t.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setInspectUser(null)}
              className="py-2 px-4 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* ── DIALOG: PASSWORD RESET CONFIRMATION ── */}
      <ConfirmDialog
        isOpen={!!resetTargetUser}
        onClose={() => setResetTargetUser(null)}
        onConfirm={handleConfirmResetPassword}
        title="Send Password Reset?"
        message={`Send a secure password reset link to ${resetTargetUser?.email}? They will receive an email to configure a new password.`}
        confirmText="Send Reset Link"
        loading={sendingReset}
      />

      {/* ── DIALOG: ACCOUNT STATUS TOGGLE CONFIRMATION ── */}
      <ConfirmDialog
        isOpen={!!statusTargetUser}
        onClose={() => setStatusTargetUser(null)}
        onConfirm={handleConfirmToggleStatus}
        title={statusTargetUser?.is_active === false ? 'Reactivate Account?' : 'Suspend Account?'}
        message={
          statusTargetUser?.is_active === false
            ? `Reactivate account for ${statusTargetUser?.email}? The user will regain access to their workspace.`
            : `Are you sure you want to suspend account for ${statusTargetUser?.email}? The user will be signed out and unable to log in.`
        }
        confirmText={statusTargetUser?.is_active === false ? 'Activate' : 'Suspend'}
        loading={togglingStatus}
      />
    </div>
  );
}

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Phone, Calendar, Save, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { db as supabase } from '../../lib/db';
import { useAuth } from '../../contexts/AuthContext';
import PageHeader from '../../components/layout/PageHeader';
import BottomNav from '../../components/layout/BottomNav';
import { CLASS_DISPLAY, ClassType, DEFAULT_SUBJECTS } from '../../types';

export default function AddStudentPage() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const classLabel = CLASS_DISPLAY[classId as ClassType] || `${classId} Class`;
  const availableSubjects = DEFAULT_SUBJECTS[classId || ''] || [];

  const [form, setForm] = useState({
    name: '',
    class: classId || '',
    joining_date: new Date().toISOString().split('T')[0],
    phone: '',
    parent_name: '',
    parent_phone: '',
    remarks: '',
  });
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleSubject = (subject: string) => {
    setSelectedSubjects(prev =>
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Student name is required'); return; }
    if (!user) return;
    setLoading(true);
    try {
      const { data: student, error } = await supabase
        .from('students')
        .insert({
          admin_id: user.id,
          name: form.name.trim(),
          class: form.class,
          joining_date: form.joining_date,
          phone: form.phone || null,
          parent_name: form.parent_name || null,
          parent_phone: form.parent_phone || null,
          remarks: form.remarks || null,
        })
        .select()
        .single();
      if (error) throw error;
      if (selectedSubjects.length > 0 && student) {
        await supabase.from('student_subjects').insert(
          selectedSubjects.map(subject => ({ student_id: student.id, subject }))
        );
      }
      toast.success(`${form.name} added successfully!`);
      navigate(`/class/${classId}`);
    } catch (err: unknown) {
      toast.error((err as Error).message || 'Failed to add student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <PageHeader title="Add Student" subtitle={classLabel} />
      <div className="page-content">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div className="card p-4 space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Basic Information</h3>
            <div>
              <label className="label-text">Student Name *</label>
              <div className="relative">
                <User size={17} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Full name" className="input-field pl-10" required
                />
              </div>
            </div>
            <div>
              <label className="label-text">Class</label>
              <select
                name="class" value={form.class} onChange={handleChange}
                className="input-field"
              >
                {['12th','11th','10th','9th','6th-8th','1st-5th'].map(c => (
                  <option key={c} value={c}>{c} Class</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text">Joining Date *</label>
              <div className="relative">
                <Calendar size={17} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="date" name="joining_date" value={form.joining_date} onChange={handleChange}
                  className="input-field pl-10" required
                />
              </div>
            </div>
          </div>

          {/* Subjects */}
          {availableSubjects.length > 0 && (
            <div className="card p-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide mb-3">Subjects</h3>
              <div className="flex flex-wrap gap-2">
                {availableSubjects.map(subject => (
                  <button
                    key={subject} type="button"
                    onClick={() => toggleSubject(subject)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      selectedSubjects.includes(subject)
                        ? 'bg-primary-800 text-white border-primary-800'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Contact */}
          <div className="card p-4 space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wide">Contact (Optional)</h3>
            <div>
              <label className="label-text">Student Phone</label>
              <div className="relative">
                <Phone size={17} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="tel" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="Student phone number" className="input-field pl-10"
                />
              </div>
            </div>
            <div>
              <label className="label-text">Parent/Guardian Name</label>
              <div className="relative">
                <User size={17} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="text" name="parent_name" value={form.parent_name} onChange={handleChange}
                  placeholder="Parent name" className="input-field pl-10"
                />
              </div>
            </div>
            <div>
              <label className="label-text">Parent Phone</label>
              <div className="relative">
                <Phone size={17} className="absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="tel" name="parent_phone" value={form.parent_phone} onChange={handleChange}
                  placeholder="Parent phone number" className="input-field pl-10"
                />
              </div>
            </div>
          </div>

          {/* Remarks */}
          <div className="card p-4">
            <label className="label-text">Remarks (Optional)</label>
            <textarea
              name="remarks" value={form.remarks} onChange={handleChange}
              placeholder="Any notes about this student..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-4">
            <Save size={18} />
            {loading ? 'Adding Student...' : 'Add Student'}
          </button>
        </form>
      </div>
      <BottomNav />
    </div>
  );
}

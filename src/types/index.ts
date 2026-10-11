// =============================================
// ALL TYPESCRIPT TYPES FOR ATS APP
// =============================================

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  coaching_centre_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role?: 'owner_admin' | 'user';
  is_active?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Student {
  id: string;
  admin_id: string;
  name: string;
  class: string;
  joining_date: string;
  phone: string | null;
  parent_name: string | null;
  parent_phone: string | null;
  address: string | null;
  remarks: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  subjects?: string[];
}

export interface StudentSubject {
  id: string;
  student_id: string;
  subject: string;
  created_at: string;
}

export interface FeeRecord {
  id: string;
  student_id: string;
  admin_id: string;
  month: number;
  year: number;
  amount: number;
  status: 'Paid' | 'Pending' | 'Partial' | 'Waived';
  paid_on: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PerformanceRecord {
  id: string;
  student_id: string;
  admin_id: string;
  subject: string;
  test_name: string | null;
  marks_obtained: number | null;
  total_marks: number | null;
  test_date: string | null;
  remarks: string | null;
  created_at: string;
  updated_at: string;
}

export interface Teacher {
  id: string;
  admin_id: string;
  name: string;
  role: string;
  qualification: string | null;
  institution: string | null;
  phone: string | null;
  email: string | null;
  subjects: string[] | null;
  photo_url: string | null;
  additional_info?: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ClassSubject {
  id: string;
  admin_id: string;
  class: string;
  subject: string;
  display_order: number;
  created_at: string;
}

export interface Chapter {
  id: string;
  admin_id: string;
  class: string;
  subject: string;
  chapter_name: string;
  chapter_number: number | null;
  description: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Note {
  id: string;
  admin_id: string;
  title: string;
  class: string;
  subject: string;
  chapter_id: string | null;
  chapter_name: string | null;
  file_name: string | null;
  file_url: string | null;
  file_type: string | null;
  file_size: number | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// App-specific types
export type ClassType =
  | '12th'
  | '11th'
  | '10th'
  | '9th'
  | '6th-8th'
  | '1st-5th';

export type FeeStatus = 'Paid' | 'Pending' | 'Partial' | 'Waived';

export const CLASSES: ClassType[] = [
  '12th',
  '11th',
  '10th',
  '9th',
  '6th-8th',
  '1st-5th',
];

export const CLASS_DISPLAY: Record<ClassType, string> = {
  '12th': '12th Class',
  '11th': '11th Class',
  '10th': '10th Class',
  '9th': '9th Class',
  '6th-8th': '6th–8th Class',
  '1st-5th': '1st–5th Class',
};

export const DEFAULT_SUBJECTS: Record<string, string[]> = {
  '12th': ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Hindi', 'English'],
  '11th': ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Hindi', 'English'],
  '10th': ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'],
  '9th': ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'],
  '6th-8th': ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'],
  '1st-5th': ['Mathematics', 'English', 'Hindi', 'EVS'],
};

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const FEE_STATUS_COLORS: Record<FeeStatus, string> = {
  Paid: 'badge-paid',
  Pending: 'badge-pending',
  Partial: 'badge-partial',
  Waived: 'badge-waived',
};

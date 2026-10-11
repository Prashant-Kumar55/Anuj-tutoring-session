-- =============================================
-- ANUJ TUTORING SESSION - DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- PROFILES TABLE (extends Supabase Auth users)
-- =============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  coaching_centre_name TEXT DEFAULT 'Anuj Tutoring Session',
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- STUDENTS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  class TEXT NOT NULL,
  joining_date DATE NOT NULL DEFAULT CURRENT_DATE,
  phone TEXT,
  parent_name TEXT,
  parent_phone TEXT,
  address TEXT,
  remarks TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- STUDENT SUBJECTS (many-to-many)
-- =============================================
CREATE TABLE IF NOT EXISTS public.student_subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- FEE RECORDS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.fee_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
  year INTEGER NOT NULL CHECK (year >= 2020),
  amount NUMERIC(10,2) DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Paid', 'Pending', 'Partial', 'Waived')),
  paid_on DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, month, year)
);

-- =============================================
-- PERFORMANCE RECORDS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.performance_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  test_name TEXT,
  marks_obtained NUMERIC(6,2),
  total_marks NUMERIC(6,2),
  test_date DATE,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- TEACHERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.teachers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Assistant Teacher',
  qualification TEXT,
  institution TEXT,
  phone TEXT,
  email TEXT,
  subjects TEXT[],
  photo_url TEXT,
  additional_info TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- SUBJECTS TABLE (master list per class)
-- =============================================
CREATE TABLE IF NOT EXISTS public.class_subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  class TEXT NOT NULL,
  subject TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(admin_id, class, subject)
);

-- =============================================
-- CHAPTERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.chapters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  class TEXT NOT NULL,
  subject TEXT NOT NULL,
  chapter_name TEXT NOT NULL,
  chapter_number INTEGER,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- NOTES TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  class TEXT NOT NULL,
  subject TEXT NOT NULL,
  chapter_id UUID REFERENCES public.chapters(id) ON DELETE SET NULL,
  chapter_name TEXT,
  file_name TEXT,
  file_url TEXT,
  file_type TEXT,
  file_size BIGINT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fee_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

-- Profiles: users can view/update their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Students: admin owns their students
CREATE POLICY "Admins manage their own students" ON public.students
  FOR ALL USING (auth.uid() = admin_id);

-- Student subjects: access via student ownership
CREATE POLICY "Admins manage student subjects" ON public.student_subjects
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.students s
      WHERE s.id = student_subjects.student_id AND s.admin_id = auth.uid()
    )
  );

-- Fee records
CREATE POLICY "Admins manage their fee records" ON public.fee_records
  FOR ALL USING (auth.uid() = admin_id);

-- Performance records
CREATE POLICY "Admins manage performance records" ON public.performance_records
  FOR ALL USING (auth.uid() = admin_id);

-- Teachers
CREATE POLICY "Admins manage their teachers" ON public.teachers
  FOR ALL USING (auth.uid() = admin_id);

-- Class subjects
CREATE POLICY "Admins manage class subjects" ON public.class_subjects
  FOR ALL USING (auth.uid() = admin_id);

-- Chapters
CREATE POLICY "Admins manage chapters" ON public.chapters
  FOR ALL USING (auth.uid() = admin_id);

-- Notes
CREATE POLICY "Admins manage notes" ON public.notes
  FOR ALL USING (auth.uid() = admin_id);

-- =============================================
-- TRIGGER: Auto-update updated_at timestamps
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER handle_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_fee_records_updated_at
  BEFORE UPDATE ON public.fee_records
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_performance_updated_at
  BEFORE UPDATE ON public.performance_records
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_teachers_updated_at
  BEFORE UPDATE ON public.teachers
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_chapters_updated_at
  BEFORE UPDATE ON public.chapters
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_notes_updated_at
  BEFORE UPDATE ON public.notes
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- =============================================
-- TRIGGER: Auto-create profile on signup
-- =============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, coaching_centre_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'coaching_centre_name', 'Anuj Tutoring Session'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- STORAGE BUCKET for notes files
-- =============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('notes-files', 'notes-files', false)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS policies
CREATE POLICY "Admins can upload notes" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'notes-files' AND auth.role() = 'authenticated'
  );

CREATE POLICY "Admins can view own notes files" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'notes-files' AND auth.role() = 'authenticated'
  );

CREATE POLICY "Admins can delete own notes files" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'notes-files' AND auth.role() = 'authenticated'
  );

-- =============================================
-- STORAGE BUCKET for teacher profile photos
-- =============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('teacher-photos', 'teacher-photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

CREATE POLICY "Admins can upload teacher photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

CREATE POLICY "Anyone can view teacher photos" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'teacher-photos'
  );

CREATE POLICY "Admins can update teacher photos" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

CREATE POLICY "Admins can delete teacher photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

-- =============================================
-- SEED DATA: Default class subjects
-- (Run after first login to set up defaults)
-- =============================================
-- NOTE: Seed data per admin is added via the application on first login

-- =============================================
-- NON-DESTRUCTIVE DATABASE MIGRATION
-- Anuj Tutoring Session (ATS App)
-- =============================================
-- This migration preserves all existing users, tables, and records.
-- It adds role-based access control, protects administrative privileges,
-- adds missing columns, and ensures proper cloud storage support.
-- Run this in Supabase SQL Editor.
-- =============================================

-- 1. Ensure 'additional_info' column exists on 'teachers'
ALTER TABLE public.teachers ADD COLUMN IF NOT EXISTS additional_info TEXT;

-- 2. Add 'role' and 'is_active' columns to 'profiles'
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

-- 3. Add constraint to restrict roles to 'owner_admin' or 'user'
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'check_profile_role'
  ) THEN
    ALTER TABLE public.profiles ADD CONSTRAINT check_profile_role CHECK (role IN ('owner_admin', 'user'));
  END IF;
END $$;

-- 4. Database Trigger: Protect 'role' and 'is_active' from unauthorized client modification
-- Ensures ordinary users CANNOT elevate their role or alter suspension status.
CREATE OR REPLACE FUNCTION public.protect_profile_privileges()
RETURNS TRIGGER AS $$
BEGIN
  -- Prevent privilege escalation on 'role'
  IF (NEW.role IS DISTINCT FROM OLD.role) THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'owner_admin'
    ) AND auth.role() != 'service_role' THEN
      NEW.role := OLD.role;
    END IF;
  END IF;

  -- Prevent ordinary users from altering account activation status
  IF (NEW.is_active IS DISTINCT FROM OLD.is_active) THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'owner_admin'
    ) AND auth.role() != 'service_role' THEN
      NEW.is_active := OLD.is_active;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_profile_privileges ON public.profiles;
CREATE TRIGGER trg_protect_profile_privileges
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_privileges();

-- 5. Helper Function: Check if current authenticated user is an active owner_admin
CREATE OR REPLACE FUNCTION public.is_owner_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'owner_admin' AND is_active = TRUE
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. Row Level Security Policies for Owner Admin Access
-- Ordinary users remain strictly isolated to their own records.
-- Owner Admin can inspect records across workspaces.

-- Profiles
DROP POLICY IF EXISTS "Owner admins can view all profiles" ON public.profiles;
CREATE POLICY "Owner admins can view all profiles" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_owner_admin());

DROP POLICY IF EXISTS "Owner admins can update profiles" ON public.profiles;
CREATE POLICY "Owner admins can update profiles" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.is_owner_admin());

-- Students
DROP POLICY IF EXISTS "Owner admins can view all students" ON public.students;
CREATE POLICY "Owner admins can view all students" ON public.students
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Teachers
DROP POLICY IF EXISTS "Owner admins can view all teachers" ON public.teachers;
CREATE POLICY "Owner admins can view all teachers" ON public.teachers
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Student Subjects
DROP POLICY IF EXISTS "Owner admins can view all student subjects" ON public.student_subjects;
CREATE POLICY "Owner admins can view all student subjects" ON public.student_subjects
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.students s
      WHERE s.id = student_subjects.student_id AND (s.admin_id = auth.uid() OR public.is_owner_admin())
    )
  );

-- Fee Records
DROP POLICY IF EXISTS "Owner admins can view all fee records" ON public.fee_records;
CREATE POLICY "Owner admins can view all fee records" ON public.fee_records
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Performance Records
DROP POLICY IF EXISTS "Owner admins can view all performance records" ON public.performance_records;
CREATE POLICY "Owner admins can view all performance records" ON public.performance_records
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Chapters
DROP POLICY IF EXISTS "Owner admins can view all chapters" ON public.chapters;
CREATE POLICY "Owner admins can view all chapters" ON public.chapters
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Notes
DROP POLICY IF EXISTS "Owner admins can view all notes" ON public.notes;
CREATE POLICY "Owner admins can view all notes" ON public.notes
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- Class Subjects
DROP POLICY IF EXISTS "Owner admins can view all class subjects" ON public.class_subjects;
CREATE POLICY "Owner admins can view all class subjects" ON public.class_subjects
  FOR SELECT USING (auth.uid() = admin_id OR public.is_owner_admin());

-- 7. Ensure Storage Buckets exist with correct configuration
INSERT INTO storage.buckets (id, name, public)
VALUES ('teacher-photos', 'teacher-photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

INSERT INTO storage.buckets (id, name, public)
VALUES ('notes-files', 'notes-files', false)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies for teacher-photos
DROP POLICY IF EXISTS "Admins can upload teacher photos" ON storage.objects;
CREATE POLICY "Admins can upload teacher photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

DROP POLICY IF EXISTS "Anyone can view teacher photos" ON storage.objects;
CREATE POLICY "Anyone can view teacher photos" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'teacher-photos'
  );

DROP POLICY IF EXISTS "Admins can update teacher photos" ON storage.objects;
CREATE POLICY "Admins can update teacher photos" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

DROP POLICY IF EXISTS "Admins can delete teacher photos" ON storage.objects;
CREATE POLICY "Admins can delete teacher photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'teacher-photos' AND auth.role() = 'authenticated'
  );

-- 8. Assign Initial Owner Admin
-- Safely grants the owner_admin role to the project owner
UPDATE public.profiles
SET role = 'owner_admin'
WHERE email = 'pryadavai63@gamil.com';

-- 9. Update auto-create profile trigger to set default role
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, coaching_centre_name, role, is_active)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'coaching_centre_name', 'Anuj Tutoring Session'),
    'user',
    TRUE
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';

// Main Pages
import DashboardPage from './pages/dashboard/DashboardPage';
import ClassStudentsPage from './pages/students/ClassStudentsPage';
import AddStudentPage from './pages/students/AddStudentPage';
import StudentDetailPage from './pages/students/StudentDetailPage';
import NotesPage from './pages/notes/NotesPage';
import ClassNotesPage from './pages/notes/ClassNotesPage';
import SubjectNotesPage from './pages/notes/SubjectNotesPage';
import ChapterNotesPage from './pages/notes/ChapterNotesPage';
import TeachersPage from './pages/teachers/TeachersPage';
import TeacherProfilePage from './pages/teachers/TeacherProfilePage';
import ProfilePage from './pages/profile/ProfilePage';
import OwnerAdminPage from './pages/admin/OwnerAdminPage';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-800 rounded-full animate-spin" />
          <p className="text-slate-500 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Owner Admin Route Component — strictly checks authentication AND isOwnerAdmin
function OwnerRoute({ children }: { children: React.ReactNode }) {
  const { user, isOwnerAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-800 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || !isOwnerAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Public Route — redirect to dashboard if logged in
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-800 rounded-full animate-spin" />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/class/:classId" element={<ProtectedRoute><ClassStudentsPage /></ProtectedRoute>} />
      <Route path="/class/:classId/add-student" element={<ProtectedRoute><AddStudentPage /></ProtectedRoute>} />
      <Route path="/student/:studentId" element={<ProtectedRoute><StudentDetailPage /></ProtectedRoute>} />
      <Route path="/notes" element={<ProtectedRoute><NotesPage /></ProtectedRoute>} />
      <Route path="/notes/:classId" element={<ProtectedRoute><ClassNotesPage /></ProtectedRoute>} />
      <Route path="/notes/:classId/:subject" element={<ProtectedRoute><SubjectNotesPage /></ProtectedRoute>} />
      <Route path="/notes/:classId/:subject/:chapterId" element={<ProtectedRoute><ChapterNotesPage /></ProtectedRoute>} />
      <Route path="/teachers" element={<ProtectedRoute><TeachersPage /></ProtectedRoute>} />
      <Route path="/teachers/:teacherId" element={<ProtectedRoute><TeacherProfilePage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/admin" element={<OwnerRoute><OwnerAdminPage /></OwnerRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              maxWidth: '360px',
            },
            success: {
              iconTheme: { primary: '#22c55e', secondary: '#f8fafc' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#f8fafc' },
            },
          }}
        />
      </Router>
    </AuthProvider>
  );
}

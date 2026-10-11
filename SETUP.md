# 🎓 Anuj Tutoring Session — Setup Guide

> **Build status: ✅ Compiles successfully**

---

## Step 1: Create a Supabase Project (Free)

1. Go to **[https://supabase.com](https://supabase.com)** and click **Start your project**
2. Sign up / Sign in with GitHub or email
3. Click **New Project**
4. Fill in:
   - **Project name**: `anuj-tutoring-session`
   - **Database password**: Choose a strong password (save it!)
   - **Region**: Choose closest to India (e.g. Singapore)
5. Click **Create new project** — wait ~2 minutes for provisioning

---

## Step 2: Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open the file `supabase/schema.sql` from your project folder
4. Copy the entire contents and paste into the SQL Editor
5. Click **Run** (green button)
6. You should see "Success. No rows returned"

---

## Step 3: Get Your Supabase Keys

1. In Supabase dashboard, go to **Settings → API** (left sidebar)
2. Copy:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## Step 4: Configure the App

1. Open the file `C:\Users\Prashant\Downloads\ATS App\.env`
2. Replace the placeholder values:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Step 5: Run the App Locally

Open PowerShell or Terminal, navigate to the project folder, then:

```powershell
cd "C:\Users\Prashant\Downloads\ATS App"
npm run dev 
```

Open your browser at **http://localhost:5173**

---

## Step 6: First-Time Registration

1. Go to the app → click **Register**
2. Enter:
   - **Coaching Centre Name**: Anuj Tutoring Session
   - **Email**: your email
   - **Password**: choose a password
3. Click **Register**
4. Check your email — Supabase may send a confirmation link (can be disabled in Supabase Auth settings if not needed)
5. Log in with your credentials

> **To disable email confirmation**: Supabase Dashboard → Authentication → Settings → uncheck "Enable email confirmations"

---

## Step 7: Deploy to Vercel (Free, Optional)

1. Push your project to GitHub
2. Go to **[https://vercel.com](https://vercel.com)** → New Project → Import from GitHub
3. In **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = your URL
   - `VITE_SUPABASE_ANON_KEY` = your anon key
4. Click **Deploy**

---

## App Features

| Feature | Status |
|---------|--------|
| Login / Register / Forgot Password | ✅ |
| Protected routes | ✅ |
| Dashboard with class cards | ✅ |
| Student search | ✅ |
| Class student lists | ✅ |
| Add / Edit / Delete students | ✅ |
| Student details (Info, Fees, Performance) | ✅ |
| Monthly fee records | ✅ |
| Notes & Syllabus (Class → Subject → Chapter → Notes) | ✅ |
| File upload for notes | ✅ |
| Assistant Teachers page | ✅ |
| Profile page with edit | ✅ |
| Password reset | ✅ |
| Bottom navigation | ✅ |
| Mobile-first responsive design | ✅ |
| All data persisted in Supabase | ✅ |
| Row-level security (data isolated per admin) | ✅ |

---

## Project Structure

```
ATS App/
├── supabase/
│   └── schema.sql          ← Run this in Supabase SQL Editor
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx  ← Auth state management
│   ├── lib/
│   │   └── supabase.ts      ← Supabase client
│   ├── types/
│   │   └── index.ts         ← All TypeScript types
│   ├── components/
│   │   ├── layout/          ← BottomNav, PageHeader
│   │   └── ui/              ← Modal, ConfirmDialog, EmptyState
│   └── pages/
│       ├── auth/            ← Login, Register, ForgotPassword, Reset
│       ├── dashboard/       ← Home Dashboard
│       ├── students/        ← Class list, Add student, Student details
│       ├── notes/           ← Notes hierarchy pages
│       ├── teachers/        ← Teachers management
│       └── profile/         ← Profile & settings
├── .env                     ← YOUR SUPABASE KEYS GO HERE
└── .env.example             ← Template
```

---

## Troubleshooting

**"Cannot find module" errors** → Run `npm install` in the project folder

**"Invalid API key"** → Check your `.env` file has the correct Supabase keys

**"Email not confirmed"** → In Supabase: Authentication → Settings → disable email confirmation

**Notes file upload not working** → In Supabase: Storage → Buckets → check `notes-files` bucket exists and RLS policies are applied

**Teacher photo upload** → Storage bucket `teacher-photos` is created in `supabase/schema.sql` (public access). If storage is not yet provisioned in Supabase, photos automatically fall back to optimized database storage so uploads continue working seamlessly without errors.

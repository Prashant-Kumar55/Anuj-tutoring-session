import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, BookOpen, User } from 'lucide-react';

interface BottomNavProps {
  activeTab?: 'notes' | 'home' | 'profile';
}

export default function BottomNav({ activeTab }: BottomNavProps) {
  const location = useLocation();

  const isNotesActive =
    activeTab === 'notes' ||
    (!activeTab &&
      (location.pathname.startsWith('/notes') ||
        location.pathname.startsWith('/class') ||
        location.pathname.startsWith('/student')));

  const isHomeActive =
    activeTab === 'home' ||
    (!activeTab && location.pathname === '/');

  const isProfileActive =
    activeTab === 'profile' ||
    (!activeTab && location.pathname.startsWith('/profile'));

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 rounded-t-[30px] shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="max-w-md mx-auto flex items-center justify-between px-6 h-[70px]">

        {/* Notes Tab */}
        <NavLink
          to="/notes"
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div
            className={`w-14 h-9 rounded-2xl flex items-center justify-center transition-colors ${
              isNotesActive ? 'bg-[#dbeafe] shadow-xs' : 'bg-[#eef2f7] hover:bg-slate-200/60'
            }`}
          >
            <BookOpen
              size={21}
              strokeWidth={2.2}
              className={isNotesActive ? 'text-[#2563eb]' : 'text-[#8c9ba8]'}
            />
          </div>
          <span
            className={`text-[11px] mt-1 ${
              isNotesActive ? 'font-bold text-[#2563eb]' : 'font-semibold text-[#8c9ba8]'
            }`}
          >
            Notes
          </span>
        </NavLink>

        {/* Home Tab */}
        <NavLink
          to="/"
          end
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div
            className={`w-14 h-9 rounded-2xl flex items-center justify-center transition-colors ${
              isHomeActive ? 'bg-[#dbeafe] shadow-xs' : 'bg-[#f1f3f7] hover:bg-slate-200/60'
            }`}
          >
            <Home
              size={21}
              strokeWidth={2.2}
              className={isHomeActive ? 'text-[#2563eb]' : 'text-[#8c9ba8]'}
            />
          </div>
          <span
            className={`text-[11px] mt-1 ${
              isHomeActive ? 'font-bold text-[#2563eb]' : 'font-semibold text-[#8c9ba8]'
            }`}
          >
            Home
          </span>
        </NavLink>

        {/* Profile Tab */}
        <NavLink
          to="/profile"
          className="flex-1 flex flex-col items-center justify-center py-1 transition-transform active:scale-95"
        >
          <div
            className={`w-14 h-9 rounded-2xl flex items-center justify-center transition-colors ${
              isProfileActive ? 'bg-[#f3e8ff] shadow-xs' : 'bg-[#f5f3f9] hover:bg-slate-200/60'
            }`}
          >
            <User
              size={21}
              strokeWidth={2.2}
              className={isProfileActive ? 'text-[#7c3aed]' : 'text-[#8c9ba8]'}
            />
          </div>
          <span
            className={`text-[11px] mt-1 ${
              isProfileActive ? 'font-bold text-[#7c3aed]' : 'font-semibold text-[#8c9ba8]'
            }`}
          >
            Profile
          </span>
        </NavLink>

      </div>
    </nav>
  );
}

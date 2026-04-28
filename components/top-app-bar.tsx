'use client';

import { cn } from '@/lib/utils';
import { Landmark, Bell } from 'lucide-react';

export function TopAppBar() {
  return (
    <header className="bg-white dark:bg-slate-950 fixed top-0 w-full z-50 border-b border-slate-100 dark:border-slate-800 shadow-sm dark:shadow-none h-16 flex justify-between items-center px-5 font-sans antialiased tracking-tight">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/5 text-primary">
          <Landmark size={24} />
        </div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50">Clinic AI Assistant</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full border border-emerald-100 dark:border-emerald-800/30">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-xs uppercase tracking-wider">System Active</span>
        </div>
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}

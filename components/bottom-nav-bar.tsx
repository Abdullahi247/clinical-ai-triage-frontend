'use client';

import { cn } from '@/lib/utils';
import { ClipboardList, Calendar, PieChart, Users } from 'lucide-react';

export type TabType = 'triage' | 'schedule' | 'insights' | 'directory' | 'register';

interface BottomNavBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNavBar({ activeTab, onTabChange }: BottomNavBarProps) {
  const tabs = [
    { id: 'triage', label: 'Triage', icon: ClipboardList },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'insights', label: 'Insights', icon: PieChart },
    { id: 'directory', label: 'Directory', icon: Users },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-50 rounded-t-2xl">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={cn(
            "flex flex-col items-center justify-center px-3 py-1 transition-all duration-150 active:scale-90 rounded-xl",
            activeTab === id 
              ? "text-primary bg-primary/5 dark:bg-primary/10" 
              : "text-slate-400 dark:text-slate-500 hover:text-primary/70"
          )}
        >
          <Icon size={24} strokeWidth={activeTab === id ? 2.5 : 2} />
          <span className="text-[11px] font-bold leading-none mt-1.5 uppercase tracking-wider">
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}

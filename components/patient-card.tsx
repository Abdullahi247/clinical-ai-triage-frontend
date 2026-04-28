'use client';

import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export type Priority = 'URGENT' | 'MODERATE' | 'LOW';

interface PatientCardProps {
  name: string;
  symptom: string;
  dob: string;
  timeAgo: string;
  priority: Priority;
  onViewDetails: () => void;
  onBookAppointment: () => void;
}

export function PatientCard({
  name,
  symptom,
  dob,
  timeAgo,
  priority,
  onViewDetails,
  onBookAppointment
}: PatientCardProps) {
  const priorityStyles = {
    URGENT: "bg-error text-white border-transparent",
    MODERATE: "bg-amber-100 text-amber-800 border-amber-200",
    LOW: "bg-emerald-100 text-emerald-800 border-emerald-200"
  };

  const hoverBorderStyles = {
    URGENT: "hover:border-error/50",
    MODERATE: "hover:border-amber-400",
    LOW: "hover:border-emerald-400"
  };

  return (
    <motion.article 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-slate-100 transition-all cursor-default",
        hoverBorderStyles[priority]
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-bold text-on-background tracking-tight">{name}</h2>
        <span className={cn(
          "px-2.5 py-1 rounded-lg text-[10px] font-black tracking-widest border",
          priorityStyles[priority]
        )}>
          {priority}
        </span>
      </div>
      
      <div className="mb-5">
        <p className="text-lg font-medium text-slate-700 mb-1.5 italic leading-snug">
          &quot;{symptom}&quot;
        </p>
        <p className="text-xs font-medium text-slate-400">
          DOB: {dob} • <span className="text-primary/70">{timeAgo}</span>
        </p>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={onViewDetails}
          className="flex-1 bg-primary text-white py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all hover:bg-primary-container active:scale-95 shadow-sm"
        >
          View Details
        </button>
        <button 
          onClick={onBookAppointment}
          className="flex-1 border border-outline-variant text-secondary py-3 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-slate-50 transition-all active:scale-95"
        >
          Book Appointment
        </button>
      </div>
    </motion.article>
  );
}

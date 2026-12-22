'use client';

import React from 'react';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  ctaHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 flex flex-col items-center justify-center text-center gap-3">
      <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1 max-w-xs">
        <p className="font-title text-sm font-semibold text-slate-900">
          {title}
        </p>
        <p className="font-body text-xs text-slate-500 leading-relaxed">
          {description}
        </p>
      </div>
      <Link
        href={ctaHref}
        className="btn-gradient-primary inline-flex items-center justify-center px-4 py-2 rounded-xl text-white font-label text-xs font-semibold shadow-xs active:scale-[0.98] transition-transform"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

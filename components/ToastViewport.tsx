'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useApp } from '@/lib/AppContext';

export function ToastViewport() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-1/2 translate-x-1/2 md:translate-x-0 md:right-6 z-50 w-full max-w-md px-gutter-lg md:px-0 flex flex-col gap-gutter-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const styleMap = {
          info: 'bg-light-inverse-surface text-light-inverse-on-surface border-light-primary',
          success:
            'bg-light-secondary text-light-on-secondary border-light-secondary',
          warning:
            'bg-light-tertiary text-light-on-tertiary border-light-tertiary',
          error: 'bg-light-error text-light-on-error border-light-error',
        }[toast.tone];

        const Icon = {
          info: Info,
          success: CheckCircle2,
          warning: AlertTriangle,
          error: XCircle,
        }[toast.tone];

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto rounded-md border px-gutter-md py-gutter-sm shadow-md flex items-center justify-between gap-gutter-sm ${styleMap}`}
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm text-pretty">{toast.message}</p>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup notifikasi"
              className="shrink-0 opacity-80 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

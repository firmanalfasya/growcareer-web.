'use client';

import React from 'react';
import { AppHeader } from '@/components/AppHeader';
import { BottomNav, BottomNavKey } from '@/components/BottomNav';
import { LowerBar } from '@/components/LowerBar';
import { SidebarNav } from '@/components/SidebarNav';

interface MobileShellProps {
  title: string;
  activeNav: BottomNavKey;
  children: React.ReactNode;
}

export function MobileShell({ title, activeNav, children }: MobileShellProps) {
  return (
    <div className="min-h-dvh flex bg-light-surface bg-ambient-mesh">
      {/* Desktop Persistent Sidebar */}
      <SidebarNav activeNav={activeNav} />

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <AppHeader title={title} activeNav={activeNav} />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-5 md:py-7 flex flex-col gap-6">
          {children}
        </main>
        <LowerBar />
        <BottomNav active={activeNav} />
      </div>
    </div>
  );
}

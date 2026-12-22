'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Briefcase,
  ClipboardCheck,
  Layers,
  LogIn,
  Search,
  Shield,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BrandLogo } from '@/components/BrandLogo';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';

export default function WelcomePage() {
  const router = useRouter();
  const { authMode, user, jobs, questions, continueAsGuest } = useApp();

  const activeJobsCount = jobs.filter((j) => j.isActive && !j.isHiddenByReport).length;
  const activeQuestionsCount = questions.filter((q) => q.isActive).length;

  const handleGuestExplore = () => {
    continueAsGuest();
    router.push('/cari-lowongan');
  };

  return (
    <div className="relative min-h-dvh flex flex-col bg-emerald-950 text-white overflow-hidden">
      {/* Full-bleed Real Human Photography Background */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/photo-hero-students.jpg"
          alt="Mahasiswa berdiskusi dan belajar bersama menggunakan laptop"
          className="w-full h-full object-cover scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/75 via-emerald-950/55 to-slate-950/85" />
      </div>

      {/* Minimal Glass Top Bar */}
      <header className="relative z-10 border-b border-white/15 bg-emerald-950/40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <BrandLogo href="/" size="sm" inverted subtitle="Career & LMS Platform" />

          <div className="flex items-center gap-2">
            {authMode === 'admin' && (
              <Link
                href="/admin-dashboard"
                aria-label="Portal Admin Internal"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-emerald-100 hover:text-white hover:bg-white/10 font-label text-xs transition-all active:scale-[0.98]"
              >
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 font-label text-xs transition-all active:scale-[0.98]"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Masuk</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Simple Centered Frosted-Glass Start Screen */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 md:px-6 py-8">
        <section className="max-w-xl w-full text-center flex flex-col items-center gap-5 bg-emerald-950/50 backdrop-blur-xl border border-white/20 rounded-3xl p-7 sm:p-10 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] animate-fade-up">
          <BrandLogo href="" size="lg" showText={false} />

          <div className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 text-amber-300 px-3.5 py-1 rounded-full font-label text-xs">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Platform Asesmen &amp; Pengembangan Karier</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-[42px] md:leading-[48px] font-bold text-white tracking-tight text-balance">
            Selamat Datang di{' '}
            <span className="text-amber-300">GrowCareer</span>
          </h1>

          <p className="font-body text-base md:text-lg text-emerald-50/90 leading-relaxed text-pretty max-w-md">
            Petakan keterampilan Anda, temukan lowongan terverifikasi, dan
            tingkatkan kesiapan karier dalam satu platform.
          </p>

          {/* Primary Start CTA */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/beranda"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-7 py-3.5 rounded-xl font-label text-base font-semibold shadow-lg shadow-amber-500/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="/registrasi"
              className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white px-6 py-3.5 rounded-xl font-label text-base transition-all active:scale-[0.98]"
            >
              <UserPlus className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Daftar Akun</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={handleGuestExplore}
            className="inline-flex items-center justify-center gap-1.5 text-emerald-200 hover:text-white hover:underline px-3 py-1 font-label text-sm transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Jelajahi Lowongan Tanpa Login</span>
          </button>

          {authMode === 'authenticated' && user && (
            <div className="bg-emerald-900/70 backdrop-blur-sm border border-emerald-400/30 rounded-xl px-4 py-2.5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm">
              <span className="font-body text-emerald-50">
                Masuk sebagai <strong className="font-semibold text-white">{user.name}</strong>
              </span>
              <span className="hidden sm:inline text-emerald-400/50" aria-hidden="true">
                |
              </span>
              <Link
                href="/beranda"
                className="font-label text-amber-300 hover:text-amber-200 hover:underline font-semibold inline-flex items-center gap-1"
              >
                <span>Buka Dashboard</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}

          {/* Compact Live Platform Highlights */}
          <div className="w-full pt-5 mt-1 border-t border-white/15 grid grid-cols-3 gap-3 text-xs text-emerald-100/90">
            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold text-xl sm:text-2xl text-amber-300 tabular-nums">
                <Layers className="w-4 h-4" aria-hidden="true" />
                {ASSESSMENT_CATEGORIES.length}
              </span>
              <span className="text-[11px] text-emerald-100/80">Kategori Tes</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-white/15">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold text-xl sm:text-2xl text-white tabular-nums">
                <ClipboardCheck className="w-4 h-4 text-amber-300" aria-hidden="true" />
                {activeQuestionsCount}
              </span>
              <span className="text-[11px] text-emerald-100/80">Soal Aktif</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold text-xl sm:text-2xl text-amber-300 tabular-nums">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                {activeJobsCount}+
              </span>
              <span className="text-[11px] text-emerald-100/80">Lowongan</span>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-white/15 bg-emerald-950/40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-100/80">
          <span>© 2026 GrowCareer Indonesia</span>
          <span>Know Your Skills. Find Your Career.</span>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Laptop,
  Lightbulb,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  Users,
  Wrench,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';
import { AssessmentCategoryId } from '@/types';

const ICON_MAP = {
  devices: Laptop,
  wrench: Wrench,
  message: MessageSquare,
  chart: BarChart3,
  users: Users,
  briefcase: Briefcase,
};

export default function TesKeterampilanPage() {
  const router = useRouter();
  const {
    authMode,
    questions,
    testHistory,
    activeTestSession,
    startAssessment,
    showToast,
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<'semua' | 'belum' | 'selesai'>(
    'semua'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    const completedIds = new Set(testHistory.map((t) => t.categoryId));
    const avgScore =
      testHistory.length > 0
        ? Math.round(
            testHistory.reduce((acc, item) => acc + item.totalScore, 0) /
              testHistory.length
          )
        : 0;
    const totalActiveQuestions = questions.filter((q) => q.isActive).length;
    return {
      completedCount: completedIds.size,
      totalCategories: ASSESSMENT_CATEGORIES.length,
      avgScore,
      totalActiveQuestions,
    };
  }, [testHistory, questions]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ASSESSMENT_CATEGORIES.filter((cat) => {
      const hasAttempt = testHistory.some((t) => t.categoryId === cat.id);
      if (statusFilter === 'selesai' && !hasAttempt) return false;
      if (statusFilter === 'belum' && hasAttempt) return false;
      if (!q) return true;
      const topics = questions
        .filter((item) => item.categoryId === cat.id && item.isActive)
        .map((item) => item.skillTopic.toLowerCase());
      return (
        cat.title.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        topics.some((t) => t.includes(q))
      );
    });
  }, [searchQuery, statusFilter, testHistory, questions]);

  const handleStart = (categoryId: AssessmentCategoryId, forceNew = false) => {
    if (authMode === 'guest') {
      showToast(
        'Silakan masuk atau daftar terlebih dahulu untuk mengerjakan tes keterampilan.',
        'warning'
      );
      router.push('/login');
      return;
    }
    startAssessment(categoryId, forceNew);
    router.push('/pengerjaan-tes');
  };

  return (
    <MobileShell title="Tes Keterampilan" activeNav="tes">
      {/* Visual Hero Banner */}
      <section className="bg-light-surface-container-lowest bg-dot-pattern border border-light-outline-variant rounded-xl p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center shadow-sm">
        <div className="md:col-span-7 flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-1 self-start font-label text-label-sm bg-light-primary-container text-light-primary px-gutter-sm py-0.5 rounded-full">
            Pemetaan Kompetensi Indikatif
          </span>
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-light-primary">
            Kenali Kekuatan &amp; Skill Gap Anda dalam &lt; 20 Menit
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Pilih kategori asesmen untuk memetakan kekuatan dan skill gap kamu
            sebelum melamar kerja.
          </p>
          {testHistory.length > 0 && (
            <div className="pt-gutter-xs">
              <Link
                href="/hasil-tes"
                className="inline-flex items-center gap-gutter-sm bg-light-secondary-container text-light-on-secondary-container rounded-md px-gutter-md py-gutter-sm font-label text-label-sm hover:opacity-90"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>
                  Riwayat Terakhir: {testHistory[0].categoryTitle} (
                  {testHistory[0].totalScore}/100)
                </span>
              </Link>
            </div>
          )}
        </div>
        <div className="md:col-span-5">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <img
              src="/images/photo-study-laptop.jpg"
              alt="Peserta sedang mengerjakan tes keterampilan menggunakan laptop di meja belajar"
              className="w-full h-44 md:h-52 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ringkasan Progres Asesmen */}
      <section
        aria-label="Ringkasan Progres Tes"
        className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md"
      >
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-outline">
              Kategori Diselesaikan
            </p>
            <p className="font-mono text-mono-lg text-light-primary tabular-nums mt-0.5">
              {stats.completedCount}/{stats.totalCategories}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-outline">
              Rata-rata Skor
            </p>
            <p className="font-mono text-mono-lg text-light-secondary tabular-nums mt-0.5">
              {testHistory.length > 0 ? `${stats.avgScore}/100` : '-'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-light-outline">
              Total Bank Soal Aktif
            </p>
            <p className="font-mono text-mono-lg text-light-on-surface tabular-nums mt-0.5">
              {stats.totalActiveQuestions} Soal
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Active Session Recovery Banner */}
      {activeTestSession && (
        <section className="bg-light-primary-container border border-light-primary rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-light-primary">
              Sesi Tes Belum Selesai Tersimpan
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Terakhir disimpan {activeTestSession.lastSavedAt} •{' '}
              {Object.keys(activeTestSession.answers).length}/
              {activeTestSession.questionIds.length} soal terjawab
            </p>
          </div>
          <Link
            href="/pengerjaan-tes"
            className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
          >
            Lanjutkan
          </Link>
        </section>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kategori atau topik skill (mis. Mikrotik, Excel, UMKM)..."
            aria-label="Cari kategori tes keterampilan"
            className="w-full pl-9 pr-3 py-2 rounded-md border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
          />
        </div>

        <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar">
          {(
            [
              { key: 'semua', label: 'Semua Kategori' },
              { key: 'belum', label: 'Belum Dikerjakan' },
              { key: 'selesai', label: 'Sudah Dikerjakan' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap transition-colors ${
                statusFilter === tab.key
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Landscape 2-Column Assessment Grid */}
      {filteredCategories.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <p className="font-title text-title-md text-light-on-surface">
            Tidak ada kategori tes yang cocok dengan pencarianmu
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('semua');
            }}
            className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-sm"
          >
            Tampilkan Semua Kategori
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filteredCategories.map((cat) => {
            const Icon = ICON_MAP[cat.iconName];
            const categoryQuestions = questions.filter(
              (q) => q.categoryId === cat.id && q.isActive
            );
            const activeCount = categoryQuestions.length;
            const topicPreviews = Array.from(
              new Set(categoryQuestions.map((q) => q.skillTopic))
            ).slice(0, 3);
            const latestAttempt = testHistory.find((t) => t.categoryId === cat.id);
            const isResumable = activeTestSession?.categoryId === cat.id;

            return (
              <article
                key={cat.id}
                className="card-interactive bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex items-start gap-gutter-md">
                      <div
                        className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                          latestAttempt
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-primary-container text-light-primary'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className="font-title text-title-md text-light-on-surface">
                          {cat.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>

                    {latestAttempt && (
                      <Link
                        href="/hasil-tes"
                        className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-0.5 rounded-full shrink-0 hover:opacity-90"
                      >
                        Skor: {latestAttempt.totalScore} • {latestAttempt.masteryLevel}
                      </Link>
                    )}
                  </div>

                  {topicPreviews.length > 0 && (
                    <div className="flex flex-wrap gap-gutter-xs">
                      {topicPreviews.map((topic) => (
                        <span
                          key={topic}
                          className="font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant px-gutter-sm py-0.5 rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-gutter-sm border-t border-light-surface-variant">
                  <div className="flex items-center gap-gutter-md text-light-outline">
                    <span className="font-body text-body-sm inline-flex items-center gap-gutter-xs tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      &lt; {cat.durationMinutes + 2} Menit
                    </span>
                    <span className="font-body text-body-sm tabular-nums">
                      {activeCount} Soal
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStart(cat.id, !isResumable)}
                    className="btn-gradient-primary inline-flex items-center gap-gutter-xs text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md"
                  >
                    {isResumable ? (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Lanjutkan Tes</span>
                      </>
                    ) : latestAttempt ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ulangi Tes</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Mulai Tes</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tips Pengerjaan & Tindak Lanjut */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex items-start gap-gutter-md">
          <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-sm text-light-on-surface">
              Hasil Tes Otomatis Memperbarui Profil &amp; Rekomendasi Kerja
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Setiap kategori yang selesai dikerjakan akan menambahkan verifikasi skill ke
              profilmu dan memunculkan rekomendasi pelatihan jika masih ada skill gap.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/rekomendasi-pekerjaan"
            className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-primary hover:bg-light-primary-container"
          >
            Lihat Rekomendasi
          </Link>
          <Link
            href="/pelatihan"
            className="px-gutter-md py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary font-label text-label-sm hover:opacity-95"
          >
            Cari Pelatihan
          </Link>
        </div>
      </section>
    </MobileShell>
  );
}

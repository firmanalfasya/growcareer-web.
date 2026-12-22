'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  GraduationCap,
  Play,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MobileShell } from '@/components/MobileShell';
import { EmptyState } from '@/components/EmptyState';
import { useApp } from '@/lib/AppContext';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';
import { calculateProfileCompletion, matchJobToUser } from '@/lib/matching';

export default function BerandaPage() {
  const { authMode, user, jobs, testHistory, activeTestSession, trainings } = useApp();

  const firstName =
    authMode === 'guest'
      ? 'Tamu'
      : (user?.name || 'Rizky Pratama').split(' ')[0];

  const completionPct = useMemo(
    () => (user && authMode !== 'guest' ? calculateProfileCompletion(user) : 20),
    [user, authMode]
  );

  const lastTest = testHistory[0] ?? null;

  const uniqueCompletedCategories = useMemo(
    () => new Set(testHistory.map((t) => t.categoryId)).size,
    [testHistory]
  );

  const testProgressPct = useMemo(
    () =>
      Math.round(
        (uniqueCompletedCategories / ASSESSMENT_CATEGORIES.length) * 100
      ),
    [uniqueCompletedCategories]
  );

  const chartData = useMemo(() => {
    if (testHistory.length === 0) return [];
    return [...testHistory]
      .reverse()
      .map((attempt, idx) => ({
        name:
          attempt.categoryTitle.length > 14
            ? `${attempt.categoryTitle.slice(0, 14)}…`
            : attempt.categoryTitle,
        fullCategory: attempt.categoryTitle,
        skor: attempt.totalScore,
        tanggal: attempt.completedAt,
        urutan: `Tes #${idx + 1}`,
      }));
  }, [testHistory]);

  const topMatches = useMemo(() => {
    const activeJobs = jobs.filter((j) => j.isActive && !j.isHiddenByReport);
    return activeJobs
      .map((job) => matchJobToUser(job, user, testHistory))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [jobs, user, testHistory]);

  const suggestedTrainings = useMemo(
    () => trainings.filter((t) => t.status === 'Buka').slice(0, 3),
    [trainings]
  );

  const careerRecommendation = useMemo(() => {
    if (authMode === 'guest') {
      return {
        title: 'Aktifkan Profil Personal',
        desc: 'Masuk atau daftar untuk menyimpan hasil asesmen dan mendapatkan pemetaan karier akurat.',
        href: '/login',
        cta: 'Masuk / Daftar',
      };
    }
    if (!lastTest) {
      return {
        title: 'Mulai Asesmen Pertama',
        desc: 'Ikuti tes keterampilan untuk mengetahui kekuatan utama dan rekomendasi posisi kerja terbaik.',
        href: '/tes-keterampilan',
        cta: 'Mulai Tes',
      };
    }
    if (lastTest.skillGaps.length > 0) {
      return {
        title: `Tingkatkan ${lastTest.skillGaps[0]}`,
        desc: `Ditemukan ${lastTest.skillGaps.length} area pengembangan dari tes ${lastTest.categoryTitle}. Pelatihan relevan tersedia.`,
        href: '/pelatihan',
        cta: 'Lihat Pelatihan',
      };
    }
    if (topMatches[0]) {
      return {
        title: `Lamar ${topMatches[0].job.title}`,
        desc: `Kecocokan Anda mencapai ${topMatches[0].score}% untuk posisi ini di ${topMatches[0].job.company}.`,
        href: `/detail-lowongan/${topMatches[0].job.id}`,
        cta: 'Detail Lowongan',
      };
    }
    return {
      title: 'Eksplorasi Peluang Baru',
      desc: 'Lengkapi kategori tes lainnya untuk memperluas rekomendasi pekerjaan.',
      href: '/rekomendasi-pekerjaan',
      cta: 'Lihat Rekomendasi',
    };
  }, [authMode, lastTest, topMatches]);

  return (
    <MobileShell title={`Selamat Datang, ${firstName}`} activeNav="beranda">
      {/* Personal Welcome Hero Banner with Real Human Photo */}
      <section className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white p-6 md:p-8 shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          <div className="md:col-span-7 flex flex-col gap-3.5">
            <div className="inline-flex items-center gap-2 self-start bg-amber-400/20 border border-amber-300/40 text-amber-300 px-3 py-1 rounded-full font-label text-xs">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Dashboard Pengembangan Karier</span>
            </div>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-white leading-tight">
              Halo, {firstName}! Siap Melangkah Lebih Dekat ke Karier Impian?
            </h2>
            <p className="font-body text-sm md:text-base text-emerald-100/90 leading-relaxed text-pretty">
              Pantau progres asesmen keterampilan, perkembangan skor tes, lowongan
              terkurasi, serta pelatihan yang paling sesuai dengan target karier Anda.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={activeTestSession ? '/pengerjaan-tes' : '/tes-keterampilan'}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-5 py-2.5 rounded-xl font-label text-sm font-semibold shadow-sm transition-all active:scale-[0.98]"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>
                  {activeTestSession ? 'Lanjutkan Tes Aktif' : 'Mulai Tes Skill'}
                </span>
              </Link>
              <Link
                href="/cari-lowongan"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white px-5 py-2.5 rounded-xl font-label text-sm transition-all active:scale-[0.98]"
              >
                <span>Jelajahi Lowongan</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/20 shadow-xl bg-emerald-950/30">
              <img
                src="/images/photo-campus-collab.jpg"
                alt="Mahasiswa dan talenta muda berdiskusi bersama menggunakan laptop"
                className="w-full h-48 md:h-60 object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Dynamic KPI Summary Cards */}
      <section
        aria-label="Ringkasan Statistik Pengguna"
        className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4"
      >
        {/* 1. Total Tes Dikerjakan */}
        <article className="min-w-0 bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] sm:text-xs text-slate-500 truncate">
              Total Tes Dikerjakan
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <p className="font-mono text-xl sm:text-2xl font-bold text-slate-900 tabular-nums leading-none">
                {testHistory.length}{' '}
                <span className="font-body text-xs sm:text-sm font-normal text-slate-500">
                  Sesi
                </span>
              </p>
              <span className="inline-flex items-center gap-0.5 font-label text-[10px] sm:text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                <TrendingUp className="w-3 h-3" aria-hidden="true" />
                {testHistory.length > 0 ? 'Aktif' : 'Baru'}
              </span>
            </div>
            <p className="font-body text-[11px] sm:text-xs text-slate-500">
              {uniqueCompletedCategories} dari {ASSESSMENT_CATEGORIES.length} kategori selesai
            </p>
          </div>
        </article>

        {/* 2. Skor / Nilai Terakhir */}
        <article className="min-w-0 bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] sm:text-xs text-slate-500 truncate">
              Skor Tes Terakhir
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
          {lastTest ? (
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="font-mono text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums leading-none">
                  {lastTest.totalScore}
                  <span className="text-xs sm:text-sm font-normal text-slate-400">/100</span>
                </p>
                <span className="inline-flex items-center gap-1 font-label text-[10px] sm:text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                  <TrendingUp className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                  {lastTest.masteryLevel}
                </span>
              </div>
              <p className="font-body text-[11px] sm:text-xs text-slate-500 truncate">
                {lastTest.categoryTitle}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xl sm:text-2xl font-bold text-slate-400 leading-none">-</p>
              <p className="font-body text-[11px] sm:text-xs text-slate-500">
                Belum ada riwayat tes
              </p>
            </div>
          )}
        </article>

        {/* 3. Progres Pengerjaan Tes */}
        <article className="min-w-0 bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] sm:text-xs text-slate-500 truncate">
              Progres Pengerjaan Tes
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <p className="font-mono text-xl sm:text-2xl font-bold text-slate-900 tabular-nums leading-none">
                {testProgressPct}%
              </p>
              <span className="font-body text-[11px] sm:text-xs text-slate-500">
                Profil {completionPct}%
              </span>
            </div>
            <div
              className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={testProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-gradient-to-r from-emerald-600 to-amber-400 rounded-full transition-all duration-300"
                style={{ width: `${testProgressPct}%` }}
              />
            </div>
          </div>
        </article>

        {/* 4. Rekomendasi Pengembangan Karier */}
        <article className="min-w-0 bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] sm:text-xs text-amber-900 font-semibold truncate">
              Rekomendasi Karier
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
          <div className="min-w-0">
            <p className="font-title text-xs sm:text-sm font-bold text-slate-900 leading-snug">
              {careerRecommendation.title}
            </p>
            <p className="font-body text-[11px] sm:text-xs text-slate-600 mt-1 leading-relaxed">
              {careerRecommendation.desc}
            </p>
          </div>
          <Link
            href={careerRecommendation.href}
            className="inline-flex items-center gap-1 font-label text-xs text-emerald-800 hover:underline font-semibold pt-0.5 active:scale-[0.98]"
          >
            <span>{careerRecommendation.cta}</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </article>
      </section>

      {/* Middle Row: Grafik Perkembangan Hasil Tes + Riwayat Aktivitas Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Grafik Perkembangan Hasil Tes */}
        <section
          aria-labelledby="chart-progress-title"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 flex flex-col gap-4 shadow-xs"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                id="chart-progress-title"
                className="font-title text-base md:text-lg font-bold text-slate-900"
              >
                Grafik Perkembangan Hasil Tes
              </h2>
              <p className="font-body text-xs text-slate-500">
                Visualisasi dinamis berdasarkan riwayat asesmen yang telah Anda selesaikan
              </p>
            </div>
            <Link
              href="/hasil-tes"
              className="font-label text-xs text-emerald-700 hover:underline shrink-0"
            >
              Analisis Lengkap →
            </Link>
          </div>

          {chartData.length > 0 ? (
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={{ stroke: '#CBD5E1' }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const item = payload[0].payload as {
                        fullCategory: string;
                        tanggal: string;
                        skor: number;
                      };
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-3.5 py-2.5 shadow-lg text-xs">
                          <p className="font-title font-bold text-slate-900">
                            {item.fullCategory}
                          </p>
                          <p className="font-body text-slate-500 mt-0.5">
                            {item.tanggal}
                          </p>
                          <p className="font-mono font-bold text-emerald-700 mt-1">
                            Skor: {item.skor}/100
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="skor"
                    stroke="#047857"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#scoreGradient)"
                    dot={{ r: 4, fill: '#F59E0B', stroke: '#047857', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-1 min-h-56 rounded-xl bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-6 gap-3">
              <BarChart3 className="w-8 h-8 text-slate-400" aria-hidden="true" />
              <p className="font-body text-sm text-slate-600 max-w-sm">
                Grafik perkembangan akan muncul otomatis setelah Anda menyelesaikan minimal
                satu tes keterampilan.
              </p>
              <Link
                href="/tes-keterampilan"
                className="btn-gradient-primary px-4 py-2 rounded-xl text-white font-label text-xs"
              >
                Mulai Tes Pertama
              </Link>
            </div>
          )}
        </section>

        {/* Riwayat Tes & Aktivitas Terbaru */}
        <section
          aria-labelledby="history-title"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 flex flex-col gap-4 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2
                id="history-title"
                className="font-title text-base md:text-lg font-bold text-slate-900"
              >
                Riwayat Tes Terbaru
              </h2>
              <p className="font-body text-xs text-slate-500">
                Aktivitas asesmen terakhir Anda
              </p>
            </div>
            <Link
              href="/tes-keterampilan"
              className="font-label text-xs text-emerald-700 hover:underline"
            >
              Semua Tes
            </Link>
          </div>

          {testHistory.length > 0 ? (
            <div className="flex flex-col gap-3 flex-1">
              {testHistory.slice(0, 4).map((attempt) => (
                <Link
                  key={attempt.id}
                  href="/hasil-tes"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-emerald-50/50 hover:border-emerald-200 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-sm font-semibold text-slate-900 truncate">
                        {attempt.categoryTitle}
                      </p>
                      <p className="font-body text-xs text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{attempt.completedAt}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums block">
                      {attempt.totalScore}/100
                    </span>
                    <span className="font-label text-[11px] text-slate-500">
                      {attempt.masteryLevel}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={ClipboardCheck}
              title="Belum ada riwayat tes"
              description="Selesaikan tes keterampilan pertama Anda untuk melihat riwayat dan perkembangan skor."
              ctaLabel="Mulai Tes Skill"
              ctaHref="/tes-keterampilan"
            />
          )}
        </section>
      </div>

      {/* Rekomendasi Fitur Berdasarkan Aktivitas Pengguna */}
      <section aria-labelledby="feature-rec-title" className="flex flex-col gap-3">
        <h2
          id="feature-rec-title"
          className="font-title text-base md:text-lg font-bold text-slate-900"
        >
          Langkah &amp; Fitur yang Disarankan untuk Anda
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/tes-keterampilan"
            className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-title text-sm font-bold text-slate-900">
                Asesmen Kategori Lainnya
              </h3>
              <p className="font-body text-xs text-slate-600 mt-1">
                Masih ada {Math.max(0, ASSESSMENT_CATEGORIES.length - uniqueCompletedCategories)}{' '}
                kategori tes yang belum Anda coba.
              </p>
            </div>
          </Link>

          <Link
            href="/rekomendasi-pekerjaan"
            className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-title text-sm font-bold text-slate-900">
                Cek Kecocokan Lowongan
              </h3>
              <p className="font-body text-xs text-slate-600 mt-1">
                Lihat {topMatches.length} posisi kerja dengan skor kecocokan tertinggi
                untuk profil Anda.
              </p>
            </div>
          </Link>

          <Link
            href="/tren-pasar-kerja"
            className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-title text-sm font-bold text-slate-900">
                Pantau Tren Pasar Kerja BPS
              </h3>
              <p className="font-body text-xs text-slate-600 mt-1">
                Pelajari sektor penyerap tenaga kerja terbaru di Lampung dan Nasional.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Bottom 2-Column Workspace: Top Jobs + Gap Trainings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Rekomendasi Pekerjaan Teratas */}
        <section
          aria-labelledby="top-jobs-title"
          className="lg:col-span-7 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <h2
              id="top-jobs-title"
              className="font-title text-base md:text-lg font-bold text-slate-900"
            >
              Rekomendasi Pekerjaan Teratas
            </h2>
            <Link
              href="/rekomendasi-pekerjaan"
              className="font-label text-xs text-emerald-700 hover:underline"
            >
              Lihat Semua →
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {topMatches.map((match) => (
              <Link
                key={match.job.id}
                href={`/detail-lowongan/${match.job.id}`}
                className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center font-headline text-sm font-bold shrink-0">
                      {match.job.companyInitials}
                    </div>
                    <div>
                      <h3 className="font-title text-sm md:text-base font-bold text-slate-900">
                        {match.job.title}
                      </h3>
                      <p className="font-body text-xs text-slate-500">
                        {match.job.company} • {match.job.location}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-label text-xs font-semibold shrink-0">
                    {match.score}% Cocok
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-label text-[11px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                    {match.job.employmentType}
                  </span>
                  <span className="font-label text-[11px] bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full">
                    Min. {match.job.educationMin}
                  </span>
                  {match.job.noExperienceOk && (
                    <span className="font-label text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                      Tanpa Pengalaman
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Pelatihan Penutup Skill Gap */}
        <section
          aria-labelledby="training-rec-title"
          className="lg:col-span-5 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <h2
              id="training-rec-title"
              className="font-title text-base md:text-lg font-bold text-slate-900"
            >
              Pelatihan Tersedia
            </h2>
            <Link
              href="/pelatihan"
              className="font-label text-xs text-emerald-700 hover:underline"
            >
              Semua Program →
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {suggestedTrainings.map((item) => (
              <Link
                key={item.id}
                href="/pelatihan"
                className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-4 flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-sm font-bold text-slate-900 truncate">
                      {item.title}
                    </h3>
                    <span className="font-label text-[11px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full shrink-0">
                      {item.costType}
                    </span>
                  </div>
                  <p className="font-body text-xs text-slate-500 mt-0.5 truncate">
                    {item.organizer} • {item.format}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </MobileShell>
  );
}

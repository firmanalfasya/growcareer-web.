'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Grid2X2,
  Timer,
  X,
} from 'lucide-react';
import { ASSESSMENT_CATEGORIES } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';
import { AssessmentCategoryId, Question } from '@/types';
import { BrandLogo } from '@/components/BrandLogo';

function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const CATEGORY_ACCENT: Record<AssessmentCategoryId, string> = {
  digital: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  technical: 'bg-amber-50 text-amber-800 border-amber-200',
  communication: 'bg-teal-50 text-teal-800 border-teal-200',
  analytical: 'bg-emerald-100/80 text-emerald-900 border-emerald-300',
  leadership: 'bg-amber-100/80 text-amber-900 border-amber-300',
  entrepreneurship: 'bg-lime-50 text-emerald-800 border-lime-300',
};

export default function PengerjaanTesPage() {
  const router = useRouter();
  const {
    hydrated,
    questions,
    activeTestSession,
    startAssessment,
    saveTestAnswer,
    setTestQuestionIndex,
    tickTestTimer,
    abandonActiveTest,
    submitActiveTest,
  } = useApp();

  const [navOpen, setNavOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (!activeTestSession) {
      startAssessment('technical', true);
    }
  }, [hydrated, activeTestSession, startAssessment]);

  useEffect(() => {
    if (!activeTestSession) return;
    const timer = window.setInterval(() => {
      tickTestTimer();
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTestSession, tickTestTimer]);

  useEffect(() => {
    if (activeTestSession && activeTestSession.remainingSeconds === 0) {
      const attempt = submitActiveTest();
      if (attempt) {
        router.push('/hasil-tes');
      }
    }
  }, [activeTestSession, submitActiveTest, router]);

  const sessionQuestions = useMemo(() => {
    if (!activeTestSession) return [];
    return activeTestSession.questionIds
      .map((id) => questions.find((q) => q.id === id))
      .filter((q): q is Question => Boolean(q));
  }, [activeTestSession, questions]);

  if (!activeTestSession || sessionQuestions.length === 0) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-3 bg-[#F7FAF8] p-6">
        <BrandLogo href="" size="lg" showText={false} />
        <p className="font-body text-body-md text-slate-600">
          Memuat lembar soal asesmen...
        </p>
      </div>
    );
  }

  const category = ASSESSMENT_CATEGORIES.find(
    (c) => c.id === activeTestSession.categoryId
  );
  const currentIdx = activeTestSession.currentIndex;
  const currentQuestion = sessionQuestions[currentIdx] ?? sessionQuestions[0];
  const totalQuestions = sessionQuestions.length;
  const answeredCount = Object.keys(activeTestSession.answers).length;
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);
  const selectedKey = activeTestSession.answers[currentQuestion.id];
  const categoryBadgeClass =
    CATEGORY_ACCENT[activeTestSession.categoryId] ||
    'bg-emerald-50 text-emerald-800 border-emerald-200';

  const handleFinish = () => {
    setConfirmFinishOpen(false);
    const attempt = submitActiveTest();
    if (attempt) {
      router.push('/hasil-tes');
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7FAF8] bg-ambient-mesh">
      {/* Top Exam Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              aria-label="Keluar atau jeda tes"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="hidden sm:block">
              <BrandLogo href="" size="sm" showText={false} />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-title text-sm md:text-base font-bold text-slate-900 truncate">
                  {category?.title || 'Asesmen Keterampilan'}
                </h1>
                <span
                  className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full border font-label text-[11px] ${categoryBadgeClass}`}
                >
                  {category?.durationMinutes || 15} Menit
                </span>
              </div>
              <span className="font-body text-xs text-emerald-700 inline-flex items-center gap-1">
                <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                Tersimpan otomatis ({activeTestSession.lastSavedAt})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setNavOpen((prev) => !prev)}
              aria-label="Daftar nomor soal"
              className="lg:hidden inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50 font-label text-xs"
            >
              <Grid2X2 className="w-4 h-4" />
              <span>
                {currentIdx + 1}/{totalQuestions}
              </span>
            </button>

            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-mono text-sm font-semibold tabular-nums ${
                activeTestSession.remainingSeconds < 120
                  ? 'bg-amber-50 border-amber-300 text-amber-800 animate-pulse'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              <Timer className="w-4 h-4" aria-hidden="true" />
              <span>{formatCountdown(activeTestSession.remainingSeconds)}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Question Area */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Progress Card */}
          <section
            aria-label="Progres Pengerjaan Soal"
            className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 shadow-xs flex flex-col gap-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-label text-sm font-semibold text-slate-900 tabular-nums">
                  Soal {currentIdx + 1} dari {totalQuestions}
                </span>
                <span className="text-slate-300">•</span>
                <span className="font-body text-xs text-slate-500 tabular-nums">
                  {answeredCount} terjawab, {unansweredCount} belum dijawab
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full tabular-nums">
                {progressPct}% Selesai
              </span>
            </div>
            <div
              className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-gradient-to-r from-emerald-600 to-amber-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
          </section>

          {/* Mobile Question Navigator Drawer */}
          {navOpen && (
            <section className="lg:hidden bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-sm font-semibold text-slate-900">
                  Navigasi Nomor Soal
                </span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  className="text-xs font-label text-slate-500 hover:text-slate-800"
                >
                  Tutup
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
                {sessionQuestions.map((q, idx) => {
                  const isAnswered = Boolean(activeTestSession.answers[q.id]);
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setTestQuestionIndex(idx);
                        setNavOpen(false);
                      }}
                      className={`h-10 rounded-xl font-mono text-sm font-semibold border transition-all ${
                        isCurrent
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                          : isAnswered
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Modern Question Card */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col gap-6">
            {/* Question Header Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-xl bg-emerald-700 text-white font-mono text-xs font-bold tracking-wide">
                  SOAL {String(currentIdx + 1).padStart(2, '0')}
                </span>
                <span className="font-label text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                  {currentQuestion.skillTopic}
                </span>
              </div>
              <span className="font-label text-xs bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">
                Tingkat: {currentQuestion.difficulty}
              </span>
            </div>

            {/* Question Text */}
            <p className="font-body text-base md:text-lg text-slate-900 leading-relaxed text-pretty">
              {currentQuestion.text}
            </p>

            {/* Interactive Answer Options */}
            <fieldset className="flex flex-col gap-3">
              <legend className="sr-only">Pilihan Jawaban</legend>

              {currentQuestion.options.map((opt) => {
                const isSelected = selectedKey === opt.key;
                return (
                  <label
                    key={opt.key}
                    className={`group relative flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? 'border-2 border-emerald-600 bg-emerald-50/70 shadow-sm'
                        : 'border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/30 hover:shadow-xs'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={opt.key}
                      checked={isSelected}
                      onChange={() => saveTestAnswer(currentQuestion.id, opt.key)}
                      className="sr-only"
                    />
                    <span
                      className={`w-9 h-9 rounded-lg font-mono text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-100 text-slate-700 group-hover:bg-amber-100 group-hover:text-amber-900'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span
                      className={`flex-1 font-body text-sm md:text-base leading-snug ${
                        isSelected ? 'text-emerald-950 font-medium' : 'text-slate-700'
                      }`}
                    >
                      {opt.text}
                    </span>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </label>
                );
              })}
            </fieldset>
          </section>

          {/* Bottom Navigation Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setTestQuestionIndex(currentIdx - 1)}
              className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-800 px-5 py-3 rounded-xl font-label text-label-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {currentIdx < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => setTestQuestionIndex(currentIdx + 1)}
                className="btn-gradient-primary inline-flex items-center justify-center gap-2 text-white px-6 py-3 rounded-xl font-label text-label-md shadow-sm"
              >
                <span>Selanjutnya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmFinishOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-6 py-3 rounded-xl font-label text-label-md font-semibold shadow-sm transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Selesaikan Tes</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Landscape Question Navigator Sidebar */}
        <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-2xl p-6 flex-col gap-5 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="font-title text-base font-bold text-slate-900">
                Navigasi Nomor Soal
              </h2>
              <p className="font-body text-xs text-slate-500">
                Klik nomor untuk berpindah soal
              </p>
            </div>
            <span className="font-mono text-xs font-semibold bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2.5">
            {sessionQuestions.map((q, idx) => {
              const isAnswered = Boolean(activeTestSession.answers[q.id]);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setTestQuestionIndex(idx)}
                  aria-label={`Soal ${idx + 1}${isAnswered ? ', sudah dijawab' : ''}`}
                  className={`h-10 rounded-xl font-mono text-sm font-semibold border transition-all ${
                    isCurrent
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm ring-2 ring-emerald-200'
                      : isAnswered
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-800'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-700 inline-block" />
              Aktif
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-100 border border-emerald-400 inline-block" />
              Terjawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" />
              Belum
            </span>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setConfirmFinishOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 px-4 py-3 rounded-xl font-label text-label-md font-semibold transition-colors shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Selesaikan Tes</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmExitOpen(true)}
              className="w-full py-2.5 rounded-xl border border-slate-200 font-label text-xs text-slate-600 hover:text-emerald-800 hover:border-emerald-300 transition-colors"
            >
              Jeda / Keluar Sementara
            </button>
          </div>
        </aside>
      </main>

      {/* Confirm Finish Modal */}
      {confirmFinishOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-finish-title"
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="confirm-finish-title"
                  className="font-headline text-lg font-bold text-slate-900"
                >
                  Konfirmasi Selesaikan Tes
                </h2>
                <p className="font-body text-sm text-slate-600 mt-1">
                  Anda telah menjawab{' '}
                  <strong className="text-emerald-700">
                    {answeredCount} dari {totalQuestions}
                  </strong>{' '}
                  soal.{' '}
                  {unansweredCount > 0
                    ? `Masih ada ${unansweredCount} soal yang belum dijawab.`
                    : 'Semua soal sudah terjawab.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmFinishOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 font-label text-sm text-slate-700 hover:bg-slate-50"
              >
                Periksa Kembali
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="btn-gradient-primary px-5 py-2.5 rounded-xl font-label text-sm text-white shadow-sm"
              >
                Ya, Kumpulkan &amp; Lihat Hasil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Exit Modal */}
      {confirmExitOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 shadow-2xl">
            <h2 className="font-headline text-lg font-bold text-slate-900">
              Jeda atau Keluar Tes?
            </h2>
            <p className="font-body text-sm text-slate-600">
              Jawaban Anda sudah tersimpan otomatis. Anda bisa menyimpan sesi untuk
              dilanjutkan nanti atau mengakhiri tes sekarang.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmExitOpen(false);
                  router.push('/tes-keterampilan');
                }}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 rounded-xl font-label text-sm transition-colors"
              >
                Simpan &amp; Lanjutkan Nanti
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="w-full bg-amber-100 hover:bg-amber-200 text-amber-900 py-2.5 rounded-xl font-label text-sm transition-colors"
              >
                Kumpulkan Jawaban Sekarang
              </button>
              <button
                type="button"
                onClick={() => {
                  abandonActiveTest();
                  router.push('/tes-keterampilan');
                }}
                className="w-full bg-red-50 hover:bg-red-100 text-red-700 py-2.5 rounded-xl font-label text-sm transition-colors"
              >
                Batalkan Sesi Tes
              </button>
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="w-full py-2 font-label text-xs text-slate-500 hover:text-slate-800"
              >
                Kembali Mengerjakan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

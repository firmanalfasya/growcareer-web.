'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Flag,
  GraduationCap,
  History,
  MapPin,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { useApp } from '@/lib/AppContext';
import { matchJobToUser } from '@/lib/matching';

interface JobDetailClientProps {
  jobId?: string;
}

const REPORT_REASONS = [
  'Dugaan penipuan / meminta biaya rekrutmen',
  'Lowongan sudah tutup / kedaluwarsa',
  'Informasi lokasi atau syarat tidak sesuai',
  'Tautan pendaftaran sumber rusak',
  'Lainnya',
];

export function JobDetailClient({ jobId }: JobDetailClientProps) {
  const router = useRouter();
  const {
    jobs,
    user,
    testHistory,
    savedJobIds,
    toggleSaveJob,
    recordApplicationClick,
    submitJobReport,
    showToast,
  } = useApp();

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportDetail, setReportDetail] = useState('');

  const job = useMemo(() => {
    if (jobId) {
      return jobs.find((j) => j.id === jobId) ?? jobs[0];
    }
    return jobs[0];
  }, [jobs, jobId]);

  const match = useMemo(
    () => (job ? matchJobToUser(job, user, testHistory) : null),
    [job, user, testHistory]
  );

  if (!job || !match) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center p-gutter-lg gap-gutter-md">
        <p className="font-title text-title-md text-light-on-surface">
          Lowongan tidak ditemukan
        </p>
        <Link
          href="/cari-lowongan"
          className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
        >
          Kembali ke Cari Lowongan
        </Link>
      </div>
    );
  }

  const isSaved = savedJobIds.includes(job.id);

  const handleApplyAtSource = () => {
    recordApplicationClick(job.id);
    showToast(`Membuka tautan resmi ${job.sourceName}...`, 'info');
    window.open(job.sourceUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitJobReport(job.id, reportReason, reportDetail);
    setReportDetail('');
    setReportOpen(false);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface">
      <AppHeader title="Detail Lowongan" activeNav="lowongan" />

      <main className="flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Back Breadcrumb */}
        <div>
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-gutter-xs text-light-primary font-label text-label-md hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Daftar Lowongan</span>
          </button>
        </div>

        {/* Landscape 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Main Column */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            {/* Position & Company Header Card */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-14 h-14 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center font-headline text-title-lg shrink-0">
                  {job.companyInitials}
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-light-on-surface text-balance">
                    {job.title}
                  </h2>
                  <p className="font-title text-title-md text-light-primary">
                    {job.company}
                  </p>
                  <p className="font-body text-body-md text-light-outline">
                    {job.location} • {job.employmentType} • {job.salaryRange}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-gutter-sm">
                <span className="font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  {match.category} ({match.score}%)
                </span>
                {job.noExperienceOk && (
                  <span className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-gutter-md py-gutter-xs rounded-full">
                    Menerima Tanpa Pengalaman
                  </span>
                )}
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                {job.summary}
              </p>
            </section>

            {/* Kualifikasi Pendidikan & Umum */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-md text-light-on-surface">
                Kualifikasi Pendidikan &amp; Umum
              </h3>
              <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
                {job.qualifications.map((item, idx) => {
                  const Icon =
                    idx === 0 ? GraduationCap : idx === 1 ? History : MapPin;
                  return (
                    <li key={item} className="flex items-start gap-gutter-sm">
                      <Icon
                        className="w-4 h-4 text-light-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-md">{item}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Skill Match & Skill Gap Side-by-Side on Landscape */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Keterampilan yang Dibutuhkan
                </h3>
                <p className="font-body text-body-sm text-light-outline">
                  Hijau toska menandakan sudah kamu kuasai; oranye menandakan perlu
                  ditingkatkan.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-xs">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-secondary">
                    Sudah Dikuasai ({match.matchedSkills.length})
                  </span>
                  {match.matchedSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-gutter-sm">
                      {match.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="font-label text-label-md bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="font-body text-body-sm text-light-outline">
                      Belum ada keterampilan yang cocok di profil Anda.
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-tertiary">
                    Masih Kurang / Skill Gap ({match.skillGaps.length})
                  </span>
                  {match.skillGaps.length > 0 ? (
                    <div className="flex flex-wrap gap-gutter-sm">
                      {match.skillGaps.map((gap) => (
                        <Link
                          key={gap}
                          href="/pelatihan"
                          className="font-label text-label-md bg-light-tertiary-container text-light-on-tertiary-container px-gutter-md py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs hover:opacity-90"
                        >
                          <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                          {gap}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="font-body text-body-sm text-light-secondary">
                      Semua keterampilan utama sudah Anda kuasai!
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Sticky Sidebar: Actions & Official Source */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-md text-light-on-surface">
                Aksi Lamaran &amp; Sumber Resmi
              </h3>

              <button
                type="button"
                onClick={handleApplyAtSource}
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Lamar di Sumber</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSaveJob(job.id)}
                className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-low border border-light-outline-variant text-light-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-primary-container"
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Tersimpan di Profil' : 'Simpan Lowongan'}</span>
              </button>

              <dl className="pt-gutter-md border-t border-light-surface-variant flex flex-col gap-gutter-sm text-body-sm">
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-outline">Sumber Resmi</dt>
                  <dd className="font-label text-light-on-surface">{job.sourceName}</dd>
                </div>
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-outline">Diambil Pada</dt>
                  <dd className="text-light-on-surface">{job.fetchedAt}</dd>
                </div>
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-outline">Batas Pendaftaran</dt>
                  <dd className="font-mono text-light-primary">{job.deadline}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setReportOpen(true)}
                className="pt-gutter-sm border-t border-light-surface-variant inline-flex items-center justify-center gap-gutter-xs text-light-tertiary font-label text-label-sm hover:underline"
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Laporkan Lowongan Mencurigakan</span>
              </button>
            </section>
          </aside>
        </div>
      </main>

      {/* Modal Laporkan Lowongan */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-end sm:items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <div className="flex items-center justify-between">
              <h2
                id="report-modal-title"
                className="font-headline text-headline-md-mobile text-light-on-surface"
              >
                Laporkan Lowongan
              </h2>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Tutup form laporan"
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Laporan Anda akan masuk ke antrean tinjauan Admin GrowCareer untuk
              melindungi pencari kerja dari lowongan palsu.
            </p>
            <form onSubmit={handleReportSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Alasan Pelaporan
                </span>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm text-body-md"
                >
                  {REPORT_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Keterangan Tambahan
                </span>
                <textarea
                  rows={3}
                  value={reportDetail}
                  onChange={(e) => setReportDetail(e.target.value)}
                  placeholder="Jelaskan ketidaksesuaian atau indikasi penipuan yang Anda temukan..."
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm text-body-md"
                />
              </label>

              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-gutter-md py-gutter-sm rounded-md bg-light-tertiary text-light-on-tertiary font-label text-label-md"
                >
                  Kirim Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { useApp } from '@/lib/AppContext';
import { matchJobToUser } from '@/lib/matching';

export default function RekomendasiPekerjaanPage() {
  const {
    authMode,
    user,
    jobs,
    testHistory,
    dismissedJobIds,
    dismissRecommendation,
    restoreDismissedRecommendations,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<
    'Semua' | 'Kecocokan Tinggi' | 'Sedang' | 'Rendah'
  >('Semua');

  const recommendations = useMemo(() => {
    const active = jobs.filter(
      (j) =>
        j.isActive &&
        !j.isHiddenByReport &&
        !dismissedJobIds.includes(j.id)
    );
    const ranked = active
      .map((job) => matchJobToUser(job, user, testHistory))
      .sort((a, b) => b.score - a.score);

    if (categoryFilter === 'Semua') return ranked;
    return ranked.filter((r) => r.category === categoryFilter);
  }, [jobs, user, testHistory, dismissedJobIds, categoryFilter]);

  return (
    <MobileShell title="Rekomendasi Kerja" activeNav="lowongan">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Diurutkan berdasarkan kecocokan profil, domisili, dan hasil tes keterampilan
          kamu.
        </p>

        {/* Filter Kecocokan */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-1 md:pb-0 no-scrollbar shrink-0">
          {(['Semua', 'Kecocokan Tinggi', 'Sedang', 'Rendah'] as const).map(
            (level) => (
              <button
                key={level}
                type="button"
                onClick={() => setCategoryFilter(level)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${categoryFilter === level
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant'
                  }`}
              >
                {level}
              </button>
            )
          )}
        </div>
      </div>

      {authMode === 'guest' && (
        <div className="bg-light-primary-container border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-primary-container">
            Masuk akun untuk hasil rekomendasi yang dipersonalisasi sesuai jurusan &amp;
            skor tesmu.
          </p>
          <Link
            href="/login"
            className="px-gutter-sm py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
          >
            Masuk
          </Link>
        </div>
      )}

      {testHistory.length === 0 && authMode !== 'guest' && (
        <div className="bg-light-secondary-container border border-light-secondary/30 rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <Sparkles className="w-4 h-4 text-light-secondary shrink-0" />
            <p className="font-body text-body-sm text-light-on-secondary-container">
              Ikuti tes keterampilan agar skor kecocokan pekerjaan lebih presisi.
            </p>
          </div>
          <Link
            href="/tes-keterampilan"
            className="px-gutter-sm py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm shrink-0"
          >
            Mulai Tes
          </Link>
        </div>
      )}

      {recommendations.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <p className="font-title text-title-md text-light-on-surface">
            Tidak ada rekomendasi pada filter ini
          </p>
          <div className="flex flex-wrap justify-center gap-gutter-sm">
            {categoryFilter !== 'Semua' && (
              <button
                type="button"
                onClick={() => setCategoryFilter('Semua')}
                className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
              >
                Tampilkan Semua
              </button>
            )}
            {dismissedJobIds.length > 0 && (
              <button
                type="button"
                onClick={restoreDismissedRecommendations}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-md text-light-primary"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Pulihkan yang Disembunyikan</span>
              </button>
            )}
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {recommendations.map((rec) => {
            const badgeClass =
              rec.category === 'Kecocokan Tinggi'
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : rec.category === 'Sedang'
                  ? 'bg-light-primary-container text-light-on-primary-container'
                  : 'bg-light-surface-variant text-light-on-surface-variant';

            return (
              <article
                key={rec.job.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <h2 className="font-title text-title-md text-light-on-surface">
                        {rec.job.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-outline">
                        {rec.job.company} • {rec.job.location}
                      </p>
                    </div>
                    <span
                      className={`font-label text-label-sm px-gutter-md py-gutter-xs rounded-full shrink-0 ${badgeClass}`}
                    >
                      {rec.category === 'Kecocokan Tinggi'
                        ? `Tinggi (${rec.score}%)`
                        : `${rec.category} (${rec.score}%)`}
                    </span>
                  </header>

                  <ul className="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface-variant">
                    {rec.reasons.map((reason) => (
                      <li key={reason} className="flex items-center gap-gutter-xs">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-light-secondary shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-body text-body-sm">{reason}</span>
                      </li>
                    ))}
                  </ul>

                  {rec.skillGaps.length > 0 && (
                    <div className="flex flex-wrap gap-gutter-xs">
                      {rec.skillGaps.map((gap) => (
                        <Link
                          key={gap}
                          href="/pelatihan"
                          className="font-label text-label-sm bg-light-tertiary-container text-light-on-tertiary-container px-gutter-sm py-gutter-xs rounded-full hover:opacity-90"
                        >
                          Gap: {gap}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <footer className="pt-gutter-sm border-t border-light-surface-variant flex items-center justify-between gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => dismissRecommendation(rec.job.id)}
                    className="text-light-outline font-label text-label-sm hover:text-light-on-surface"
                  >
                    Tidak Relevan
                  </button>
                  <div className="flex items-center gap-gutter-sm">
                    {rec.skillGaps.length > 0 && (
                      <Link
                        href="/pelatihan"
                        className="px-gutter-sm py-gutter-sm rounded-md border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-primary-container"
                      >
                        Tutup Gap
                      </Link>
                    )}
                    <Link
                      href={`/detail-lowongan/${rec.job.id}`}
                      className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md hover:bg-light-on-primary-container"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      )}

      {dismissedJobIds.length > 0 && recommendations.length > 0 && (
        <div className="text-center">
          <button
            type="button"
            onClick={restoreDismissedRecommendations}
            className="font-label text-label-sm text-light-primary hover:underline"
          >
            Pulihkan {dismissedJobIds.length} rekomendasi yang disembunyikan
          </button>
        </div>
      )}
    </MobileShell>
  );
}

'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { useApp } from '@/lib/AppContext';
import { EducationLevel, EmploymentType } from '@/types';

export default function CariLowonganPage() {
  const { jobs, savedJobIds, toggleSaveJob } = useApp();

  const [query, setQuery] = useState('');
  const [noExpOnly, setNoExpOnly] = useState(true);
  const [locationFilter, setLocationFilter] = useState<string>('Semua');
  const [educationFilter, setEducationFilter] = useState<'Semua' | EducationLevel>('Semua');
  const [typeFilter, setTypeFilter] = useState<'Semua' | EmploymentType>('Semua');
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  const locations = useMemo(() => {
    const set = new Set(jobs.map((j) => j.location));
    return ['Semua', ...Array.from(set)];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (!job.isActive || job.isHiddenByReport) return false;
      if (noExpOnly && !job.noExperienceOk) return false;
      if (locationFilter !== 'Semua' && job.location !== locationFilter) return false;
      if (educationFilter !== 'Semua' && job.educationMin !== educationFilter)
        return false;
      if (typeFilter !== 'Semua' && job.employmentType !== typeFilter) return false;
      if (q) {
        const hay = `${job.title} ${job.company} ${job.location} ${job.requiredSkills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [jobs, query, noExpOnly, locationFilter, educationFilter, typeFilter]);

  const resetFilters = () => {
    setQuery('');
    setNoExpOnly(false);
    setLocationFilter('Semua');
    setEducationFilter('Semua');
    setTypeFilter('Semua');
  };

  return (
    <MobileShell title="Cari Lowongan" activeNav="lowongan">
      {/* Landscape Search & Filter Bar */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center">
          <label className="relative flex items-center lg:col-span-5">
            <Search
              className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari posisi, perusahaan, atau skill..."
              className="w-full bg-light-surface border border-light-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <div className="lg:col-span-7 flex items-center gap-gutter-sm overflow-x-auto pb-1 lg:pb-0 no-scrollbar flex-wrap">
            <button
              type="button"
              onClick={() => setNoExpOnly((prev) => !prev)}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${noExpOnly
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                }`}
            >
              <span>Tanpa Pengalaman</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setLocationFilter((prev) =>
                  prev === 'Bandar Lampung' ? 'Semua' : 'Bandar Lampung'
                )
              }
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${locationFilter !== 'Semua'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                }`}
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locationFilter === 'Semua' ? 'Lokasi' : locationFilter}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowFilterPanel((prev) => !prev)}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${educationFilter !== 'Semua' || showFilterPanel
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {educationFilter === 'Semua'
                  ? 'Pendidikan SMA/SMK/D3/S1'
                  : `Min. ${educationFilter}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setTypeFilter((prev) =>
                  prev === 'Semua'
                    ? 'Penuh Waktu'
                    : prev === 'Penuh Waktu'
                      ? 'Magang'
                      : prev === 'Magang'
                        ? 'Paruh Waktu'
                        : 'Semua'
                )
              }
              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${typeFilter !== 'Semua'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                }`}
            >
              <span>{typeFilter === 'Semua' ? 'Tipe Kerja' : typeFilter}</span>
            </button>
          </div>
        </div>

        {showFilterPanel && (
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">Lokasi</span>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-3 py-2 text-body-sm"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">
                Pendidikan
              </span>
              <select
                value={educationFilter}
                onChange={(e) =>
                  setEducationFilter(e.target.value as 'Semua' | EducationLevel)
                }
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-3 py-2 text-body-sm"
              >
                <option value="Semua">Semua</option>
                <option value="SMA">SMA</option>
                <option value="SMK">SMK</option>
                <option value="D3">D3</option>
                <option value="S1">S1</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">
                Tipe Kerja
              </span>
              <select
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as 'Semua' | EmploymentType)
                }
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-3 py-2 text-body-sm"
              >
                <option value="Semua">Semua</option>
                <option value="Penuh Waktu">Penuh Waktu</option>
                <option value="Paruh Waktu">Paruh Waktu</option>
                <option value="Magang">Magang</option>
                <option value="Kontrak">Kontrak</option>
              </select>
            </label>
          </div>
        )}
      </div>

      {/* Result Count & Link to Recommendations */}
      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
          Menampilkan{' '}
          <strong className="text-light-on-surface">
            {filteredJobs.length} lowongan
          </strong>{' '}
          {locationFilter === 'Semua'
            ? 'di Bandar Lampung & sekitarnya'
            : `di ${locationFilter}`}
        </p>
        <Link
          href="/rekomendasi-pekerjaan"
          className="font-label text-label-sm text-light-primary hover:underline shrink-0"
        >
          Urutkan Berdasarkan Kecocokan →
        </Link>
      </div>

      {/* Landscape Multi-Column Job Cards Grid */}
      {filteredJobs.length === 0 ? (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <p className="font-title text-title-md text-light-on-surface">
            Belum ada lowongan yang cocok dengan filter ini
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Coba longgarkan filter lokasi atau pendidikan untuk melihat peluang kerja
            lainnya di sekitar Bandar Lampung.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded-md font-label text-label-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Semua Filter</span>
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
          {filteredJobs.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            return (
              <article
                key={job.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <Link
                      href={`/detail-lowongan/${job.id}`}
                      className="flex items-start gap-gutter-md flex-1 min-w-0"
                    >
                      <div
                        className={`w-10 h-10 rounded-md flex items-center justify-center font-headline text-title-sm shrink-0 ${job.verificationStatus === 'Terverifikasi'
                            ? 'bg-light-primary-container text-light-primary'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                          }`}
                      >
                        {job.companyInitials}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-title text-title-md text-light-on-surface hover:text-light-primary">
                          {job.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {job.company}
                        </p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaveJob(job.id)}
                      aria-label={
                        isSaved
                          ? `Hapus simpanan ${job.title}`
                          : `Simpan lowongan ${job.title}`
                      }
                      className={`p-1 rounded-md transition-colors ${isSaved
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                        }`}
                    >
                      <Bookmark
                        className="w-5 h-5"
                        fill={isSaved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </header>

                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-body text-body-sm text-light-on-surface-variant inline-flex items-center gap-gutter-xs">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant px-gutter-sm py-0.5 rounded-full">
                      Min. {job.educationMin} • {job.employmentType}
                    </span>
                    {job.noExperienceOk && (
                      <span className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-gutter-sm py-0.5 rounded-full">
                        Tanpa Pengalaman
                      </span>
                    )}
                  </div>
                </div>

                <footer className="pt-gutter-sm border-t border-light-surface-variant flex items-center justify-between text-light-on-surface-variant">
                  <span className="font-body text-body-sm">{job.postedAt}</span>
                  <Link
                    href={`/detail-lowongan/${job.id}`}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    Sumber: {job.sourceName} →
                  </Link>
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </MobileShell>
  );
}

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  Flag,
  GraduationCap,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Search,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BrandLogo } from '@/components/BrandLogo';
import {
  AssessmentCategoryId,
  EducationLevel,
  EmploymentType,
  ProgramCostType,
  ProgramStatus,
  VerificationStatus,
} from '@/types';

type AdminSection =
  | 'ringkasan'
  | 'lowongan'
  | 'soal'
  | 'pelatihan'
  | 'tren'
  | 'laporan'
  | 'audit';

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    hydrated,
    authMode,
    logout,
    jobs,
    questions,
    trainings,
    reports,
    trends,
    auditLogs,
    applicationClicks,
    addJob,
    updateJobVerification,
    deleteJob,
    addQuestion,
    toggleQuestionActive,
    addTraining,
    resolveReport,
    updateTrendRate,
  } = useApp();

  const [activeSection, setActiveSection] = useState<AdminSection>('lowongan');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [jobSearch, setJobSearch] = useState('');

  useEffect(() => {
    if (hydrated && authMode !== 'admin') {
      router.replace('/admin-login');
    }
  }, [hydrated, authMode, router]);

  // Add Job modal
  const [addJobOpen, setAddJobOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('Bandar Lampung');
  const [newSource, setNewSource] = useState('Karirhub Kemnaker');
  const [newEdu, setNewEdu] = useState<EducationLevel>('SMK');
  const [newType, setNewType] = useState<EmploymentType>('Penuh Waktu');
  const [newNoExp, setNewNoExp] = useState(true);
  const [newSkillsText, setNewSkillsText] = useState('Microsoft Office, Komunikasi Tim');

  // Add Question modal
  const [addQOpen, setAddQOpen] = useState(false);
  const [qCat, setQCat] = useState<AssessmentCategoryId>('technical');
  const [qTopic, setQTopic] = useState('');
  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState<'A' | 'B' | 'C' | 'D'>('A');

  // Add Training modal
  const [addTrainOpen, setAddTrainOpen] = useState(false);
  const [trTab, setTrTab] = useState<'pelatihan' | 'pemerintah'>('pemerintah');
  const [trTitle, setTrTitle] = useState('');
  const [trOrganizer, setTrOrganizer] = useState('');
  const [trStatus, setTrStatus] = useState<ProgramStatus>('Buka');
  const [trCost, setTrCost] = useState<ProgramCostType>('Gratis');
  const [trUrl, setTrUrl] = useState('https://pelatihan.kemnaker.go.id/');

  const pendingReportsCount = reports.filter(
    (r) => r.status === 'Menunggu Tinjauan'
  ).length;
  const verifiedJobsCount = jobs.filter(
    (j) => j.verificationStatus === 'Terverifikasi'
  ).length;
  const pendingJobsCount = jobs.filter(
    (j) => j.verificationStatus === 'Menunggu Verifikasi'
  ).length;

  const filteredJobs = useMemo(() => {
    const q = jobSearch.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter((j) =>
      `${j.title} ${j.company} ${j.location} ${j.sourceName}`
        .toLowerCase()
        .includes(q)
    );
  }, [jobs, jobSearch]);

  const totalClicks = Object.values(applicationClicks).reduce((a, b) => a + b, 0);

  const handleAddJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim()) return;
    const initials = newCompany
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    addJob({
      title: newTitle.trim(),
      company: newCompany.trim(),
      companyInitials: initials || 'GC',
      location: newLocation.trim() || 'Bandar Lampung',
      employmentType: newType,
      educationMin: newEdu,
      relevantMajors: ['Umum', 'TKJ', 'Informatika', 'Administrasi'],
      noExperienceOk: newNoExp,
      salaryRange: 'Sesuai UMR Daerah',
      sourceName: newSource,
      sourceUrl: 'https://karirhub.kemnaker.go.id/',
      deadline: '31 Des 2026',
      verificationStatus: 'Menunggu Verifikasi',
      isActive: true,
      summary: `Lowongan ${newTitle.trim()} di ${newCompany.trim()} (${newLocation}).`,
      qualifications: [
        `Minimal pendidikan ${newEdu} sederajat.`,
        newNoExp
          ? 'Terbuka untuk pelamar tanpa pengalaman kerja.'
          : 'Diutamakan memiliki pengalaman terkait.',
      ],
      requiredSkills: newSkillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      recommendedCategory: 'digital',
    });

    setNewTitle('');
    setNewCompany('');
    setAddJobOpen(false);
  };

  const handleAddQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || !qTopic.trim()) return;
    addQuestion({
      categoryId: qCat,
      skillTopic: qTopic.trim(),
      text: qText.trim(),
      options: [
        { key: 'A', text: qOptA.trim() || 'Pilihan A' },
        { key: 'B', text: qOptB.trim() || 'Pilihan B' },
        { key: 'C', text: qOptC.trim() || 'Pilihan C' },
        { key: 'D', text: qOptD.trim() || 'Pilihan D' },
      ],
      correctKey: qCorrect,
      difficulty: 'Dasar',
      isActive: true,
    });
    setQTopic('');
    setQText('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setAddQOpen(false);
  };

  const handleAddTrainingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trTitle.trim() || !trOrganizer.trim()) return;
    addTraining({
      tabType: trTab,
      title: trTitle.trim(),
      organizer: trOrganizer.trim(),
      status: trStatus,
      costType: trCost,
      format: 'Daring',
      location: 'Bandar Lampung / Daring',
      difficulty: 'Dasar',
      duration: '2 Minggu',
      registrationPeriod: '1 Des – 30 Des 2026',
      isVerified: true,
      tags: ['Kompetensi Dasar'],
      description: `Program ${trTitle.trim()} oleh ${trOrganizer.trim()}.`,
      requirements: ['Lulusan SMA/SMK/D3/S1 pencari kerja pertama.'],
      officialUrl: trUrl,
      modules: [
        {
          title: 'Modul Pengantar',
          summary: 'Pengenalan kompetensi inti dan studi kasus kerja.',
        },
      ],
    });
    setTrTitle('');
    setTrOrganizer('');
    setAddTrainOpen(false);
  };

  const SIDEBAR_ITEMS: {
    key: AdminSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
      { key: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
      { key: 'lowongan', label: 'Kelola Lowongan', icon: Briefcase },
      { key: 'soal', label: 'Bank Soal Tes', icon: ClipboardList },
      { key: 'pelatihan', label: 'Pelatihan & Program', icon: GraduationCap },
      { key: 'tren', label: 'Data Tren', icon: TrendingUp },
      {
        key: 'laporan',
        label: 'Laporan Lowongan',
        icon: Flag,
        badge: pendingReportsCount,
      },
      { key: 'audit', label: 'Audit Log', icon: History },
    ];

  const sectionMeta: Record<AdminSection, { title: string; subtitle: string }> = {
    ringkasan: {
      title: 'Ringkasan Operasional',
      subtitle: 'Pantau metrik platform, kurasi konten, dan aktivitas pengguna.',
    },
    lowongan: {
      title: 'Kelola Lowongan',
      subtitle:
        'Verifikasi, perbarui, dan pantau sumber lowongan resmi yang tampil di aplikasi pengguna.',
    },
    soal: {
      title: 'Bank Soal Tes Keterampilan',
      subtitle: 'Kelola butir soal pilihan ganda berdasarkan kategori asesmen.',
    },
    pelatihan: {
      title: 'Pelatihan & Program Pemerintah',
      subtitle: 'Kurasi katalog pelatihan penutup gap dan program vokasi resmi.',
    },
    tren: {
      title: 'Data Tren Pasar Kerja (BPS)',
      subtitle: 'Perbarui statistik TPT dan sektor penyerap tenaga kerja.',
    },
    laporan: {
      title: 'Moderasi Laporan Lowongan',
      subtitle: 'Tinjau laporan indikasi penipuan atau informasi tidak valid.',
    },
    audit: {
      title: 'Audit Log Admin',
      subtitle: 'Rekam jejak seluruh perubahan data oleh tim kurasi internal.',
    },
  };

  if (!hydrated || authMode !== 'admin') {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-light-surface p-gutter-lg gap-gutter-md text-center">
        <p className="font-title text-title-md text-light-on-surface">
          Memeriksa otorisasi Admin Internal...
        </p>
        <Link
          href="/admin-login"
          className="px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
        >
          Masuk ke Login Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex bg-light-surface">
      {/* Persistent Desktop Left Sidebar */}
      <aside
        className={`${mobileMenuOpen ? 'fixed inset-y-0 left-0 z-40 flex' : 'hidden lg:flex'
          } w-64 shrink-0 min-h-dvh bg-light-primary text-light-on-primary flex-col justify-between p-gutter-lg`}
      >
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center justify-between px-gutter-sm">
            <BrandLogo href="/" size="sm" inverted subtitle="Career & LMS Platform" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden text-light-inverse-primary"
              aria-label="Tutup sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Menu Admin" className="flex flex-col gap-gutter-xs">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.key);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-gutter-md py-gutter-sm rounded-md transition-colors ${isActive
                      ? 'bg-light-surface-container-lowest text-light-primary'
                      : 'text-light-inverse-primary hover:bg-light-on-primary/10'
                    }`}
                >
                  <span className="flex items-center gap-gutter-md">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-lg">{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="font-mono text-label-sm bg-light-tertiary text-light-on-tertiary px-gutter-sm py-0.5 rounded-full tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-gutter-lg border-t border-light-on-primary/20 flex flex-col gap-gutter-md">
          <Link
            href="/beranda"
            className="px-gutter-md py-gutter-sm rounded-md bg-light-on-primary/10 text-light-on-primary font-label text-label-sm text-center hover:bg-light-on-primary/20"
          >
            ← Buka Aplikasi Pengguna
          </Link>
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center font-label text-label-md shrink-0">
                AD
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-light-on-primary">
                  Admin Kurasi
                </span>
                <span className="font-body text-body-sm text-light-inverse-primary truncate">
                  GCadmin.email.com
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push('/admin-login');
              }}
              aria-label="Keluar Admin"
              title="Keluar Admin"
              className="p-2 rounded-md text-light-inverse-primary hover:bg-light-on-primary/10 shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Desktop Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-lg lg:px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu admin"
              className="lg:hidden p-2 rounded-md bg-light-surface-container-low text-light-primary"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {sectionMeta[activeSection].title}
              </h1>
              <p className="font-body text-body-sm lg:text-body-md text-light-outline">
                {sectionMeta[activeSection].subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {activeSection === 'lowongan' && (
              <button
                type="button"
                onClick={() => setAddJobOpen(true)}
                className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Tambah Lowongan</span>
              </button>
            )}
            {activeSection === 'soal' && (
              <button
                type="button"
                onClick={() => setAddQOpen(true)}
                className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Tambah Soal</span>
              </button>
            )}
            {activeSection === 'pelatihan' && (
              <button
                type="button"
                onClick={() => setAddTrainOpen(true)}
                className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Tambah Program</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xl">
          {/* Summary Metric Cards */}
          <section
            aria-label="Statistik Ringkas"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg"
          >
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-outline">
                Total Lowongan Aktif
              </span>
              <span className="font-mono text-display-lg text-light-primary tabular-nums">
                {jobs.length}
              </span>
              <span className="font-body text-body-sm text-light-secondary">
                +{totalClicks} klik lamar pengguna
              </span>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-outline">
                Terverifikasi Resmi
              </span>
              <span className="font-mono text-display-lg text-light-secondary tabular-nums">
                {verifiedJobsCount}
              </span>
              <span className="font-body text-body-sm text-light-outline tabular-nums">
                {Math.round((verifiedJobsCount / Math.max(1, jobs.length)) * 100)}%
                dari total
              </span>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-outline">
                Menunggu Verifikasi
              </span>
              <span className="font-mono text-display-lg text-light-tertiary tabular-nums">
                {pendingJobsCount}
              </span>
              <span className="font-body text-body-sm text-light-outline">
                Perlu kurasi manual
              </span>
            </article>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-outline">
                Laporan Lowongan
              </span>
              <span className="font-mono text-display-lg text-light-error tabular-nums">
                {pendingReportsCount}
              </span>
              <span className="font-body text-body-sm text-light-outline">
                Laporan pengguna aktif
              </span>
            </article>
          </section>

          {/* RINGKASAN */}
          {activeSection === 'ringkasan' && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Kesehatan Konten Platform
                </h2>
                <ul className="divide-y divide-light-surface-variant text-body-md">
                  <li className="py-2 flex justify-between">
                    <span>Bank Soal Aktif</span>
                    <strong className="font-mono">
                      {questions.filter((q) => q.isActive).length} butir
                    </strong>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span>Pelatihan &amp; Program Pemerintah</span>
                    <strong className="font-mono">{trainings.length} program</strong>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span>Dataset Tren BPS Tersimpan</span>
                    <strong className="font-mono">{trends.length} periode</strong>
                  </li>
                  <li className="py-2 flex justify-between">
                    <span>Total Aktivitas Audit Log</span>
                    <strong className="font-mono">{auditLogs.length} entri</strong>
                  </li>
                </ul>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Aktivitas Audit Terbaru
                </h2>
                <ul className="divide-y divide-light-surface-variant">
                  {auditLogs.slice(0, 4).map((log) => (
                    <li key={log.id} className="py-2">
                      <p className="font-title text-title-sm text-light-on-surface">
                        {log.action} • {log.entity}
                      </p>
                      <p className="font-body text-body-sm text-light-outline">
                        {log.targetName} — {log.timestamp}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* KELOLA LOWONGAN */}
          {activeSection === 'lowongan' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col">
              <div className="p-gutter-lg border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Daftar Manajemen Lowongan
                </h2>
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 absolute left-3 text-light-outline pointer-events-none" />
                  <input
                    type="search"
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                    placeholder="Cari posisi atau perusahaan..."
                    className="bg-light-surface border border-light-outline-variant rounded-md pl-9 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant text-light-on-surface-variant">
                    <tr>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Posisi &amp; Perusahaan
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Lokasi
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Sumber Resmi
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Status Verifikasi
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md text-right">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-surface-variant">
                    {filteredJobs.map((job) => {
                      const isVerified =
                        job.verificationStatus === 'Terverifikasi';
                      const nextStatus: VerificationStatus = isVerified
                        ? 'Menunggu Verifikasi'
                        : 'Terverifikasi';
                      return (
                        <tr key={job.id} className="hover:bg-light-surface">
                          <td className="px-gutter-lg py-gutter-md">
                            <div className="font-title text-title-sm text-light-on-surface">
                              {job.title}
                            </div>
                            <div className="font-body text-body-sm text-light-outline">
                              {job.company}
                            </div>
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface-variant">
                            {job.location}
                          </td>
                          <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface-variant">
                            {job.sourceName}
                          </td>
                          <td className="px-gutter-lg py-gutter-md">
                            <button
                              type="button"
                              onClick={() =>
                                updateJobVerification(job.id, nextStatus)
                              }
                              title="Klik untuk mengubah status verifikasi"
                              className={`font-label text-label-sm px-gutter-md py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs ${isVerified
                                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                                  : 'bg-light-tertiary-container text-light-on-tertiary-container'
                                }`}
                            >
                              {isVerified ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" />
                              )}
                              <span>{job.verificationStatus}</span>
                            </button>
                          </td>
                          <td className="px-gutter-lg py-gutter-md text-right">
                            <div className="inline-flex items-center gap-gutter-xs">
                              <button
                                type="button"
                                onClick={() =>
                                  updateJobVerification(job.id, nextStatus)
                                }
                                aria-label={`Ubah status verifikasi ${job.title}`}
                                title="Toggle status verifikasi"
                                className="p-gutter-sm rounded-md text-light-primary hover:bg-light-primary-container"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteJob(job.id)}
                                aria-label={`Hapus ${job.title}`}
                                className="p-gutter-sm rounded-md text-light-error hover:bg-light-error-container"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* BANK SOAL TES */}
          {activeSection === 'soal' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-gutter-lg border-b border-light-outline-variant">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Daftar Bank Soal ({questions.length} Soal)
                </h2>
              </div>
              <div className="divide-y divide-light-surface-variant">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-gutter-xs flex-wrap">
                        <span className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-2 py-0.5 rounded-full uppercase">
                          {q.categoryId}
                        </span>
                        <span className="font-label text-label-sm text-light-secondary">
                          {q.skillTopic}
                        </span>
                        <span className="font-body text-body-sm text-light-outline">
                          • Kunci: {q.correctKey}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface">
                        {q.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleQuestionActive(q.id)}
                      className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm shrink-0 ${q.isActive
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-surface-variant text-light-on-surface-variant'
                        }`}
                    >
                      {q.isActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PELATIHAN & PROGRAM */}
          {activeSection === 'pelatihan' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-gutter-lg border-b border-light-outline-variant">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Katalog Pelatihan &amp; Program Pemerintah ({trainings.length})
                </h2>
              </div>
              <div className="divide-y divide-light-surface-variant">
                {trainings.map((tr) => (
                  <div
                    key={tr.id}
                    className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div>
                      <span className="font-label text-label-sm text-light-primary">
                        {tr.tabType === 'pemerintah'
                          ? 'Program Pemerintah'
                          : 'Pelatihan Kompetensi'}{' '}
                        • {tr.organizer}
                      </span>
                      <p className="font-title text-title-md text-light-on-surface">
                        {tr.title}
                      </p>
                      <p className="font-body text-body-sm text-light-outline">
                        Status: {tr.status} • Biaya: {tr.costType} • Diverifikasi:{' '}
                        {tr.verifiedAt}
                      </p>
                    </div>
                    <a
                      href={tr.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-label-sm text-light-primary hover:underline shrink-0"
                    >
                      Tautan Resmi →
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* DATA TREN */}
          {activeSection === 'tren' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-gutter-lg border-b border-light-outline-variant">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Manajemen Data Tren BPS
                </h2>
              </div>
              <div className="divide-y divide-light-surface-variant">
                {trends.map((tr) => (
                  <div
                    key={tr.id}
                    className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-title text-title-md text-light-on-surface">
                        {tr.region} — {tr.periodLabel}
                      </span>
                      <span className="font-mono text-mono-md text-light-primary">
                        TPT: {tr.tptRate.toFixed(2)}% ({tr.tptDelta})
                      </span>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {tr.tptNarrative}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateTrendRate(
                          tr.id,
                          Number((tr.tptRate - 0.05).toFixed(2)),
                          tr.tptNarrative
                        )
                      }
                      className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-primary-container shrink-0"
                    >
                      Mutakhirkan (-0.05%)
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* LAPORAN LOWONGAN */}
          {activeSection === 'laporan' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-gutter-lg border-b border-light-outline-variant">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Antrean Moderasi Laporan ({reports.length})
                </h2>
              </div>
              <div className="divide-y divide-light-surface-variant">
                {reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="font-title text-title-md text-light-on-surface">
                          {rep.jobTitle}
                        </span>
                        <span
                          className={`font-label text-label-sm px-2 py-0.5 rounded-full ${rep.status === 'Menunggu Tinjauan'
                              ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                              : 'bg-light-secondary-container text-light-on-secondary-container'
                            }`}
                        >
                          {rep.status}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-outline">
                        {rep.company} • Dilaporkan oleh {rep.reporterName} (
                        {rep.createdAt})
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        Alasan: <strong>{rep.reason}</strong> — {rep.detail}
                      </p>
                    </div>
                    {rep.status === 'Menunggu Tinjauan' && (
                      <div className="flex items-center gap-gutter-sm shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            resolveReport(rep.id, 'Ditindaklanjuti', true)
                          }
                          className="px-gutter-md py-gutter-sm rounded-md bg-light-error text-light-on-error font-label text-label-sm"
                        >
                          Sembunyikan Lowongan
                        </button>
                        <button
                          type="button"
                          onClick={() => resolveReport(rep.id, 'Ditolak', false)}
                          className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-sm"
                        >
                          Tandai Aman
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* AUDIT LOG */}
          {activeSection === 'audit' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-gutter-lg border-b border-light-outline-variant">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Audit Log Perubahan Data ({auditLogs.length})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant text-light-on-surface-variant">
                    <tr>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Waktu
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Admin
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Aksi
                      </th>
                      <th className="px-gutter-lg py-gutter-md font-label text-label-md">
                        Entitas &amp; Target
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-surface-variant">
                    {auditLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="px-gutter-lg py-gutter-md font-mono text-body-sm text-light-outline whitespace-nowrap">
                          {log.timestamp}
                        </td>
                        <td className="px-gutter-lg py-gutter-md font-body text-body-md">
                          {log.adminName}
                        </td>
                        <td className="px-gutter-lg py-gutter-md font-label text-label-sm text-light-primary">
                          {log.action}
                        </td>
                        <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface-variant">
                          [{log.entity}] {log.targetName}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Modal Tambah Lowongan */}
      {addJobOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md max-h-[90dvh] overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
                Tambah Lowongan Baru
              </h2>
              <button
                type="button"
                onClick={() => setAddJobOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddJobSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Posisi / Jabatan</span>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Contoh: Junior IT Helpdesk"
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Nama Perusahaan</span>
                <input
                  type="text"
                  required
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="Contoh: PT Sai Bumi Teknologi"
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Lokasi</span>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Sumber Resmi</span>
                  <select
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="Karirhub Kemnaker">Karirhub Kemnaker</option>
                    <option value="Disnaker Lampung">Disnaker Lampung</option>
                    <option value="Situs Resmi Perusahaan">
                      Situs Resmi Perusahaan
                    </option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Min. Pendidikan</span>
                  <select
                    value={newEdu}
                    onChange={(e) => setNewEdu(e.target.value as EducationLevel)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="SMA">SMA</option>
                    <option value="SMK">SMK</option>
                    <option value="D3">D3</option>
                    <option value="S1">S1</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Tipe Kerja</span>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as EmploymentType)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="Penuh Waktu">Penuh Waktu</option>
                    <option value="Paruh Waktu">Paruh Waktu</option>
                    <option value="Magang">Magang</option>
                    <option value="Kontrak">Kontrak</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">
                  Keterampilan Dibutuhkan (pisahkan dengan koma)
                </span>
                <input
                  type="text"
                  value={newSkillsText}
                  onChange={(e) => setNewSkillsText(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newNoExp}
                  onChange={(e) => setNewNoExp(e.target.checked)}
                />
                <span className="font-body text-body-sm">
                  Menerima pelamar tanpa pengalaman kerja
                </span>
              </label>

              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setAddJobOpen(false)}
                  className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Simpan Lowongan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Soal */}
      {addQOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md max-h-[90dvh] overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
                Tambah Soal Tes Baru
              </h2>
              <button
                type="button"
                onClick={() => setAddQOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={handleAddQuestionSubmit}
              className="flex flex-col gap-gutter-sm"
            >
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Kategori</span>
                  <select
                    value={qCat}
                    onChange={(e) =>
                      setQCat(e.target.value as AssessmentCategoryId)
                    }
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="digital">Digital Skills</option>
                    <option value="technical">Technical Skills</option>
                    <option value="communication">Communication Skills</option>
                    <option value="analytical">Analytical Skills</option>
                    <option value="leadership">Leadership &amp; Teamwork</option>
                    <option value="entrepreneurship">Business &amp; Entrepreneurship</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Topik Skill</span>
                  <input
                    type="text"
                    required
                    value={qTopic}
                    onChange={(e) => setQTopic(e.target.value)}
                    placeholder="Jaringan LAN & TCP/IP"
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Pertanyaan</span>
                <textarea
                  rows={2}
                  required
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <input
                type="text"
                placeholder="Opsi A"
                value={qOptA}
                onChange={(e) => setQOptA(e.target.value)}
                className="border border-light-outline-variant rounded-md px-3 py-1.5 text-body-sm"
              />
              <input
                type="text"
                placeholder="Opsi B"
                value={qOptB}
                onChange={(e) => setQOptB(e.target.value)}
                className="border border-light-outline-variant rounded-md px-3 py-1.5 text-body-sm"
              />
              <input
                type="text"
                placeholder="Opsi C"
                value={qOptC}
                onChange={(e) => setQOptC(e.target.value)}
                className="border border-light-outline-variant rounded-md px-3 py-1.5 text-body-sm"
              />
              <input
                type="text"
                placeholder="Opsi D"
                value={qOptD}
                onChange={(e) => setQOptD(e.target.value)}
                className="border border-light-outline-variant rounded-md px-3 py-1.5 text-body-sm"
              />
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Kunci Jawaban</span>
                <select
                  value={qCorrect}
                  onChange={(e) =>
                    setQCorrect(e.target.value as 'A' | 'B' | 'C' | 'D')
                  }
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </label>
              <div className="flex justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setAddQOpen(false)}
                  className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Simpan Soal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Program Pelatihan */}
      {addTrainOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
                Tambah Pelatihan / Program
              </h2>
              <button
                type="button"
                onClick={() => setAddTrainOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={handleAddTrainingSubmit}
              className="flex flex-col gap-gutter-sm"
            >
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Jenis</span>
                <select
                  value={trTab}
                  onChange={(e) =>
                    setTrTab(e.target.value as 'pelatihan' | 'pemerintah')
                  }
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                >
                  <option value="pemerintah">Program Pemerintah</option>
                  <option value="pelatihan">Pelatihan Kompetensi</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Judul Program</span>
                <input
                  type="text"
                  required
                  value={trTitle}
                  onChange={(e) => setTrTitle(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Penyelenggara</span>
                <input
                  type="text"
                  required
                  value={trOrganizer}
                  onChange={(e) => setTrOrganizer(e.target.value)}
                  placeholder="BBPVP / BLK Bandar Lampung"
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Status</span>
                  <select
                    value={trStatus}
                    onChange={(e) => setTrStatus(e.target.value as ProgramStatus)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="Buka">Buka</option>
                    <option value="Segera">Segera</option>
                    <option value="Tutup">Tutup</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Biaya</span>
                  <select
                    value={trCost}
                    onChange={(e) => setTrCost(e.target.value as ProgramCostType)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="Gratis">Gratis</option>
                    <option value="Bersubsidi">Bersubsidi</option>
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Tautan Resmi</span>
                <input
                  type="url"
                  value={trUrl}
                  onChange={(e) => setTrUrl(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <div className="flex justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setAddTrainOpen(false)}
                  className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Simpan Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


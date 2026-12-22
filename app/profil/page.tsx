'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  Briefcase,
  ChevronRight,
  LogOut,
  MapPin,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { MobileShell } from '@/components/MobileShell';
import { EmptyState } from '@/components/EmptyState';
import { useApp } from '@/lib/AppContext';
import { calculateProfileCompletion } from '@/lib/matching';
import { EducationLevel, SkillMasteryLevel } from '@/types';

export default function ProfilPage() {
  const router = useRouter();
  const {
    authMode,
    user,
    jobs,
    savedJobIds,
    testHistory,
    updateProfile,
    addUserSkill,
    removeUserSkill,
    toggleSaveJob,
    logout,
    deleteAccount,
  } = useApp();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const [formName, setFormName] = useState(user?.name || '');
  const [formLocation, setFormLocation] = useState(user?.location || '');
  const [formEdu, setFormEdu] = useState<EducationLevel>(
    user?.educationLevel || 'SMK'
  );
  const [formYear, setFormYear] = useState(user?.graduationYear || '2025');
  const [formMajor, setFormMajor] = useState(user?.major || '');
  const [formInstitution, setFormInstitution] = useState(user?.institution || '');
  const [formExp, setFormExp] = useState(user?.experienceSummary || '');

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillMasteryLevel>('Dasar');

  const completionPct = useMemo(
    () => (user && authMode !== 'guest' ? calculateProfileCompletion(user) : 0),
    [user, authMode]
  );

  const savedJobs = useMemo(
    () => jobs.filter((j) => savedJobIds.includes(j.id)),
    [jobs, savedJobIds]
  );

  const openEditModal = () => {
    if (!user) return;
    setFormName(user.name);
    setFormLocation(user.location);
    setFormEdu(user.educationLevel);
    setFormYear(user.graduationYear);
    setFormMajor(user.major);
    setFormInstitution(user.institution);
    setFormExp(user.experienceSummary);
    setEditModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: formName,
      location: formLocation,
      educationLevel: formEdu,
      graduationYear: formYear,
      major: formMajor,
      institution: formInstitution,
      experienceSummary: formExp,
    });
    setEditModalOpen(false);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addUserSkill(newSkillName, newSkillLevel);
    setNewSkillName('');
    setSkillModalOpen(false);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText.trim().toUpperCase() !== 'HAPUS') return;
    deleteAccount();
    setDeleteModalOpen(false);
    router.push('/login');
  };

  if (authMode === 'guest' || !user) {
    return (
      <MobileShell title="Profil Saya" activeNav="profil">
        <section className="max-w-xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
            Anda sedang dalam Mode Tamu
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Masuk atau daftar akun GrowCareer untuk menyimpan profil pendidikan,
            riwayat tes keterampilan, dan lowongan favorit Anda.
          </p>
          <div className="flex gap-gutter-sm w-full">
            <Link
              href="/login"
              className="flex-1 bg-light-primary text-light-on-primary py-gutter-md rounded-md font-label text-label-md text-center"
            >
              Masuk
            </Link>
            <Link
              href="/registrasi"
              className="flex-1 border border-light-outline-variant bg-light-surface-container-low text-light-primary py-gutter-md rounded-md font-label text-label-md text-center"
            >
              Daftar Akun
            </Link>
          </div>
        </section>
      </MobileShell>
    );
  }

  return (
    <MobileShell title="Profil Saya" activeNav="profil">
      {/* Landscape 2-Column Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left 5 Columns: Identity + Education + Delete Account */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-headline-md-mobile shrink-0">
              {user.initials}
            </div>
            <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
              <h2 className="font-title text-title-lg text-light-on-surface truncate">
                {user.name}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant inline-flex items-center gap-gutter-xs">
                <MapPin className="w-3.5 h-3.5 text-light-primary shrink-0" />
                <span className="truncate">{user.location}</span>
              </p>
              <span className="font-label text-label-sm text-light-secondary">
                Profil Terisi {completionPct}%
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push('/login');
              }}
              aria-label="Keluar akun"
              title="Keluar akun"
              className="p-2 rounded-md bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                Data Pendidikan
              </h3>
              <button
                type="button"
                onClick={openEditModal}
                className="text-light-primary font-label text-label-md hover:underline"
              >
                Ubah
              </button>
            </div>
            <dl className="grid grid-cols-2 gap-gutter-md">
              <div>
                <dt className="font-body text-body-sm text-light-outline">Jenjang</dt>
                <dd className="font-title text-title-sm text-light-on-surface">
                  {user.educationLevel}
                </dd>
              </div>
              <div>
                <dt className="font-body text-body-sm text-light-outline">
                  Tahun Lulus
                </dt>
                <dd className="font-mono text-title-sm text-light-on-surface tabular-nums">
                  {user.graduationYear}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-body text-body-sm text-light-outline">Jurusan</dt>
                <dd className="font-title text-title-sm text-light-on-surface">
                  {user.major}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-body text-body-sm text-light-outline">
                  Institusi
                </dt>
                <dd className="font-title text-title-sm text-light-on-surface">
                  {user.institution}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-body text-body-sm text-light-outline">
                  Pengalaman Singkat / PKL
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface-variant">
                  {user.experienceSummary ||
                    'Belum diisi (lulusan baru tanpa pengalaman)'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Zona Berbahaya (Danger Zone) */}
          <section
            aria-labelledby="danger-zone-title"
            className="bg-rose-50/50 border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-1">
              <h3
                id="danger-zone-title"
                className="font-title text-sm font-bold text-rose-900"
              >
                Zona Berbahaya
              </h3>
              <p className="font-body text-xs text-rose-700/90 leading-relaxed">
                Tindakan ini permanen dan akan menghapus seluruh riwayat tes serta profil Anda.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDeleteConfirmText('');
                setDeleteModalOpen(true);
              }}
              className="shrink-0 self-start sm:self-center inline-flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-xl font-label text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hapus Akun</span>
            </button>
          </section>
        </div>

        {/* Right 7 Columns: Skills + Test History + Saved Jobs */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                Keterampilan &amp; Level
              </h3>
              <button
                type="button"
                onClick={() => setSkillModalOpen(true)}
                className="inline-flex items-center gap-1 text-light-primary font-label text-label-md hover:underline"
              >
                <Plus className="w-4 h-4" />
                Tambah
              </button>
            </div>

            <div className="flex flex-wrap gap-gutter-sm">
              {user.skills.map((skill) => (
                <span
                  key={skill.id}
                  className={`font-label text-label-sm px-gutter-md py-gutter-xs rounded-full inline-flex items-center gap-gutter-xs ${
                    skill.level === 'Menengah' || skill.level === 'Mahir'
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-light-primary-container text-light-on-primary-container'
                  }`}
                >
                  <span>
                    {skill.name} • {skill.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeUserSkill(skill.id)}
                    aria-label={`Hapus keterampilan ${skill.name}`}
                    className="hover:opacity-70"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                Riwayat Tes Keterampilan
              </h3>
              <Link
                href="/tes-keterampilan"
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                Tes Baru
              </Link>
            </div>
            {testHistory.length === 0 ? (
              <EmptyState
                icon={Award}
                title="Belum ada riwayat tes"
                description="Ikuti asesmen keterampilan untuk memetakan kompetensi dan melihat perkembangan skor Anda."
                ctaLabel="Mulai Tes Skill"
                ctaHref="/tes-keterampilan"
              />
            ) : (
              <ul className="divide-y divide-light-surface-variant">
                {testHistory.map((item) => (
                  <li key={item.id}>
                    <Link
                      href="/hasil-tes"
                      className="py-gutter-sm flex items-center justify-between hover:opacity-80"
                    >
                      <div>
                        <p className="font-title text-title-sm text-light-on-surface">
                          {item.categoryTitle}
                        </p>
                        <p className="font-body text-body-sm text-light-outline">
                          {item.completedAt} • {item.masteryLevel}
                        </p>
                      </div>
                      <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                        {item.totalScore}/100
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                Lowongan Tersimpan
              </h3>
              <span className="font-mono text-label-md text-light-primary tabular-nums">
                {savedJobs.length}
              </span>
            </div>

            {savedJobs.length === 0 ? (
              <EmptyState
                icon={Briefcase}
                title="Belum ada lowongan tersimpan"
                description="Simpan lowongan yang menarik di daftar lowongan agar mudah dipantau dan dilamar kembali."
                ctaLabel="Cari Lowongan"
                ctaHref="/cari-lowongan"
              />
            ) : (
              <ul className="flex flex-col gap-2.5">
                {savedJobs.map((job) => (
                  <li
                    key={job.id}
                    className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 flex items-center justify-between gap-gutter-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-300"
                  >
                    <Link
                      href={`/detail-lowongan/${job.id}`}
                      className="flex-1 min-w-0 hover:text-emerald-700"
                    >
                      <p className="font-title text-title-sm text-light-on-surface truncate">
                        {job.title}
                      </p>
                      <p className="font-body text-body-sm text-light-outline truncate">
                        {job.company} • {job.isActive ? 'Aktif' : 'Tutup'}
                      </p>
                    </Link>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleSaveJob(job.id)}
                        aria-label={`Hapus ${job.title} dari simpanan`}
                        className="p-1.5 rounded-md text-light-outline hover:text-rose-600 transition-colors active:scale-[0.98]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <Link
                        href={`/detail-lowongan/${job.id}`}
                        aria-label={`Buka detail ${job.title}`}
                        className="p-1 text-emerald-700"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      {/* Modal Edit Pendidikan & Profil */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-end sm:items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md max-h-[85dvh] overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
                Ubah Data Profil &amp; Pendidikan
              </h2>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Nama Lengkap</span>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Domisili</span>
                <input
                  type="text"
                  required
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Jenjang</span>
                  <select
                    value={formEdu}
                    onChange={(e) => setFormEdu(e.target.value as EducationLevel)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  >
                    <option value="SMA">SMA</option>
                    <option value="SMK">SMK</option>
                    <option value="D3">D3</option>
                    <option value="S1">S1</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm">Tahun Lulus</span>
                  <input
                    type="text"
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                    className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Jurusan</span>
                <input
                  type="text"
                  value={formMajor}
                  onChange={(e) => setFormMajor(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Institusi</span>
                <input
                  type="text"
                  value={formInstitution}
                  onChange={(e) => setFormInstitution(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">
                  Pengalaman Singkat / PKL
                </span>
                <textarea
                  rows={2}
                  value={formExp}
                  onChange={(e) => setFormExp(e.target.value)}
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Simpan Profil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Keterampilan */}
      {skillModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md-mobile text-light-on-surface">
                Tambah Keterampilan
              </h2>
              <button
                type="button"
                onClick={() => setSkillModalOpen(false)}
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddSkill} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Nama Keterampilan</span>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="Misal: Konfigurasi Mikrotik Dasar"
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm">Tingkat Penguasaan</span>
                <select
                  value={newSkillLevel}
                  onChange={(e) =>
                    setNewSkillLevel(e.target.value as SkillMasteryLevel)
                  }
                  className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
                >
                  <option value="Dasar">Dasar</option>
                  <option value="Menengah">Menengah</option>
                  <option value="Mahir">Mahir</option>
                </select>
              </label>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setSkillModalOpen(false)}
                  className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Tambahkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dialog Konfirmasi Hapus Akun */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
        >
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-error rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <h2
              id="delete-account-title"
              className="font-headline text-headline-md-mobile text-light-error"
            >
              Konfirmasi Hapus Akun Permanen
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Sesuai hak penghapusan data UU PDP, tindakan ini akan menghapus
              profil, riwayat tes, dan daftar lowongan tersimpan secara permanen.
              Ketik <strong>HAPUS</strong> untuk melanjutkan.
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Ketik HAPUS"
              className="border border-light-outline-variant rounded-md px-3 py-2 text-body-md"
            />
            <div className="flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 rounded-md border border-light-outline-variant font-label text-label-md"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleteConfirmText.trim().toUpperCase() !== 'HAPUS'}
                onClick={handleDeleteAccount}
                className="px-4 py-2 rounded-md bg-light-error text-light-on-error font-label text-label-md disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Ya, Hapus Akun
              </button>
            </div>
          </div>
        </div>
      )}
    </MobileShell>
  );
}

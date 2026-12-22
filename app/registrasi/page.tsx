'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Lock, Mail, ShieldCheck, X } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { EducationLevel } from '@/types';
import { BrandLogo } from '@/components/BrandLogo';

export default function RegistrasiPage() {
  const router = useRouter();
  const { registerUser } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('SMK');
  const [major, setMajor] = useState('');
  const [location, setLocation] = useState('Bandar Lampung, Lampung');
  const [password, setPassword] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [policyModalOpen, setPolicyModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Masukkan alamat email yang valid.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password harus terdiri dari minimal 8 karakter.');
      return;
    }
    if (!consentChecked) {
      setErrorMsg(
        'Anda harus menyetujui pemrosesan data pribadi sesuai UU PDP sebelum mendaftar.'
      );
      return;
    }

    setErrorMsg('');
    registerUser({
      name,
      email,
      phone,
      educationLevel,
      major: major.trim() || 'Umum / Teknologi Informasi',
      location,
    });
    router.push('/beranda');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface">
      {/* Contextual Top Header */}
      <header className="sticky top-0 z-20 bg-light-surface-container-lowest/95 backdrop-blur border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <Link
              href="/login"
              aria-label="Kembali ke Login"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary-container hover:text-light-primary"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Link>
            <div className="flex flex-col">
              <h1 className="font-title text-title-md text-light-on-surface">
                Buat Akun GrowCareer
              </h1>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Gratis untuk pelajar, mahasiswa &amp; fresh graduate
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center"
          >
            <BrandLogo href="" size="sm" subtitle="Career & LMS Platform" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-gutter-lg md:px-gutter-xl py-gutter-xl">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Landscape Info Panel */}
          <aside className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <ShieldCheck className="w-6 h-6 text-light-secondary-container" />
              <span className="font-label text-label-md text-light-secondary-container">
                Kepatuhan UU PDP No. 27 Tahun 2022
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-primary">
              Mulai Perjalanan Kariermu dengan Data yang Terlindungi
            </h2>
            <p className="font-body text-body-md text-light-inverse-primary">
              Data pendidikan, jurusan, dan hasil tes hanya digunakan untuk menyusun
              rekomendasi pekerjaan dan pelatihan penutup gap yang relevan.
            </p>
            <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-on-primary/20">
              {[
                'Persetujuan eksplisit sebelum pemrosesan data pribadi',
                'Hak penuh mengubah profil atau menghapus akun kapan saja',
                'Akses gratis tes keterampilan & katalog pelatihan resmi',
              ].map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
                  <CheckCircle2 className="w-4 h-4 text-light-secondary-container shrink-0 mt-0.5" />
                  <span className="font-body text-body-sm text-light-inverse-on-surface">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Registration Form */}
          <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-md bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-sm font-body text-body-sm"
              >
                {errorMsg}
              </div>
            )}

            <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Rizky Pratama"
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Alamat Email
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rizky.pratama@email.com"
                      className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Jenjang Terakhir
                  </span>
                  <select
                    value={educationLevel}
                    onChange={(e) =>
                      setEducationLevel(e.target.value as EducationLevel)
                    }
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-md text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="SMA">SMA</option>
                    <option value="SMK">SMK</option>
                    <option value="D3">D3</option>
                    <option value="S1">S1 / Mahasiswa</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    No. Telepon
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812..."
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Jurusan
                  </span>
                  <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    placeholder="TKJ / SI / Akuntansi"
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Domisili
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Bandar Lampung"
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Password
                </span>
                <div className="relative flex items-center">
                  <Lock
                    className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 8 karakter"
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </div>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Gunakan kombinasi huruf dan angka agar akun lebih aman.
                </span>
              </label>

              {/* Explicit UU PDP Consent Box */}
              <div className="bg-light-primary-container border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md">
                <input
                  id="uupdp-consent"
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary cursor-pointer"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="uupdp-consent"
                    className="font-label text-label-md text-light-on-primary-container cursor-pointer"
                  >
                    Persetujuan Kebijakan Privasi (UU PDP)
                  </label>
                  <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Saya menyetujui pemrosesan data pribadi saya oleh GrowCareer
                    sesuai{' '}
                    <strong>
                      UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)
                    </strong>{' '}
                    untuk keperluan asesmen dan rekomendasi lowongan.
                  </span>
                  <button
                    type="button"
                    onClick={() => setPolicyModalOpen(true)}
                    className="self-start font-label text-label-sm text-light-primary hover:underline"
                  >
                    Baca Ringkasan Hak Subjek Data
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={!consentChecked}
                className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change ${consentChecked
                    ? 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container cursor-pointer'
                    : 'bg-light-surface-variant text-light-on-surface-variant cursor-not-allowed'
                  }`}
              >
                <span>Daftar Akun</span>
              </button>
            </form>

            <div className="flex items-center justify-center gap-gutter-xs">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Sudah punya akun?
              </span>
              <Link
                href="/login"
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                Masuk di sini
              </Link>
            </div>
          </section>
        </div>
      </main>

      {policyModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="uupdp-title"
        >
          <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-gutter-sm text-light-primary">
                <ShieldCheck className="w-5 h-5" />
                <h2 id="uupdp-title" className="font-headline text-headline-md-mobile">
                  Ringkasan Privasi UU PDP
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPolicyModalOpen(false)}
                aria-label="Tutup ringkasan privasi"
                className="w-8 h-8 rounded-full bg-light-surface-container-low flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
              <li>
                Data pendidikan, domisili, dan hasil tes hanya dipakai untuk pemetaan
                keterampilan dan pencocokan lowongan kerja relevan.
              </li>
              <li>
                GrowCareer tidak menjual atau membagikan data pribadi ke pihak ketiga
                tanpa persetujuan eksplisit Anda.
              </li>
              <li>
                Anda berhak memperbarui data profil kapan saja maupun menghapus akun
                beserta seluruh riwayat tes di halaman Profil.
              </li>
            </ul>
            <button
              type="button"
              onClick={() => {
                setConsentChecked(true);
                setPolicyModalOpen(false);
              }}
              className="w-full bg-light-primary text-light-on-primary py-gutter-sm rounded-md font-label text-label-md"
            >
              Saya Mengerti &amp; Setuju
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

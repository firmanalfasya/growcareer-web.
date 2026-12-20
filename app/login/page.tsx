'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Search,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BrandLogo } from '@/components/BrandLogo';

export default function LoginPage() {
  const router = useRouter();
  const { loginAsUser, continueAsGuest, showToast } = useApp();

  const [identifier, setIdentifier] = useState('rizky.pratama@email.com');
  const [password, setPassword] = useState('GrowCareer2026');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Lupa password modal
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setErrorMsg('Email/nomor telepon dan password wajib diisi.');
      return;
    }
    if (password.trim().length < 6) {
      setErrorMsg('Password minimal 6 karakter.');
      return;
    }
    setErrorMsg('');
    loginAsUser(identifier);
    router.push('/beranda');
  };

  const handleGuest = () => {
    continueAsGuest();
    router.push('/cari-lowongan');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      showToast('Masukkan alamat email terdaftar terlebih dahulu.', 'warning');
      return;
    }
    setResetSent(true);
    showToast('Tautan pemulihan password dikirim ke email Anda.', 'success');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface bg-ambient-mesh">
      {/* Top Bar Back to Selamat Datang */}
      <header className="sticky top-0 z-20 border-b border-light-outline-variant/80 bg-light-surface-container-lowest/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm text-light-primary hover:underline font-label text-label-md"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Selamat Datang</span>
          </Link>
          <Link
            href="/registrasi"
            className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-primary hover:bg-light-primary-container transition-colors"
          >
            Buat Akun Baru
          </Link>
        </div>
      </header>

      {/* Landscape Split Content */}
      <main className="flex-1 flex items-center justify-center px-gutter-lg md:px-gutter-xl py-gutter-xl">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left Landscape Brand Panel */}
          <section className="relative overflow-hidden lg:col-span-6 bg-gradient-to-br from-light-primary via-light-on-primary-container to-match-teal text-light-on-primary rounded-xl p-gutter-xl md:p-section flex flex-col justify-between gap-gutter-xl shadow-[0_20px_50px_-15px_rgba(23,54,93,0.3)]">
            <div
              className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-light-surface-container-lowest/10 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-match-teal/20 blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-md">
                <BrandLogo href="/" size="lg" inverted subtitle="Platform Pendidikan & Kesiapan Karier" />
              </div>

              <div className="rounded-xl overflow-hidden border border-white/20 shadow-lg">
                <img
                  src="/images/photo-desk-typing.jpg"
                  alt="Mahasiswa atau profesional muda bekerja menggunakan laptop"
                  className="w-full h-40 object-cover"
                />
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-primary text-balance">
                  Temukan Peluang Kerja Pertama yang Sesuai Kompetensimu
                </h2>
                <p className="font-body text-body-md text-light-inverse-primary text-pretty">
                  Dirancang untuk lulusan SMA/SMK, mahasiswa tingkat akhir, dan fresh
                  graduate di Bandar Lampung maupun seluruh Indonesia.
                </p>
              </div>

              <ul className="flex flex-col gap-gutter-sm">
                {[
                  'Filter lowongan resmi yang menerima pelamar tanpa pengalaman',
                  'Asesmen keterampilan singkat (< 20 menit) dengan analisis skill gap',
                  'Kurasi pelatihan BBPVP/BLK, Kominfo DTS, & Kartu Prakerja',
                  'Data pribadi terlindungi sesuai UU PDP No. 27 Tahun 2022',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-gutter-sm rounded-lg bg-light-surface-container-lowest/10 border border-light-on-primary/10 px-gutter-md py-gutter-sm backdrop-blur-sm"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-light-secondary-container shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-light-inverse-on-surface">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 pt-gutter-md border-t border-light-on-primary/20 flex items-center justify-between text-body-sm text-light-inverse-primary">
              <span>© 2026 GrowCareer Indonesia</span>
              <span>Karirhub • Disnaker • BPS</span>
            </div>
          </section>

          {/* Right Landscape Login Form Card */}
          <section className="lg:col-span-6 flex flex-col justify-center gap-gutter-md">
            <div className="bg-light-surface-container-lowest/95 backdrop-blur border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg shadow-[0_20px_50px_-15px_rgba(23,54,93,0.14)]">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex items-center gap-1 self-start font-label text-label-sm bg-light-primary-container text-light-primary px-gutter-sm py-0.5 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Akses Pencari Kerja
                  </span>
                  <h2 className="font-headline text-headline-md-mobile text-light-on-surface mt-1">
                    Masuk ke Akun
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Lanjutkan pencarian lowongan dan cek kecocokan skill kamu.
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-sm font-body text-body-sm"
                >
                  {errorMsg}
                </div>
              )}

              <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit}>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email atau Nomor Telepon
                  </span>
                  <div className="relative flex items-center">
                    <User
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="rizky.pratama@email.com / 0812..."
                      className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">
                      Password
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(identifier.includes('@') ? identifier : '');
                        setResetSent(false);
                        setForgotOpen(true);
                      }}
                      className="font-label text-label-sm text-light-primary hover:underline"
                    >
                      Lupa password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan password"
                      className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-10 py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                      }
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="btn-gradient-primary w-full inline-flex items-center justify-center gap-gutter-sm text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <span>Masuk</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              <div className="flex items-center justify-between pt-gutter-xs border-t border-light-surface-variant">
                <div className="flex items-center gap-gutter-xs">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Belum punya akun?
                  </span>
                  <Link
                    href="/registrasi"
                    className="font-label text-label-md text-light-primary hover:underline"
                  >
                    Daftar
                  </Link>
                </div>

                <Link
                  href="/admin-login"
                  className="inline-flex items-center gap-gutter-xs text-light-outline hover:text-light-primary font-label text-label-sm"
                >
                  <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Login Admin</span>
                </Link>
              </div>
            </div>

            {/* Guest Browse Option */}
            <div className="card-interactive flex flex-col sm:flex-row items-center justify-between gap-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Ingin melihat lowongan dulu tanpa membuat akun?
              </p>
              <button
                type="button"
                onClick={handleGuest}
                className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-low text-light-primary border border-light-outline-variant px-gutter-md py-gutter-sm rounded-md font-label text-label-md hover:bg-light-primary-container shrink-0"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Lanjutkan Tanpa Login</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Modal Lupa Password */}
      {forgotOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/45 backdrop-blur-sm flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forgot-title"
        >
          <div className="w-full max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-md shadow-lg">
            <div className="flex items-center justify-between">
              <h2
                id="forgot-title"
                className="font-headline text-headline-md-mobile text-light-on-surface"
              >
                Pemulihan Password
              </h2>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                aria-label="Tutup dialog lupa password"
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-primary-container"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {resetSent ? (
              <div className="flex flex-col gap-gutter-md">
                <div className="rounded-md bg-light-secondary-container text-light-on-secondary-container p-gutter-md font-body text-body-sm">
                  Instruksi reset password telah dikirim ke{' '}
                  <strong>{resetEmail}</strong>. Silakan periksa kotak masuk atau
                  folder spam Anda.
                </div>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="w-full bg-light-primary text-light-on-primary py-gutter-sm rounded-md font-label text-label-md"
                >
                  Kembali ke Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Masukkan alamat email yang terdaftar di GrowCareer untuk menerima
                  tautan pengaturan ulang password.
                </p>
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="rizky.pratama@email.com"
                  className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                />
                <div className="flex justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="px-gutter-md py-gutter-sm rounded-md border border-light-outline-variant font-label text-label-md text-light-on-surface-variant"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md"
                  >
                    Kirim Tautan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

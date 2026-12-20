'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Shield,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import { BrandLogo } from '@/components/BrandLogo';

export default function AdminLoginPage() {
  const router = useRouter();
  const { loginAsAdmin } = useApp();

  const [adminUser, setAdminUser] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUser.trim() || !adminPassword) {
      setErrorMsg('User admin dan sandi wajib diisi.');
      return;
    }
    const ok = loginAsAdmin(adminUser, adminPassword);
    if (!ok) {
      setErrorMsg('User admin atau sandi tidak sesuai. Periksa kembali akses Anda.');
      return;
    }
    setErrorMsg('');
    router.push('/admin-dashboard');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-light-surface">
      {/* Top Bar */}
      <header className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm text-light-primary hover:underline font-label text-label-md"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Selamat Datang</span>
          </Link>
          <Link
            href="/login"
            className="font-label text-label-md text-light-primary hover:underline"
          >
            Login Pengguna Biasa
          </Link>
        </div>
      </header>

      {/* Landscape Split Content */}
      <main className="flex-1 flex items-center justify-center px-gutter-lg md:px-gutter-xl py-gutter-xl">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left Admin Security Info Panel */}
          <section className="lg:col-span-6 bg-light-primary text-light-on-primary rounded-xl p-gutter-xl md:p-section flex flex-col justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-md">
                <BrandLogo href="/" size="lg" inverted subtitle="Akses Terbatas • Tim Kurasi & Moderasi" />
              </div>
              <div className="flex items-center gap-2 text-amber-300 font-label text-xs">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Portal Admin Internal GrowCareer</span>
              </div>

              <p className="font-body text-body-md text-light-inverse-primary text-pretty">
                Masuk menggunakan kredensial admin khusus untuk mengelola verifikasi
                lowongan resmi, bank soal asesmen, program pelatihan pemerintah,
                data tren BPS, moderasi laporan pengguna, serta Audit Log.
              </p>

              <ul className="flex flex-col gap-gutter-sm">
                {[
                  'Verifikasi lowongan dari Karirhub Kemnaker & Disnaker Lampung',
                  'Moderasi laporan indikasi lowongan palsu / penipuan',
                  'Pencatatan otomatis setiap aksi perubahan ke Audit Log',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-gutter-sm">
                    <ShieldCheck
                      className="w-4 h-4 text-light-secondary-container shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm text-light-inverse-on-surface">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-gutter-md border-t border-light-on-primary/20 flex items-center justify-between text-body-sm text-light-inverse-primary">
              <span>Role-Based Access Control (RBAC)</span>
              <span>© 2026 GrowCareer</span>
            </div>
          </section>

          {/* Right Admin Login Card */}
          <section className="lg:col-span-6 flex flex-col justify-center">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex items-center gap-1 self-start font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-gutter-sm py-0.5 rounded-full">
                  <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                  Autentikasi Admin Internal
                </span>
                <h2 className="font-headline text-headline-md-mobile text-light-on-surface mt-1">
                  Masuk sebagai Admin
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Masukkan user admin dan sandi internal Anda untuk membuka Dashboard
                  Admin.
                </p>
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
                    User / Email Admin
                  </span>
                  <div className="relative flex items-center">
                    <UserCheck
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      autoComplete="username"
                      value={adminUser}
                      onChange={(e) => setAdminUser(e.target.value)}
                      placeholder="GCadmin.email.com"
                      className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Sandi Admin
                  </span>
                  <div className="relative flex items-center">
                    <Lock
                      className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Masukkan sandi admin"
                      className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md pl-10 pr-10 py-gutter-md text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'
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
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-md font-label text-label-lg hover:bg-light-on-primary-container transition-colors"
                >
                  <Shield className="w-4 h-4" aria-hidden="true" />
                  <span>Masuk ke Dashboard Admin</span>
                </button>
              </form>

              <div className="pt-gutter-xs border-t border-light-surface-variant flex items-center justify-between text-body-sm text-light-outline">
                <span>Bukan admin?</span>
                <Link
                  href="/login"
                  className="font-label text-label-md text-light-primary hover:underline"
                >
                  Ke Login Pencari Kerja →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

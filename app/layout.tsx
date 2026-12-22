import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/AppContext';
import { ToastViewport } from '@/components/ToastViewport';

export const metadata: Metadata = {
  title: 'GrowCareer — Jembatan Pendidikan & Karier',
  description:
    'Platform penghubung pendidikan, asesmen keterampilan indikatif, lowongan kerja terverifikasi, dan pelatihan untuk lulusan SMA/SMK, mahasiswa, dan fresh graduate.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&family=Spline+Sans+Mono:wght@500;600&family=Wix+Madefor+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased min-h-dvh">
        <AppProvider>
          {children}
          <ToastViewport />
        </AppProvider>
      </body>
    </html>
  );
}

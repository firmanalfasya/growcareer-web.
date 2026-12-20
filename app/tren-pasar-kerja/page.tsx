'use client';

import React, { useMemo, useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MobileShell } from '@/components/MobileShell';
import { useApp } from '@/lib/AppContext';
import { TrendDataset } from '@/types';

export default function TrenPasarKerjaPage() {
  const { trends } = useApp();

  const [regionFilter, setRegionFilter] =
    useState<TrendDataset['region']>('Nasional');
  const [yearFilter, setYearFilter] = useState<TrendDataset['year']>('2025');
  const [sectorQuery, setSectorQuery] = useState<'Semua' | 'Jasa & TI' | 'Perdagangan'>(
    'Semua'
  );

  const activeDataset = useMemo(() => {
    const exact = trends.find(
      (t) => t.region === regionFilter && t.year === yearFilter
    );
    if (exact) return exact;
    const byRegion = trends.find((t) => t.region === regionFilter);
    return byRegion ?? trends[0];
  }, [trends, regionFilter, yearFilter]);

  const filteredSectors = useMemo(() => {
    if (sectorQuery === 'Semua') return activeDataset.sectorShare;
    if (sectorQuery === 'Jasa & TI') {
      return activeDataset.sectorShare.filter(
        (s) =>
          s.sector.toLowerCase().includes('informasi') ||
          s.sector.toLowerCase().includes('jasa') ||
          s.sector.toLowerCase().includes('ti')
      );
    }
    return activeDataset.sectorShare.filter((s) =>
      s.sector.toLowerCase().includes('perdagangan')
    );
  }, [activeDataset, sectorQuery]);

  return (
    <MobileShell title="Tren Pasar Kerja" activeNav="pelatihan">
      {/* Top Landscape Row: Data Source + Filters + TPT Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="bg-light-primary-container border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-primary-container">
              Sumber: Badan Pusat Statistik (BPS)
            </span>
            <span className="font-mono text-label-sm text-light-primary tabular-nums">
              {activeDataset.periodLabel}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">
                Wilayah
              </span>
              <select
                value={regionFilter}
                onChange={(e) =>
                  setRegionFilter(e.target.value as TrendDataset['region'])
                }
                className="bg-light-surface border border-light-outline-variant rounded-sm px-2 py-2 text-body-sm text-light-on-surface"
              >
                <option value="Nasional">Nasional</option>
                <option value="Provinsi Lampung">Provinsi Lampung</option>
                <option value="Kota Bandar Lampung">Bandar Lampung</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">
                Tahun
              </span>
              <select
                value={yearFilter}
                onChange={(e) =>
                  setYearFilter(e.target.value as TrendDataset['year'])
                }
                className="bg-light-surface border border-light-outline-variant rounded-sm px-2 py-2 text-body-sm text-light-on-surface"
              >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-outline">
                Sektor
              </span>
              <select
                value={sectorQuery}
                onChange={(e) =>
                  setSectorQuery(
                    e.target.value as 'Semua' | 'Jasa & TI' | 'Perdagangan'
                  )
                }
                className="bg-light-surface border border-light-outline-variant rounded-sm px-2 py-2 text-body-sm text-light-on-surface"
              >
                <option value="Semua">Semua Sektor</option>
                <option value="Jasa & TI">Jasa &amp; TI</option>
                <option value="Perdagangan">Perdagangan</option>
              </select>
            </label>
          </div>
        </section>

        {/* TPT Summary Card */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                Tingkat Pengangguran Terbuka (TPT)
              </h2>
              <p className="font-body text-body-sm text-light-outline">
                {activeDataset.region} • {activeDataset.periodLabel}
              </p>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-mono text-display-lg-mobile text-light-primary tabular-nums">
                {activeDataset.tptRate.toFixed(2).replace('.', ',')}%
              </span>
              <span className="font-label text-label-sm text-light-secondary">
                {activeDataset.tptDelta}
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {activeDataset.tptNarrative}
          </p>
        </section>
      </div>

      {activeDataset.isStaleWarning && (
        <div className="rounded-md bg-light-tertiary-container text-light-on-tertiary-container px-gutter-md py-gutter-sm flex items-center gap-gutter-sm font-body text-body-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Data Mungkin Sudah Usang: periode rilis {activeDataset.periodLabel}.
            Pilih tahun 2025 atau 2026 untuk angka terbaru.
          </span>
        </div>
      )}

      {/* Landscape 2-Column Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">
              TPT Menurut Jenjang Pendidikan (%)
            </h2>
            <p className="font-body text-body-sm text-light-outline">
              Grafik interaktif perbandingan tingkat pengangguran per jenjang lulusan.
            </p>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeDataset.educationTpt}
                margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="level"
                  tick={{ fontSize: 11, fill: '#434E5E' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#434E5E' }}
                  axisLine={{ stroke: '#CBD5E1' }}
                />
                <Tooltip
                  formatter={(val: number) => [`${val.toFixed(2)}%`, 'TPT']}
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: '#CBD5E1',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]}>
                  {activeDataset.educationTpt.map((entry) => (
                    <Cell key={entry.level} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">
              Porsi Sektor Penyerap Tenaga Kerja (%)
            </h2>
            <p className="font-body text-body-sm text-light-outline">
              Distribusi penyerapan tenaga kerja berdasarkan lapangan usaha.
            </p>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredSectors}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#434E5E' }} />
                <YAxis
                  type="category"
                  dataKey="sector"
                  width={145}
                  tick={{ fontSize: 11, fill: '#0B1C30' }}
                />
                <Tooltip
                  formatter={(val: number) => [`${val}%`, 'Porsi Penyerapan']}
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: '#CBD5E1',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="share" fill="#17365D" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Ringkasan Tabel Sektor & Catatan Sumber */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-title text-title-md text-light-on-surface">
          Ringkasan Sektor Penyerap &amp; Permintaan Keahlian
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant text-light-outline">
                <th className="py-gutter-sm font-label text-label-sm">
                  Sektor Lapangan Usaha
                </th>
                <th className="py-gutter-sm font-label text-label-sm">
                  Kebutuhan Terkait
                </th>
                <th className="py-gutter-sm font-label text-label-sm text-right">
                  Tren
                </th>
                <th className="py-gutter-sm font-label text-label-sm text-right">
                  Porsi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-surface-variant">
              {filteredSectors.map((row) => (
                <tr key={row.sector}>
                  <td className="py-gutter-sm pr-3 font-body text-body-md text-light-on-surface">
                    {row.sector}
                  </td>
                  <td className="py-gutter-sm pr-3 font-body text-body-sm text-light-outline">
                    {row.demandNote}
                  </td>
                  <td className="py-gutter-sm font-mono text-body-sm text-light-secondary text-right tabular-nums whitespace-nowrap">
                    {row.growth}
                  </td>
                  <td className="py-gutter-sm font-mono text-mono-md text-light-primary text-right tabular-nums whitespace-nowrap">
                    {row.share.toFixed(2).replace('.', ',')}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm">
          <Info className="w-4 h-4 text-light-outline shrink-0 mt-0.5" />
          <p className="font-body text-body-sm text-light-outline">
            {activeDataset.sourceCitation} Catatan: data tren digunakan sebagai
            referensi indikatif perencanaan karier dan pemilihan pelatihan.
          </p>
        </aside>
      </section>
    </MobileShell>
  );
}

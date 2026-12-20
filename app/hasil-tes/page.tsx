'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  Briefcase,
  ChevronRight,
  Info,
  RotateCcw,
} from 'lucide-react';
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
import { INITIAL_TEST_HISTORY } from '@/data/mockData';
import { useApp } from '@/lib/AppContext';

export default function HasilTesPage() {
  const { testHistory, lastAttemptId, trainings } = useApp();

  const attempt = useMemo(() => {
    if (lastAttemptId) {
      const found = testHistory.find((t) => t.id === lastAttemptId);
      if (found) return found;
    }
    return testHistory[0] ?? INITIAL_TEST_HISTORY[0];
  }, [testHistory, lastAttemptId]);

  const gapTrainings = useMemo(() => {
    const gapTerms = attempt.skillGaps.map((g) => g.toLowerCase());
    const matched = trainings.filter((tr) =>
      tr.tags.some((tag) =>
        gapTerms.some(
          (g) =>
            tag.toLowerCase().includes(g) ||
            g.includes(tag.toLowerCase()) ||
            (g.includes('mikrotik') && tag.toLowerCase().includes('mikrotik')) ||
            (g.includes('jaringan') && tag.toLowerCase().includes('jaringan'))
        )
      )
    );
    return (matched.length > 0 ? matched : trainings).slice(0, 3);
  }, [attempt, trainings]);

  const breakdownChartData = useMemo(
    () =>
      attempt.breakdown.map((b) => ({
        topic:
          b.skillTopic.length > 18
            ? `${b.skillTopic.slice(0, 18)}…`
            : b.skillTopic,
        fullTopic: b.skillTopic,
        skor: b.score,
        level: b.level,
      })),
    [attempt]
  );

  return (
    <MobileShell title={`Hasil Asesmen ${attempt.categoryTitle}`} activeNav="tes">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/tes-keterampilan"
          className="inline-flex items-center gap-1.5 text-emerald-700 font-label text-label-md hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Kategori Tes</span>
        </Link>
        <span className="font-body text-xs text-slate-500">
          Selesai {attempt.completedAt} • {attempt.correctCount}/
          {attempt.totalQuestions} jawaban benar
        </span>
      </div>

      {/* Landscape 2-Column Results Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Columns: Score Hero + Strengths/Gaps + Disclaimer + CTA */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white rounded-2xl p-6 md:p-7 flex items-center justify-between gap-4 shadow-md">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs text-emerald-200 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-300" aria-hidden="true" />
                Skor Total Anda
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-4xl md:text-5xl font-bold tabular-nums">
                  {attempt.totalScore}
                </span>
                <span className="font-mono text-base text-emerald-200 tabular-nums">
                  /100
                </span>
              </div>
              <span className="font-label text-xs bg-amber-400 text-emerald-950 font-semibold px-3 py-1 rounded-full self-start mt-1">
                Level: {attempt.masteryLevel}
              </span>
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-amber-300/80 bg-white/10 flex items-center justify-center shrink-0">
              <span className="font-mono text-xl font-bold text-white tabular-nums">
                {attempt.totalScore}%
              </span>
            </div>
          </section>

          {/* Kekuatan & Skill Gap */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col gap-4 shadow-xs">
            <div className="flex flex-col gap-2">
              <h2 className="font-title text-sm font-bold text-emerald-800">
                Kekuatan Utama
              </h2>
              <div className="flex flex-wrap gap-2">
                {attempt.strengths.length > 0 ? (
                  attempt.strengths.map((str) => (
                    <span
                      key={str}
                      className="font-label text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-full"
                    >
                      {str}
                    </span>
                  ))
                ) : (
                  <span className="font-body text-xs text-slate-500">
                    Terus tingkatkan latihan pada semua topik.
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
              <h2 className="font-title text-sm font-bold text-amber-800">
                Skill Gap yang Perlu Ditutup
              </h2>
              <div className="flex flex-wrap gap-2">
                {attempt.skillGaps.length > 0 ? (
                  attempt.skillGaps.map((gap) => (
                    <span
                      key={gap}
                      className="font-label text-xs bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1 rounded-full"
                    >
                      {gap}
                    </span>
                  ))
                ) : (
                  <span className="font-body text-xs text-emerald-700">
                    Tidak ada skill gap kritis ditemukan!
                  </span>
                )}
              </div>
            </div>
          </section>

          <aside className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-2.5">
            <Info
              className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-body text-xs text-slate-600 text-pretty">
              Penafian: Hasil asesmen ini bersifat indikatif untuk membantu pemetaan
              kompetensi dan rekomendasi pelatihan, bukan sertifikasi resmi profesi.
            </p>
          </aside>

          <div className="flex gap-2.5">
            <Link
              href="/rekomendasi-pekerjaan"
              className="btn-gradient-primary flex-1 inline-flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl font-label text-sm shadow-sm"
            >
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Rekomendasi Kerja</span>
            </Link>
            <Link
              href="/tes-keterampilan"
              aria-label="Ulangi atau pilih tes lain"
              className="inline-flex items-center justify-center gap-1.5 border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-800 px-4 py-3 rounded-xl font-label text-sm transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tes Lain</span>
            </Link>
          </div>
        </div>

        {/* Right 7 Columns: Skill Breakdown Chart & Bars + 3 Training Recommendations */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-5 shadow-xs">
            <div>
              <h2 className="font-title text-base md:text-lg font-bold text-slate-900">
                Rincian Skor per Keterampilan
              </h2>
              <p className="font-body text-xs text-slate-500">
                Perbandingan skor Anda pada setiap topik kompetensi dalam kategori ini
              </p>
            </div>

            {breakdownChartData.length > 0 && (
              <div className="w-full h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={breakdownChartData}
                    margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="topic"
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #CBD5E1',
                        fontSize: '12px',
                      }}
                      formatter={(value: number) => [`${value}/100`, 'Skor']}
                    />
                    <Bar dataKey="skor" radius={[8, 8, 0, 0]}>
                      {breakdownChartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.skor >= 70 ? '#059669' : '#F59E0B'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="flex flex-col gap-3.5 pt-2 border-t border-slate-100">
              {attempt.breakdown.map((item) => {
                const isStrong = item.score >= 70;
                return (
                  <div key={item.skillTopic} className="flex flex-col gap-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="font-body text-sm text-slate-800 font-medium">
                        {item.skillTopic}{' '}
                        <span className="text-slate-500 font-normal">
                          ({item.level})
                        </span>
                      </span>
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums shrink-0 ${
                          isStrong ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {item.score}/100
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isStrong ? 'bg-emerald-600' : 'bg-amber-400'
                        }`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-title text-base md:text-lg font-bold text-slate-900">
              Rekomendasi Pelatihan Penutup Gap
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {gapTrainings.map((tr) => (
                <Link
                  key={tr.id}
                  href="/pelatihan"
                  className="card-interactive bg-white border border-slate-200 hover:border-emerald-400 rounded-2xl p-4 md:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-label text-xs font-semibold ${
                        tr.costType === 'Gratis'
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {tr.costType} • {tr.organizer}
                    </span>
                    <h3 className="font-title text-sm md:text-base font-bold text-slate-900">
                      {tr.title}
                    </h3>
                    <p className="font-body text-xs text-slate-500">
                      {tr.registrationPeriod} • {tr.duration}
                    </p>
                  </div>
                  <ChevronRight
                    className="w-5 h-5 text-emerald-700 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MobileShell>
  );
}

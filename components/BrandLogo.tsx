'use client';

import React from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
  inverted?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

export function BrandLogo({
  href = '/',
  size = 'md',
  showText = true,
  subtitle,
  inverted = false,
  className = '',
}: BrandLogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <span
        className={`${SIZE_MAP[size]} rounded-xl bg-white border border-emerald-100 shadow-sm p-1 flex items-center justify-center shrink-0`}
      >
        <img
          src="/images/growcareer-logo.png"
          alt="Logo GrowCareer"
          className="w-full h-full object-contain"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span
            className={`font-headline font-bold tracking-tight ${
              size === 'lg' ? 'text-xl' : 'text-base'
            } ${inverted ? 'text-white' : 'text-emerald-950'}`}
          >
            Grow<span className={inverted ? 'text-amber-300' : 'text-emerald-700'}>Career</span>
          </span>
          {subtitle && (
            <span
              className={`font-label text-[11px] ${
                inverted ? 'text-emerald-100/80' : 'text-slate-500'
              }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
}

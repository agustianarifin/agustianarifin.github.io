import React from 'react';

/**
 * #about: Clean Monumental Vertical Editorial Section:
 * - Centered Oswald uppercase "ABOUT ME" gradient wordmark layered behind the approved 2D photo sticker
 * - Warm Mulish editorial bio description directly below the sticker
 * - Triple-dot "Biografi Lengkap" button opening the full biography + Keahlian & Teknologi detail view
 */
export default function AboutSection({ onOpenDetail }) {
  return (
    <section
      id="about"
      aria-labelledby="heading-tentang"
      className="flex min-h-dvh flex-col justify-center py-20 sm:py-24"
    >
      <div className="relative mx-auto flex flex-col items-center">
        {/* 1. Layered Stage: Monumental "ABOUT ME" Wordmark Behind the Photo Sticker */}
        <div className="relative flex w-full flex-col items-center justify-center pt-1">
          <h2
            id="heading-tentang"
            className="font-hero pointer-events-none absolute top-0 left-1/2 z-0 m-0 w-full -translate-x-1/2 text-center text-[clamp(4.4rem,17vw,12.25rem)] leading-[0.88] font-bold tracking-[-0.025em] whitespace-nowrap uppercase select-none"
          >
            <span className="about-me-gradient">About Me</span>
          </h2>

          <figure
            data-testid="about-photo-sticker"
            className="relative z-10 mt-[clamp(2.2rem,5.4vw,4.35rem)]"
          >
            <img
              src="/images/about-photo-sticker.webp"
              alt="Stiker foto Agustian Arifin"
              width="760"
              height="633"
              loading="lazy"
              decoding="async"
              className="aspect-[760/633] h-auto w-[235px] select-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-1 sm:w-[295px] lg:w-[340px]"
              style={{
                filter: 'drop-shadow(0 18px 30px rgba(13, 21, 34, 0.24))',
              }}
            />
          </figure>
        </div>

        {/* 2. Editorial Bio Description Directly Below the Sticker */}
        <div className="mt-8 max-w-2xl space-y-4 text-center text-[15px] leading-[1.82] text-[var(--text-secondary)] sm:mt-10 sm:text-base">
          <p>
            Saya merancang dan membangun aplikasi web skala produksi dengan kombinasi{' '}
            <strong className="font-semibold text-[var(--text-primary)]">
              Laravel, Inertia.js, React, TypeScript, dan Tailwind CSS
            </strong>
            . Fokus utama saya adalah menyederhanakan alur bisnis dan birokrasi yang rumit menjadi antarmuka yang cepat, aman, serta mudah dirawat tim.
          </p>
          <p>
            Proyek yang saya tangani bersentuhan langsung dengan operasional nyata: mulai dari sistem informasi e-Government berbasis peta geospasial (GIS) lintas dinas, digitalisasi akuntansi koperasi terpublikasi ilmiah, hingga platform bimbel &amp; ujian CBT modular dengan payment gateway otomatis.
          </p>
        </div>

        {/* 3. Triple-Dot Trigger to Full Biography + Keahlian & Teknologi Detail Page */}
        <div className="mt-8">
          <button
            type="button"
            data-testid="more-tentang-btn"
            onClick={onOpenDetail}
            className="btn-crystal-glass inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full px-5 text-xs font-semibold"
          >
            <span>Biografi Lengkap</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="5" cy="12" r="1.85" />
              <circle cx="12" cy="12" r="1.85" />
              <circle cx="19" cy="12" r="1.85" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

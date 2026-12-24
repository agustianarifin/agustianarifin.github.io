import React, { useEffect, useRef } from 'react';
import { TechTag } from './TechIcon';

/**
 * Full-page dedicated Career Timeline view (Cyan-Sky Chronicle background).
 */
export default function ExperienceDetailPage({
  experiences,
  theme = 'light',
  isSuspended = false,
  onClose,
  onSelectExperience,
  onNavigateSection,
}) {
  const backBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (isSuspended) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isSuspended]);

  const isDark = theme === 'dark';
  const pageBackground = isDark
    ? 'radial-gradient(circle at 86% 12%, rgba(56, 189, 248, 0.20) 0%, transparent 45%), radial-gradient(circle at 10% 85%, rgba(14, 165, 233, 0.14) 0%, transparent 44%), #06101b'
    : 'radial-gradient(circle at 86% 12%, rgba(14, 165, 233, 0.14) 0%, transparent 46%), radial-gradient(circle at 10% 85%, rgba(2, 132, 199, 0.09) 0%, transparent 44%), #edf7fc';

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-testid="section-detail-pengalaman"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-all-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ background: pageBackground }}
    >
      {/* Sticky Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{
          backgroundColor: isDark
            ? 'rgba(6, 16, 27, 0.88)'
            : 'rgba(237, 247, 252, 0.88)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <button
            ref={backBtnRef}
            type="button"
            onClick={onClose}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Portofolio</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono-code hidden text-xs font-semibold text-[var(--text-muted)] sm:inline">
              02 · Linimasa Pengalaman ({experiences.length} Peran)
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman linimasa pengalaman"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Vertical Editorial Career Timeline */}
      <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-[var(--border-glass)] pb-8">
          <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-exp)] uppercase">
            Riwayat Profesional Lengkap · 2023 - Sekarang
          </span>
          <h1
            id="exp-all-title"
            className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            Linimasa Pengalaman Rekayasa
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Seluruh rekam jejak pengembangan aplikasi produksi lintas sektor: e-Government GIS, platform CBT modular, sistem akuntansi koperasi terpublikasi ilmiah, hingga optimasi REST API.
          </p>
        </header>

        <ol className="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-[var(--border-glass-strong)] sm:before:left-[185px]">
          {experiences.map((exp, index) => {
            const isCurrent = /sekarang/i.test(exp.periodLabel);
            return (
              <li
                key={exp.id}
                className="relative grid gap-3 pl-10 sm:grid-cols-12 sm:gap-6 sm:pl-0"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-[10px] z-10 h-3 w-3 rounded-full border-2 border-[var(--accent-exp)] bg-[var(--bg-card-solid)] sm:left-[180px]"
                />

                {/* Left Period Column */}
                <div className="sm:col-span-3 sm:pr-6 sm:pt-4 sm:text-right">
                  <p className="font-mono-code text-xs font-bold text-[var(--text-primary)]">
                    {exp.periodLabel}
                  </p>
                  <p className="font-mono-code mt-0.5 text-[11px] text-[var(--text-muted)]">
                    0{index + 1} / 0{experiences.length}
                  </p>
                  {isCurrent ? (
                    <span
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--status-active-bg)',
                        color: 'var(--status-active-text)',
                        borderColor: 'var(--status-active-border)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--status-active-dot)' }}
                      />
                      Aktif
                    </span>
                  ) : null}
                </div>

                {/* Right Detail Card */}
                <div className="crystal-card rounded-2xl p-5 sm:col-span-9 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h2>
                      <p className="mt-0.5 text-sm font-semibold text-[var(--accent-exp)]">
                        {exp.company}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => onSelectExperience(exp, e)}
                      className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
                    >
                      <span>Buka Fokus Peran</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>

                  <ul className="fancy-list mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <ul
                    className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-glass)] pt-4"
                    aria-label="Teknologi digunakan"
                  >
                    {exp.technologies.map((tech) => (
                      <TechTag key={tech} as="li" label={tech} variant="compact" />
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-7">
          <button
            type="button"
            onClick={onClose}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Ringkasan</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('project')}
            className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span>Lanjut ke Proyek</span>
            <span aria-hidden="true">→</span>
          </button>
        </footer>
      </article>
    </div>
  );
}

import React, { useEffect, useRef } from 'react';
import { TechTag } from './TechIcon';

/**
 * Full-screen dedicated Experience Detail Page view (Light + Dark mode aware).
 */
export default function ExperienceDrawer({
  item,
  theme = 'light',
  onClose,
  onNavigateExperience,
  allExperiences = [],
}) {
  const backBtnRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [item?.id]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const isDark = theme === 'dark';
  const pageBg = isDark ? '#080d18' : '#f3f8ff';
  const topBarBg = isDark
    ? 'rgba(8, 13, 24, 0.90)'
    : 'rgba(243, 248, 255, 0.90)';

  const currentIndex = allExperiences.findIndex((exp) => exp.id === item.id);
  const prevExp = currentIndex > 0 ? allExperiences[currentIndex - 1] : null;
  const nextExp =
    currentIndex < allExperiences.length - 1
      ? allExperiences[currentIndex + 1]
      : null;
  const isCurrent = /sekarang/i.test(item.periodLabel);

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      data-testid="experience-full-page"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-page-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ backgroundColor: pageBg }}
    >
      {/* Sticky Full-Page Top Navigation Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{ backgroundColor: topBarBg }}
      >
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5 sm:px-8">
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
              Pengalaman · 0{currentIndex + 1} / 0{allExperiences.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman detail pengalaman"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Full-Page Editorial Content */}
      <article
        key={item.id}
        className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14"
      >
        <header className="border-b border-[var(--border-glass)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              {item.periodLabel}
            </span>
            {isCurrent ? (
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold"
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
                Peran Aktif Saat Ini
              </span>
            ) : null}
          </div>

          <h1
            id="exp-page-title"
            className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            {item.role}
          </h1>
          <p className="mt-1.5 text-lg font-semibold text-[var(--accent-exp)] sm:text-xl">
            {item.company}
          </p>

          {item.highlight ? (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {item.highlight}
            </p>
          ) : null}
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <div className="crystal-card rounded-2xl p-6 sm:p-7 md:col-span-8">
            <h2 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Kontribusi &amp; Pencapaian Teknis
            </h2>
            <ul className="fancy-list mt-4 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          <aside className="crystal-card rounded-2xl p-6 md:col-span-4">
            <h2 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Tech Stack Utama
            </h2>
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label="Teknologi yang digunakan"
            >
              {item.technologies.map((tech) => (
                <TechTag key={tech} as="li" label={tech} variant="drawer" />
              ))}
            </ul>
          </aside>
        </div>

        {/* Bottom Prev / Next Full-Page Navigation */}
        <nav
          aria-label="Navigasi antar pengalaman"
          className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-8"
        >
          <button
            type="button"
            disabled={!prevExp}
            onClick={() => prevExp && onNavigateExperience(prevExp)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span aria-hidden="true">‹</span>
            <span>{prevExp ? prevExp.company : 'Pengalaman Sebelumnya'}</span>
          </button>

          <button
            type="button"
            disabled={!nextExp}
            onClick={() => nextExp && onNavigateExperience(nextExp)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span>{nextExp ? nextExp.company : 'Pengalaman Berikutnya'}</span>
            <span aria-hidden="true">›</span>
          </button>
        </nav>
      </article>
    </div>
  );
}

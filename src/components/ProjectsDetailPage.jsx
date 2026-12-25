import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TechTag } from './TechIcon';

const PROJECT_FILTERS = [
  { id: 'all', label: 'Semua', match: () => true },
  {
    id: 'egov',
    label: 'e-Gov & GIS',
    match: (p) => /e-government|ketenagakerjaan/i.test(p.category),
  },
  {
    id: 'edutech',
    label: 'EduTech & FinTech',
    match: (p) => /edutech|fintech/i.test(p.category),
  },
  {
    id: 'systems',
    label: 'Analitik & Keuangan',
    match: (p) => /lingkungan|keuangan/i.test(p.category),
  },
];

/**
 * Full-page dedicated Projects Showcase Archive (Indigo Studio Gallery background).
 */
export default function ProjectsDetailPage({
  projects,
  theme = 'light',
  isSuspended = false,
  onClose,
  onSelectProject,
  onNavigateSection,
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const backBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (isSuspended) return undefined;
    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
      ) {
        return;
      }
      const scroller = scrollRef.current;
      if (!scroller) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        scroller.scrollBy({ top: 185, behavior: 'smooth' });
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        scroller.scrollBy({ top: -185, behavior: 'smooth' });
      } else if (event.key === 'PageDown') {
        event.preventDefault();
        scroller.scrollBy({
          top: Math.round(window.innerHeight * 0.78),
          behavior: 'smooth',
        });
      } else if (event.key === 'PageUp') {
        event.preventDefault();
        scroller.scrollBy({
          top: -Math.round(window.innerHeight * 0.78),
          behavior: 'smooth',
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isSuspended]);

  const filterCounts = useMemo(() => {
    const counts = {};
    PROJECT_FILTERS.forEach((f) => {
      counts[f.id] = projects.filter(f.match).length;
    });
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(() => {
    const current =
      PROJECT_FILTERS.find((f) => f.id === activeFilter) || PROJECT_FILTERS[0];
    return projects.filter(current.match);
  }, [projects, activeFilter]);

  const isDark = theme === 'dark';
  const pageBackground = isDark
    ? 'radial-gradient(circle at 20% 10%, rgba(99, 102, 241, 0.22) 0%, transparent 45%), radial-gradient(circle at 85% 88%, rgba(79, 70, 229, 0.16) 0%, transparent 46%), #08091b'
    : 'radial-gradient(circle at 20% 10%, rgba(79, 70, 229, 0.12) 0%, transparent 46%), radial-gradient(circle at 85% 88%, rgba(99, 102, 241, 0.10) 0%, transparent 46%), #eff1fd';

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-testid="section-detail-proyek"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projects-all-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ background: pageBackground }}
    >
      {/* Sticky Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{
          backgroundColor: isDark
            ? 'rgba(8, 9, 27, 0.88)'
            : 'rgba(239, 241, 253, 0.88)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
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
              02 · Arsip Proyek ({projects.length} Studi Kasus)
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman arsip proyek"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Filterable 2-Column Editorial Case Study Gallery */}
      <article className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-glass)] pb-8">
          <div>
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-proj)] uppercase">
              Galeri Studi Kasus Produksi
            </span>
            <h1
              id="projects-all-title"
              className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              Seluruh Proyek &amp; Arsitektur Sistem
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Klik kartu proyek mana pun untuk membuka studi kasus teknis lengkap berisi diagram arsitektur, tantangan, solusi rekayasa, dan cuplikan kode inti.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold ${
                    isSelected
                      ? 'btn-crystal-primary'
                      : 'btn-crystal-glass'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`font-mono-code text-[11px] ${
                      isSelected ? 'opacity-80' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {filterCounts[filter.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="crystal-card group flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5"
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => onSelectProject(project, e)}
                  aria-label={`Buka studi kasus ${project.title}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[var(--bg-stage)] text-left"
                >
                  {project.stageImage ? (
                    <img
                      src={project.stageImage}
                      alt=""
                      aria-hidden="true"
                      width="960"
                      height="540"
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isDark ? 'opacity-30' : 'opacity-85'
                      }`}
                    />
                  ) : null}
                  <div className="relative z-10 flex h-full w-full items-center justify-center p-4">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width="800"
                      height="520"
                      loading="lazy"
                      className="max-h-full w-auto max-w-[90%] rounded-lg border border-white/25 bg-[#0d0d11] object-contain shadow-xl transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="mt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)] uppercase">
                      {project.category} · {project.year}
                    </span>
                    <span className="font-mono-code rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                      {project.statusBadge}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                    <button
                      type="button"
                      onClick={(e) => onSelectProject(project, e)}
                      className="text-left transition-colors hover:text-[var(--accent-proj)]"
                    >
                      {project.title}
                    </button>
                  </h2>

                  <p className="mt-1 text-xs font-semibold text-[var(--accent-proj)]">
                    {project.editorialTag}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Teknologi proyek">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <TechTag key={tech} as="li" label={tech} variant="compact" />
                  ))}
                  {project.techStack.length > 4 ? (
                    <li className="font-mono-code rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                      +{project.techStack.length - 4}
                    </li>
                  ) : null}
                </ul>

                <button
                  type="button"
                  onClick={(e) => onSelectProject(project, e)}
                  className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
                >
                  <span>Studi Kasus</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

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
            onClick={() => onNavigateSection('product')}
            className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span>Lanjut ke Produk</span>
            <span aria-hidden="true">→</span>
          </button>
        </footer>
      </article>
    </div>
  );
}

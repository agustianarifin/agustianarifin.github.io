import React, { useEffect, useRef, useState } from 'react';
import { TechTag } from './TechIcon';

const TABS = [
  { id: 'overview', label: 'Ringkasan' },
  { id: 'architecture', label: 'Arsitektur' },
  { id: 'code', label: 'Kode Inti' },
];

function renderHighlightedCodeLine(line) {
  const tokenRegex =
    /('(?:\\'|[^'])*'|\b(?:public|function|return|if|fn|use|new|array|empty|print)\b|\$[a-zA-Z_]\w*|\b[A-Z][a-zA-Z0-9_]*\b)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let cls = 'text-zinc-100';
    if (token.startsWith("'")) {
      cls = 'text-emerald-300';
    } else if (token.startsWith('$')) {
      cls = 'text-amber-300';
    } else if (/^[A-Z]/.test(token)) {
      cls = 'text-sky-300';
    } else {
      cls = 'text-indigo-300 font-medium';
    }

    parts.push(
      <span key={`${match.index}-${token}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : ' ';
}

/**
 * Full-screen dedicated Project Case Study Page view (Light + Dark mode aware).
 */
export default function ProjectDrawer({
  item,
  theme = 'light',
  onClose,
  onNavigateProject,
  allProjects = [],
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [actionNotice, setActionNotice] = useState('');
  const [codeCopied, setCodeCopied] = useState(false);

  const backBtnRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const tabRefs = useRef([]);

  const currentIndex = item
    ? allProjects.findIndex((p) => p.id === item.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  useEffect(() => {
    setActiveTab('overview');
    setActionNotice('');
    setCodeCopied(false);
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [item?.id]);

  useEffect(() => {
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
      const scroller = scrollContainerRef.current;
      if (event.key === 'ArrowDown' && scroller) {
        event.preventDefault();
        scroller.scrollBy({ top: 185, behavior: 'smooth' });
      } else if (event.key === 'ArrowUp' && scroller) {
        event.preventDefault();
        scroller.scrollBy({ top: -185, behavior: 'smooth' });
      } else if (event.key === 'PageDown' && scroller) {
        event.preventDefault();
        scroller.scrollBy({
          top: Math.round(window.innerHeight * 0.78),
          behavior: 'smooth',
        });
      } else if (event.key === 'PageUp' && scroller) {
        event.preventDefault();
        scroller.scrollBy({
          top: -Math.round(window.innerHeight * 0.78),
          behavior: 'smooth',
        });
      } else if (event.key === 'ArrowRight' && nextProject) {
        event.preventDefault();
        onNavigateProject?.(nextProject);
      } else if (event.key === 'ArrowLeft' && prevProject) {
        event.preventDefault();
        onNavigateProject?.(prevProject);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigateProject, prevProject, nextProject]);

  if (!item) return null;

  const isDark = theme === 'dark';
  const pageBg = isDark ? '#090c1a' : '#f4f6ff';
  const topBarBg = isDark
    ? 'rgba(9, 12, 26, 0.90)'
    : 'rgba(244, 246, 255, 0.90)';

  const activeTabIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );

  const handleTabSwitch = (tabId) => {
    if (tabId === activeTab) return;
    setActiveTab(tabId);
    setCodeCopied(false);
  };

  const handleTabKeyDown = (event, idx) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + TABS.length) % TABS.length;
    handleTabSwitch(TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleCopyCode = async () => {
    const snippetText = (item.codeSnippet || []).join('\n');
    try {
      await navigator.clipboard.writeText(snippetText);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      setActionNotice('Tidak dapat mengakses clipboard browser.');
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      data-testid="project-full-page"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ backgroundColor: pageBg }}
    >
      {/* Sticky Full-Page Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{ backgroundColor: topBarBg }}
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
              Proyek · 0{currentIndex + 1} / 0{allProjects.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman detail proyek"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Full-Page Case Study Content */}
      <article
        key={item.id}
        className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14"
      >
        <header className="border-b border-[var(--border-glass)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              {item.category} · {item.year}
            </span>
            <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-card)] px-3 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
              {item.statusBadge || 'Studi Kasus Produksi'}
            </span>
          </div>

          <h1
            id="drawer-title"
            className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            {item.title}
          </h1>
          <p className="mt-1.5 text-base font-semibold text-[var(--accent-proj)] sm:text-lg">
            {item.editorialTag}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {/* WAI-ARIA Tab Switcher */}
            <div
              className="relative grid w-full max-w-[360px] grid-cols-3 rounded-full border border-[var(--border-glass)] bg-[var(--bg-card)] p-1"
              role="tablist"
              aria-label="Tab inspeksi detail proyek"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[var(--btn-primary-bg)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translate3d(${activeTabIndex * 100}%, 0, 0)`,
                }}
              />

              {TABS.map((tab, idx) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleTabSwitch(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`relative z-10 min-h-[40px] rounded-full px-3 text-xs font-semibold transition-colors duration-200 ${
                      isSelected
                        ? 'text-[var(--btn-primary-text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Deployment / Repo Actions */}
            <div className="flex flex-wrap gap-2">
              {item.liveUrl ? (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-xs font-semibold"
                >
                  {item.liveLabel || 'Buka Tautan Proyek'} ↗
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setActionNotice(
                      item.liveNotice ||
                        `Akses untuk "${item.title}" berada pada jaringan internal klien/instansi.`
                    )
                  }
                  className="btn-crystal-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-xs font-semibold"
                >
                  Status Deployment
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setActionNotice(
                    item.repoNotice ||
                      `Kode sumber berada pada repositori privat (${item.repoUrl}).`
                  )
                }
                className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-xs font-semibold"
              >
                Info Repositori
              </button>
            </div>
          </div>

          {actionNotice ? (
            <div
              role="status"
              className="mt-4 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--bg-card)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
            >
              {actionNotice}
            </div>
          ) : null}
        </header>

        {/* Tab Body */}
        <div key={`${item.id}-${activeTab}`} className="mt-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-stage)] p-5 sm:p-8">
                {item.stageImage ? (
                  <img
                    src={item.stageImage}
                    alt=""
                    aria-hidden="true"
                    width="960"
                    height="540"
                    className={`absolute inset-0 h-full w-full object-cover ${
                      isDark ? 'opacity-28' : 'opacity-80'
                    }`}
                  />
                ) : null}
                <div className="relative z-10 mx-auto max-w-2xl">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width="800"
                    height="520"
                    className="h-auto w-full rounded-xl border border-white/25 bg-[#0d0d11] object-cover shadow-[0_24px_56px_-18px_rgba(15,23,42,0.55)]"
                  />
                </div>
              </div>

              <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {item.summary}
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="crystal-card rounded-2xl p-6">
                  <h2 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    Tantangan Teknis
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.curatorProblem}
                  </p>
                </div>

                <div className="crystal-card rounded-2xl p-6">
                  <h2 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                    Solusi Rekayasa Full-Stack
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.curatorSolution}
                  </p>
                </div>
              </div>

              <div className="crystal-card rounded-2xl p-6">
                <h2 className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Teknologi yang Digunakan
                </h2>
                <ul
                  className="mt-3.5 flex flex-wrap gap-2"
                  aria-label="Teknologi yang digunakan"
                >
                  {item.techStack.map((tech) => (
                    <TechTag key={tech} as="li" label={tech} variant="drawer" />
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                Lapisan arsitektur sistem dari antarmuka, otorisasi, hingga penyimpanan data:
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {item.architectureNodes.map((node, index) => (
                  <div
                    key={node.layer}
                    className="crystal-card rounded-2xl p-5"
                  >
                    <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-proj)] uppercase">
                      0{index + 1} · {node.layer}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                      {node.tech}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                Cuplikan implementasi inti pada proyek {item.title}:
              </p>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141418] text-zinc-100 shadow-sm">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1c1c22] px-5 py-3">
                  <span className="font-mono-code text-xs font-medium text-zinc-300">
                    PHP · Laravel
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-live="polite"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 font-mono-code text-xs font-medium text-zinc-100 transition hover:bg-white/15"
                  >
                    <span>{codeCopied ? 'Tersalin ✓' : 'Salin Kode'}</span>
                  </button>
                </div>

                <div className="overflow-x-auto p-5 font-mono-code text-xs leading-6 sm:text-[13px]">
                  {item.codeSnippet.map((line, i) => (
                    <div
                      key={`${item.id}-line-${i}`}
                      className="flex hover:bg-white/5"
                    >
                      <span className="w-9 shrink-0 pr-4 text-right text-zinc-500 select-none">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">
                        {renderHighlightedCodeLine(line)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Prev / Next Full-Page Project Navigation */}
        <nav
          aria-label="Navigasi antar proyek"
          className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-8"
        >
          <button
            type="button"
            disabled={!prevProject}
            onClick={() => prevProject && onNavigateProject(prevProject)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span aria-hidden="true">‹</span>
            <span>{prevProject ? prevProject.title : 'Proyek Sebelumnya'}</span>
          </button>

          <button
            type="button"
            disabled={!nextProject}
            onClick={() => nextProject && onNavigateProject(nextProject)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span>{nextProject ? nextProject.title : 'Proyek Berikutnya'}</span>
            <span aria-hidden="true">›</span>
          </button>
        </nav>
      </article>
    </div>
  );
}

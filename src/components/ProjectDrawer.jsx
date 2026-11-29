import React, { useEffect, useRef, useState } from 'react';

const TABS = [
  { id: 'overview', label: 'Ringkasan' },
  { id: 'architecture', label: 'Arsitektur' },
  { id: 'code', label: 'Kode Inti' },
];

export default function ProjectDrawer({
  item,
  onClose,
  onNavigateProject,
  allProjects = [],
}) {
  const [renderedItem, setRenderedItem] = useState(item);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [actionNotice, setActionNotice] = useState('');
  const [contentKey, setContentKey] = useState(0);
  const closeBtnRef = useRef(null);

  // Keep renderedItem mounted for 380ms on close so the slide-out transition completes before unmount.
  useEffect(() => {
    let raf1;
    let raf2;
    let timer;

    if (item) {
      setRenderedItem(item);
      setActiveTab('overview');
      setActionNotice('');
      setContentKey((prev) => prev + 1);

      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsVisible(true);
          closeBtnRef.current?.focus();
        });
      });
    } else {
      setIsVisible(false);
      timer = window.setTimeout(() => {
        setRenderedItem(null);
      }, 380);
    }

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (timer) window.clearTimeout(timer);
    };
  }, [item]);

  useEffect(() => {
    if (!renderedItem) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [renderedItem, onClose]);

  if (!renderedItem) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === renderedItem.id);
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const activeTabIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );

  const handleTabSwitch = (tabId) => {
    if (tabId === activeTab) return;
    setActiveTab(tabId);
    setContentKey((prev) => prev + 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/40 backdrop-blur-[3px] transition-opacity duration-380 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        data-lenis-prevent
        className={`relative z-10 m-2 flex h-[calc(100dvh-16px)] w-full max-w-[540px] flex-col overflow-hidden rounded-[22px] border border-[#e4e7ec] bg-[#f8f9fb] text-[#09090b] shadow-[0_25px_70px_-15px_rgba(9,9,11,0.22)] transition-all duration-420 ease-[cubic-bezier(0.32,0.72,0,1)] sm:m-3 sm:h-[calc(100dvh-24px)] ${
          isVisible
            ? 'translate-x-0 scale-100 opacity-100'
            : 'translate-x-[104%] scale-[0.98] opacity-0'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#e4e7ec] bg-white px-6 pt-6 pb-4">
          <div
            key={`hdr-${renderedItem.id}`}
            className="drawer-stagger-item"
            style={{ animationDelay: '40ms' }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                {renderedItem.category}
              </span>
              <span className="rounded-full border border-[#e4e7ec] bg-[#f1f3f7] px-2.5 py-0.5 text-[11px] font-medium text-[#334155]">
                {renderedItem.statusBadge || 'Studi Kasus Produksi'}
              </span>
            </div>
            <h2
              id="drawer-title"
              className="font-display mt-1.5 text-xl font-bold tracking-tight text-[#09090b] sm:text-2xl"
            >
              {renderedItem.title}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#3f3f46]">
              {renderedItem.editorialTag} ({renderedItem.year})
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup panel detail"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#e4e7ec] bg-[#f8f9fb] text-sm font-medium text-[#09090b] transition-all duration-200 hover:rotate-90 hover:bg-[#09090b] hover:text-white active:scale-95"
          >
            ✕
          </button>
        </div>

        <div className="flex justify-center border-b border-[#e4e7ec] bg-[#f1f3f7] px-6 py-3">
          <div
            className="relative grid w-full max-w-[360px] grid-cols-3 rounded-full border border-[#e4e7ec] bg-white p-1"
            role="tablist"
            aria-label="Tab inspeksi detail"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-full bg-[#09090b] shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(${activeTabIndex * 100}%, 0, 0)`,
              }}
            />

            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`relative z-10 min-h-[36px] rounded-full px-3 text-xs font-semibold transition-colors duration-200 ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#525252] hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={`body-${renderedItem.id}-${activeTab}-${contentKey}`}
          data-lenis-prevent
          className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-5"
        >
          {activeTab === 'overview' && (
            <>
              <div
                className="drawer-stagger-item overflow-hidden rounded-xl border border-black/15 bg-[#0d0d11] shadow-md"
                style={{ animationDelay: '60ms' }}
              >
                <img
                  src={renderedItem.image}
                  alt={renderedItem.imageAlt}
                  width="800"
                  height="520"
                  className="drawer-image-reveal h-auto w-full object-cover"
                />
              </div>

              <p
                className="drawer-stagger-item text-sm leading-relaxed text-[#3f3f46]"
                style={{ animationDelay: '110ms' }}
              >
                {renderedItem.summary}
              </p>

              <div className="space-y-3">
                <div
                  className="drawer-stagger-item rounded-xl border border-black/10 bg-white p-4 shadow-2xs"
                  style={{ animationDelay: '160ms' }}
                >
                  <span className="font-mono-code text-[11px] font-semibold text-[#525252] uppercase">
                    Tantangan Teknis
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3f3f46] sm:text-sm">
                    {renderedItem.curatorProblem}
                  </p>
                </div>

                <div
                  className="drawer-stagger-item rounded-xl border border-black/10 bg-white p-4 shadow-2xs"
                  style={{ animationDelay: '210ms' }}
                >
                  <span className="font-mono-code text-[11px] font-semibold text-[#111111] uppercase">
                    Solusi Rekayasa Fullstack
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3f3f46] sm:text-sm">
                    {renderedItem.curatorSolution}
                  </p>
                </div>
              </div>

              <div
                className="drawer-stagger-item"
                style={{ animationDelay: '260ms' }}
              >
                <span className="font-mono-code text-[11px] font-semibold text-[#525252] uppercase">
                  Teknologi yang Digunakan
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {renderedItem.techStack.map((tech, idx) => (
                    <span
                      key={tech}
                      className="drawer-stagger-item rounded-full border border-black/15 bg-white px-3 py-1 font-mono-code text-xs font-medium text-[#111111]"
                      style={{ animationDelay: `${280 + idx * 35}ms` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-3">
              <p
                className="drawer-stagger-item text-xs text-[#525252] sm:text-sm"
                style={{ animationDelay: '50ms' }}
              >
                Lapisan arsitektur sistem dari ingress API hingga penyimpanan data:
              </p>
              {renderedItem.architectureNodes.map((node, index) => (
                <div
                  key={node.layer}
                  className="drawer-stagger-item rounded-xl border border-black/10 bg-white p-4 shadow-2xs transition hover:border-black/30"
                  style={{ animationDelay: `${90 + index * 60}ms` }}
                >
                  <span className="text-xs font-semibold text-[#64748b] uppercase tracking-wider">
                    {node.layer}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0f172a]">
                    {node.tech}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'code' && (
            <div className="space-y-3">
              <p
                className="drawer-stagger-item text-xs text-[#525252] sm:text-sm"
                style={{ animationDelay: '50ms' }}
              >
                Cuplikan implementasi inti pada proyek {renderedItem.title}:
              </p>
              <div
                className="drawer-stagger-item overflow-x-auto rounded-xl border border-black/15 bg-[#141418] p-4 font-mono-code text-xs leading-6 text-zinc-100 shadow-inner"
                style={{ animationDelay: '100ms' }}
              >
                {renderedItem.codeSnippet.map((line, i) => (
                  <div
                    key={`${renderedItem.id}-line-${i}`}
                    className="drawer-stagger-item flex hover:bg-white/5"
                    style={{ animationDelay: `${120 + i * 25}ms` }}
                  >
                    <span className="w-8 shrink-0 pr-3 text-right text-zinc-400 select-none">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {actionNotice && (
            <div
              role="status"
              className="drawer-stagger-item rounded-xl border border-black/20 bg-white p-3.5 text-xs leading-relaxed text-[#111111]"
            >
              {actionNotice}
            </div>
          )}
        </div>

        <div className="border-t border-black/10 bg-white px-6 py-4">
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-2.5">
              {renderedItem.liveUrl ? (
                <a
                  href={renderedItem.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#111111] px-4 py-2 text-center text-xs font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
                >
                  {renderedItem.liveLabel || 'Buka Tautan Proyek'}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setActionNotice(
                      renderedItem.liveNotice ||
                        `Akses untuk "${renderedItem.title}" berada pada jaringan internal klien/instansi.`
                    )
                  }
                  className="min-h-[44px] flex-1 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 active:scale-[0.98]"
                >
                  Status Deployment
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setActionNotice(
                    renderedItem.repoNotice ||
                      `Kode sumber berada pada repositori privat (${renderedItem.repoUrl}).`
                  )
                }
                className="min-h-[44px] flex-1 rounded-full border border-black/20 bg-[#f6f4ef] px-4 py-2 text-xs font-semibold text-[#111111] transition hover:bg-[#ede9e0] active:scale-[0.98]"
              >
                Info Repositori
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={!prevProject}
                onClick={() => prevProject && onNavigateProject(prevProject)}
                className="min-h-[40px] rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium text-[#3f3f46] transition hover:border-black/40 hover:text-[#111111] disabled:opacity-35"
              >
                ‹ Proyek Sebelumnya
              </button>
              <button
                type="button"
                disabled={!nextProject}
                onClick={() => nextProject && onNavigateProject(nextProject)}
                className="min-h-[40px] rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-medium text-[#3f3f46] transition hover:border-black/40 hover:text-[#111111] disabled:opacity-35"
              >
                Proyek Berikutnya ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

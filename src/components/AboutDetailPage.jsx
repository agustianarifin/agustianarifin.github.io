import React, { useEffect, useRef, useState } from 'react';
import TechIcon from './TechIcon';

const AI_TOPICS = ['Prompt Engineering', 'Agentic Coding', 'Workflow Automation'];

function LevelGauge({ label = 'Menengah', filled = 2, total = 3, isAi = false }) {
  return (
    <div
      role="meter"
      aria-label={`Tingkat keahlian: ${label} (${filled} dari ${total})`}
      aria-valuenow={filled}
      aria-valuemin={0}
      aria-valuemax={total}
      className="inline-flex shrink-0 items-center gap-2"
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: total }).map((_, idx) => {
          const isFilled = idx < filled;
          return (
            <span
              key={idx}
              className={`h-1.5 w-4 rounded-full transition-colors duration-300 ${
                isFilled ? '' : 'bg-[var(--border-glass-strong)] opacity-45'
              }`}
              style={
                isFilled
                  ? isAi
                    ? {
                        background:
                          idx === 0
                            ? 'linear-gradient(90deg, #7cd7ed, #73a2d1)'
                            : 'linear-gradient(90deg, #73a2d1, #a9a2de)',
                      }
                    : { backgroundColor: 'var(--accent-primary)' }
                  : undefined
              }
            />
          );
        })}
      </span>
      <span className="font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
        {label}
      </span>
    </div>
  );
}

/**
 * Full-page dedicated About & Complete Tech Stack view (Blueprint Slate-Cobalt theme).
 */
export default function AboutDetailPage({
  profile,
  skillCategories,
  theme = 'light',
  onClose,
  onNavigateSection,
}) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const hoverClearTimerRef = useRef(null);
  const backBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hoverClearTimerRef.current) {
        window.clearTimeout(hoverClearTimerRef.current);
      }
    };
  }, []);

  const handleSkillEnter = (item, category) => {
    if (hoverClearTimerRef.current) {
      window.clearTimeout(hoverClearTimerRef.current);
      hoverClearTimerRef.current = null;
    }
    setHoveredSkill({ ...item, category });
  };

  const handleSkillLeave = () => {
    if (hoverClearTimerRef.current) {
      window.clearTimeout(hoverClearTimerRef.current);
    }
    hoverClearTimerRef.current = window.setTimeout(() => {
      setHoveredSkill(null);
      hoverClearTimerRef.current = null;
    }, 95);
  };

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (event.key === 'Escape') {
        if (selectedSkill) {
          setSelectedSkill(null);
        } else {
          onClose();
        }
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
  }, [onClose, selectedSkill]);

  const isDark = theme === 'dark';
  const activeSkill = hoveredSkill || selectedSkill;
  const totalSkills = skillCategories.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const pageBackground = isDark
    ? 'radial-gradient(circle at 12% 14%, rgba(37, 99, 235, 0.22) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(56, 189, 248, 0.14) 0%, transparent 42%), #070c1a'
    : 'radial-gradient(circle at 12% 14%, rgba(37, 99, 235, 0.12) 0%, transparent 46%), radial-gradient(circle at 88% 82%, rgba(14, 165, 233, 0.10) 0%, transparent 44%), #eef3fc';

  const gridOverlay = isDark
    ? 'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px)'
    : 'linear-gradient(to right, rgba(30, 58, 138, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 58, 138, 0.05) 1px, transparent 1px)';

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-testid="section-detail-tentang"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-detail-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ background: pageBackground }}
    >
      {/* Architectural blueprint dot/grid layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: gridOverlay,
          backgroundSize: '36px 36px',
        }}
      />

      {/* Sticky Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{
          backgroundColor: isDark
            ? 'rgba(7, 12, 26, 0.88)'
            : 'rgba(238, 243, 252, 0.88)',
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
              01 · Tentang &amp; Tech Stack ({totalSkills} Teknologi)
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman detail tentang"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: 2-Column Editorial Bio + Complete Tech Stack Bento */}
      <article className="relative z-10 mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="grid gap-8 border-b border-[var(--border-glass)] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
              Profil Lengkap · {profile.location}
            </span>
            <h1
              id="about-detail-title"
              className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
            >
              {profile.name}
            </h1>
            <p className="mt-1.5 text-base font-semibold text-[var(--text-secondary)]">
              {profile.role}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              <p>
                Saya senang mengubah alur bisnis dan birokrasi yang rumit menjadi aplikasi web yang terasa sederhana saat digunakan. Fokus saya sebagai Full-Stack Web Developer ada di kedua sisi sekaligus: merancang struktur database dan logika backend yang rapi di balik layar, lalu membungkusnya dengan antarmuka yang cepat, bersih, serta nyaman diakses di berbagai perangkat.
              </p>
              <p>
                Sejak mendalami rekayasa perangkat lunak di bangku Informatika Universitas Ahmad Dahlan hingga menangani berbagai sistem skala produksi saat ini, proyek yang saya bangun banyak bersentuhan langsung dengan operasional nyata. Mulai dari memetakan data layanan publik dan sebaran UMKM di atas peta geospasial (GIS), mendigitalkan pembukuan akuntansi koperasi, hingga merancang platform ujian online (CBT) yang terhubung langsung dengan payment gateway dan pencairan komisi otomatis.
              </p>
              <p>
                Sehari-hari saya paling sering merakit sistem menggunakan kombinasi Laravel, Inertia.js, React, TypeScript, dan Tailwind CSS. Buat saya, aplikasi yang bagus bukan cuma soal fitur yang jalan hari ini, tapi juga kode modular yang mudah dirawat tim, kueri database yang hemat beban server, serta keamanan akses data yang ketat.
              </p>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-5">
            <div className="crystal-card rounded-2xl p-5">
              <p className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Pendidikan
              </p>
              <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                Informatika, Universitas Ahmad Dahlan
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Fokus pada Rekayasa Perangkat Lunak, Arsitektur Database Relasional, dan Pengembangan Aplikasi Web Modern.
              </p>
            </div>

            <div className="crystal-card rounded-2xl p-5">
              <p className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Publikasi Ilmiah Terakreditasi
              </p>
              <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                Co-Author · Jurnal Dinamisia Vol. 8 No. 5
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Digitalisasi sistem akuntansi dan manajemen keuangan Koperasi Bank Difabel Yogyakarta.
              </p>
              <a
                href="https://doi.org/10.31849/dinamisia.v8i5.21395"
                target="_blank"
                rel="noreferrer noopener"
                className="highlight-link font-mono-code mt-2.5 inline-block text-xs"
              >
                DOI: 10.31849/dinamisia.v8i5.21395 ↗
              </a>
            </div>

            <div className="crystal-card rounded-2xl p-5">
              <p className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                Prinsip Rekayasa
              </p>
              <ul className="fancy-list mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                <li>Arsitektur modular &amp; RBAC ketat untuk sistem lintas dinas dan multi-peran.</li>
                <li>Optimasi Eloquent &amp; indeks SQL agar respons API tetap cepat di data besar.</li>
                <li>Antarmuka responsif, kontras WCAG AA, dan bersih dari kompleksitas berlebih.</li>
              </ul>
            </div>
          </aside>
        </header>

        {/* Complete 4-Group Tech Stack Grid */}
        <section aria-labelledby="full-stack-heading" className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="full-stack-heading"
                className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]"
              >
                Keahlian &amp; Teknologi Lengkap
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Arahkan atau ketuk ikon untuk melihat peran dan versi teknologi
              </p>
            </div>

            <div aria-live="polite" className="min-h-8">
              {activeSkill ? (
                <div className="crystal-card inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs text-[var(--text-primary)]">
                  <span className="font-bold">{activeSkill.name}</span>
                  {activeSkill.detail ? (
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      · {activeSkill.detail}
                    </span>
                  ) : null}
                  {selectedSkill && !hoveredSkill ? (
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      aria-label="Hapus pilihan teknologi"
                      className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--border-glass)] hover:text-[var(--text-primary)]"
                    >
                      ×
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {skillCategories.map((group) => (
              <div key={group.category} className="crystal-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-glass)] pb-3">
                  <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                    {group.category}
                  </h3>
                  <LevelGauge label="Menengah" filled={2} total={3} />
                </div>

                <ul className="tech-tile-group mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill?.id === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-label={`${item.name} (${item.detail})`}
                          aria-pressed={isSelected}
                          onClick={() =>
                            setSelectedSkill((prev) =>
                              prev?.id === item.id
                                ? null
                                : { ...item, category: group.category }
                            )
                          }
                          onMouseEnter={() =>
                            handleSkillEnter(item, group.category)
                          }
                          onMouseLeave={handleSkillLeave}
                          onFocus={() =>
                            handleSkillEnter(item, group.category)
                          }
                          onBlur={handleSkillLeave}
                          className={`tech-icon-tile inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                            isSelected
                              ? 'border-[var(--accent-primary)] bg-[var(--bg-tile-hover)] text-[var(--text-primary)] ring-2 ring-[var(--accent-primary)]'
                              : 'border-[var(--tile-border)] bg-[var(--bg-tile)] text-[var(--text-primary)] hover:border-[var(--text-primary)] hover:bg-[var(--bg-tile-hover)]'
                          }`}
                        >
                          <TechIcon
                            name={item.icon}
                            color={item.color}
                            size={18}
                          />
                          <span>{item.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* AI Capability Card Matching Detail Grid */}
            <div
              data-testid="about-detail-ai-skill-card"
              className="crystal-card rounded-2xl p-5 sm:col-span-2"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-glass)] pb-3">
                <h3 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  AI
                </h3>
                <LevelGauge label="Menengah" filled={2} total={3} isAi />
              </div>

              <ul
                className="mt-4 flex flex-wrap gap-2.5"
                aria-label="Fokus keahlian AI"
              >
                {AI_TOPICS.map((topic) => (
                  <li
                    key={topic}
                    className="font-ui inline-flex h-10 items-center rounded-xl border border-[var(--tile-border)] bg-[var(--bg-tile)] px-3.5 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom quick jump */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-7">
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

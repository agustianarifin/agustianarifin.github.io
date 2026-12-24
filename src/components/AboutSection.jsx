import React, { useEffect, useState } from 'react';
import TechIcon from './TechIcon';

export default function AboutSection({ skillCategories, onOpenDetail }) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    if (!selectedSkill) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSkill]);

  const activeSkill = hoveredSkill || selectedSkill;
  const totalSkills = (skillCategories || []).reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  const handleToggleSkill = (item, category) => {
    setSelectedSkill((prev) =>
      prev?.id === item.id ? null : { ...item, category }
    );
  };

  return (
    <section
      id="tentang"
      aria-labelledby="heading-tentang"
      className="flex scroll-mt-20 flex-col justify-between gap-5 py-10 lg:min-h-dvh lg:scroll-mt-0 lg:py-16"
    >
      <div className="space-y-5">
        <div
          className="intro-step flex items-center justify-between gap-3"
          style={{ '--intro-delay': '100ms' }}
        >
          <h2
            id="heading-tentang"
            className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase"
          >
            Tentang
          </h2>
          <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
            Profil &amp; {totalSkills} Teknologi
          </span>
        </div>

        <div
          className="intro-step space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
          style={{ '--intro-delay': '160ms' }}
        >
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

        {/* Education & Academic Publication Strip */}
        <dl
          className="intro-step crystal-card grid gap-3 rounded-2xl p-4 sm:grid-cols-2 sm:gap-5 sm:p-5"
          style={{ '--intro-delay': '240ms' }}
        >
          <div>
            <dt className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Pendidikan
            </dt>
            <dd className="mt-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
              Informatika, Universitas Ahmad Dahlan
            </dd>
            <dd className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Rekayasa Perangkat Lunak &amp; Pengembangan Web
            </dd>
          </div>

          <div className="border-t border-[var(--border-glass)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
            <dt className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Publikasi Ilmiah
            </dt>
            <dd className="mt-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
              Co-Author · Jurnal Dinamisia Vol. 8 No. 5
            </dd>
            <dd className="mt-0.5 text-xs">
              <a
                href="https://doi.org/10.31849/dinamisia.v8i5.21395"
                target="_blank"
                rel="noreferrer noopener"
                className="highlight-link font-mono-code text-[11px]"
              >
                DOI: 10.31849/dinamisia.v8i5.21395
              </a>
            </dd>
          </div>
        </dl>

        {/* Full Grouped Tech Stack Icon Grid (all 28 icons visible cleanly) */}
        <div
          className="intro-step crystal-card rounded-2xl p-5"
          style={{ '--intro-delay': '310ms' }}
        >
          <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
            <h3 className="text-[11px] font-bold tracking-widest text-[var(--text-primary)] uppercase">
              Keahlian &amp; Teknologi
            </h3>
            <div aria-live="polite" className="text-xs">
              {activeSkill ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-glass-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs text-[var(--text-primary)]">
                  <span className="font-semibold">{activeSkill.name}</span>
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
                      className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      ×
                    </button>
                  ) : null}
                </div>
              ) : (
                <span className="text-[11px] text-[var(--text-muted)]">
                  Arahkan atau ketuk ikon
                </span>
              )}
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="border-t border-[var(--border-glass)] pt-3"
              >
                <h4 className="font-mono-code mb-2.5 text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill?.id === item.id;
                    return (
                      <li key={item.id} className="relative">
                        <button
                          type="button"
                          aria-label={`${item.name} (${item.detail})`}
                          aria-pressed={isSelected}
                          onClick={() =>
                            handleToggleSkill(item, group.category)
                          }
                          onMouseEnter={() =>
                            setHoveredSkill({ ...item, category: group.category })
                          }
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() =>
                            setHoveredSkill({ ...item, category: group.category })
                          }
                          onBlur={() => setHoveredSkill(null)}
                          className={`tech-icon-tile group/tech relative flex h-10 w-10 items-center justify-center rounded-xl border ${
                            isSelected
                              ? 'border-[var(--accent-primary)] bg-[var(--bg-tile-hover)] ring-2 ring-[var(--accent-primary)]'
                              : 'border-[var(--tile-border)] bg-[var(--bg-tile)] hover:border-[var(--text-primary)] hover:bg-[var(--bg-tile-hover)]'
                          }`}
                        >
                          <TechIcon
                            name={item.icon}
                            color={item.color}
                            size={20}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-full left-1/2 z-40 mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--tooltip-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--tooltip-text)] opacity-0 shadow-md transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100 sm:block"
                          >
                            {item.name}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Selengkapnya Trigger aligned with Left Sidebar bottom action row */}
      <div
        className="intro-step flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4"
        style={{ '--intro-delay': '380ms' }}
      >
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          Biografi lengkap, prinsip rekayasa &amp; daftar teknologi berlabel
        </span>
        <button
          type="button"
          data-testid="more-tentang-btn"
          onClick={onOpenDetail}
          className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
        >
          <span>Selengkapnya</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

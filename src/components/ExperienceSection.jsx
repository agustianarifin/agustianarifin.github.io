import React from 'react';
import { TechTag } from './TechIcon';

const MAX_COMPACT_ITEMS = 4;
const MAX_CARD_TAGS = 4;

export default function ExperienceSection({
  experiences,
  onSelectExperience,
  onOpenDetail,
}) {
  const visibleExperiences = experiences.slice(0, MAX_COMPACT_ITEMS);

  return (
    <section
      id="pengalaman"
      aria-labelledby="heading-pengalaman"
      className="flex scroll-mt-20 flex-col justify-between gap-5 py-10 lg:min-h-dvh lg:scroll-mt-0 lg:py-16"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="heading-pengalaman"
            className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase"
          >
            Pengalaman
          </h2>
          <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
            {visibleExperiences.length} peran terbaru dari {experiences.length} · Klik untuk detail
          </span>
        </div>

        <div className="group/list space-y-3">
          {visibleExperiences.map((exp) => {
            const isCurrent = /sekarang/i.test(exp.periodLabel);
            const visibleTechs = exp.technologies.slice(0, MAX_CARD_TAGS);
            const remainingCount = exp.technologies.length - visibleTechs.length;

            return (
              <article
                key={exp.id}
                className="crystal-card group relative grid gap-2.5 rounded-2xl p-4 transition duration-200 sm:grid-cols-8 sm:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-70"
              >
                <header className="sm:col-span-2 sm:pt-0.5">
                  <p className="font-mono-code text-[11px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                    {exp.periodLabel}
                  </p>
                  {isCurrent ? (
                    <span
                      className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold"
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
                </header>

                <div className="sm:col-span-6">
                  <h3 className="text-sm font-bold leading-snug text-[var(--text-primary)] sm:text-[15px]">
                    <button
                      type="button"
                      onClick={(e) => onSelectExperience(exp, e)}
                      className="text-left transition-colors hover:text-[var(--accent-exp)]"
                    >
                      {exp.role}{' '}
                      <span className="text-[var(--accent-exp)]">
                        · {exp.company}
                      </span>
                    </button>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.highlight}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <ul
                      className="flex flex-wrap items-center gap-1.5"
                      aria-label="Teknologi utama"
                    >
                      {visibleTechs.map((tech) => (
                        <TechTag
                          key={tech}
                          as="li"
                          label={tech}
                          variant="compact"
                        />
                      ))}
                      {remainingCount > 0 ? (
                        <li className="font-mono-code rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                          +{remainingCount}
                        </li>
                      ) : null}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => onSelectExperience(exp, e)}
                      aria-label={`Lihat detail pengalaman ${exp.role} di ${exp.company}`}
                      className="btn-crystal-glass inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold"
                    >
                      <span>Detail</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Selengkapnya Trigger aligned with Left Sidebar bottom row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          Lihat linimasa lengkap seluruh {experiences.length} pengalaman &amp; kontribusi teknis
        </span>
        <button
          type="button"
          data-testid="more-pengalaman-btn"
          onClick={onOpenDetail}
          className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
        >
          <span>Selengkapnya ({experiences.length})</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

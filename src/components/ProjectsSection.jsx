import React from 'react';
import { TechTag } from './TechIcon';

const MAX_COMPACT_PROJECTS = 4;
const MAX_TAGS = 3;

export default function ProjectsSection({
  projects,
  theme = 'light',
  onSelectProject,
  onOpenDetail,
}) {
  const isDark = theme === 'dark';
  const featuredGrid = projects.slice(0, MAX_COMPACT_PROJECTS);
  const remainingCount = Math.max(0, projects.length - featuredGrid.length);

  return (
    <section
      id="proyek"
      aria-labelledby="heading-proyek"
      className="flex scroll-mt-20 flex-col justify-between gap-5 py-10 lg:min-h-dvh lg:scroll-mt-0 lg:py-16"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="heading-proyek"
            className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase"
          >
            Proyek
          </h2>
          <span className="font-mono-code text-xs font-medium text-[var(--text-muted)]">
            {featuredGrid.length} unggulan dari {projects.length} studi kasus
          </span>
        </div>

        {/* 2x2 Featured Production Case Study Grid filling the full viewport frame cleanly */}
        <div className="grid gap-3.5 sm:grid-cols-2">
          {featuredGrid.map((project) => {
            const visibleTechs = project.techStack.slice(0, MAX_TAGS);
            const extraTechs = project.techStack.length - visibleTechs.length;

            return (
              <article
                key={project.id}
                className="crystal-card group flex flex-col justify-between rounded-2xl p-3.5 transition duration-200"
              >
                <div>
                  <button
                    type="button"
                    onClick={(e) => onSelectProject(project, e)}
                    aria-label={`Buka studi kasus ${project.title}`}
                    className="relative block aspect-[16/7.8] w-full overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[var(--bg-stage)] text-left"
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
                          isDark ? 'opacity-28' : 'opacity-82'
                        }`}
                      />
                    ) : null}
                    <div className="relative z-10 flex h-full w-full items-center justify-center p-2.5">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="800"
                        height="520"
                        loading="lazy"
                        className="max-h-full w-auto max-w-[92%] rounded-lg border border-white/25 bg-[#0d0d11] object-contain shadow-lg transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <h3 className="mt-0.5 line-clamp-1 text-sm font-bold text-[var(--text-primary)]">
                      <button
                        type="button"
                        onClick={(e) => onSelectProject(project, e)}
                        className="text-left transition-colors hover:text-[var(--accent-proj)]"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-secondary)]">
                      {project.editorialTag}
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 border-t border-[var(--border-glass)] pt-2.5">
                  <ul
                    className="flex flex-wrap items-center gap-1"
                    aria-label="Teknologi proyek"
                  >
                    {visibleTechs.map((tech) => (
                      <TechTag
                        key={tech}
                        as="li"
                        label={tech}
                        variant="compact"
                      />
                    ))}
                    {extraTechs > 0 ? (
                      <li className="font-mono-code rounded-md border border-[var(--border-glass)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
                        +{extraTechs}
                      </li>
                    ) : null}
                  </ul>

                  <button
                    type="button"
                    onClick={(e) => onSelectProject(project, e)}
                    className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-xs font-semibold"
                  >
                    <span>Detail</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Selengkapnya Trigger aligned with Left Sidebar bottom row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          +{remainingCount} studi kasus lainnya (SignSmart GRK &amp; Akuntansi Bank Difabel)
        </span>
        <button
          type="button"
          data-testid="more-proyek-btn"
          onClick={onOpenDetail}
          className="btn-crystal-primary inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 text-xs font-semibold"
        >
          <span>Selengkapnya ({projects.length})</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

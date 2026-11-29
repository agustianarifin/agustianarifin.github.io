import React, { useMemo } from 'react';

export default function ProjectsSection({ projects, onSelectProject }) {
  const featuredProjects = useMemo(
    () => projects.filter((item) => item.featured),
    [projects]
  );

  const otherNoteworthyProjects = useMemo(
    () => projects.filter((item) => !item.featured),
    [projects]
  );

  return (
    <section
      id="proyek"
      aria-labelledby="heading-proyek"
      className="scroll-mt-16 pb-16 md:pb-24"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="heading-proyek"
          className="text-sm font-bold tracking-widest text-[var(--text-primary)] uppercase"
        >
          Proyek
        </h2>
        <span className="text-xs font-medium text-[var(--text-muted)]">
          Klik kartu untuk detail kode
        </span>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-glass)] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Belum ada proyek yang ditampilkan.
          </p>
        </div>
      ) : (
        <>
          {featuredProjects.length > 0 && (
            <div className="group/list space-y-5">
              {featuredProjects.map((project, index) => (
                <article
                  key={project.id}
                  className="group relative grid items-start gap-4 rounded-2xl border border-[var(--border-glass)] bg-white p-5 shadow-2xs transition duration-200 sm:grid-cols-12 sm:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-55 hover:border-[var(--border-glass-strong)] hover:shadow-md"
                >
                  <div className="sm:col-span-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspeksi proyek ${project.title}`}
                      className="block w-full overflow-hidden rounded-xl border border-black/15 bg-[#0d0d11] text-left"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="800"
                        height="520"
                        fetchPriority={index === 0 ? 'high' : undefined}
                        loading={index === 0 ? undefined : 'lazy'}
                        className="h-36 w-full object-cover transition duration-300 group-hover:scale-[1.02] sm:h-32"
                      />
                    </button>
                    <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <div className="sm:col-span-7">
                    <div>
                      <h3 className="text-base font-bold leading-snug text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#1d4ed8]">
                        {project.editorialTag}
                      </p>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {project.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-obsidian)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="v4-offset-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-1.5 text-xs font-semibold text-white"
                      >
                        <span>Inspeksi Arsitektur &amp; Kode</span>
                        <span aria-hidden="true">›</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {otherNoteworthyProjects.length > 0 && (
            <div className="mt-10">
              <h3 className="mb-4 text-xs font-bold tracking-widest text-[var(--text-muted)] uppercase">
                Proyek Eksperimen &amp; Sistem Lainnya
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {otherNoteworthyProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--border-glass)] bg-white p-5 shadow-2xs transition duration-250 hover:-translate-y-1.5 hover:border-[var(--border-glass-strong)] hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1d4ed8"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                        </svg>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Buka detail kode ${project.title}`}
                          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </button>
                      </div>

                      <h4 className="mt-4 text-base font-bold text-[var(--text-primary)] transition group-hover:text-[#1d4ed8]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left"
                        >
                          {project.title}
                        </button>
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                        {project.editorialTag} • {project.year}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    <ul
                      className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-glass)] pt-3 text-[11px] font-medium text-[var(--text-muted)]"
                      aria-label="Teknologi proyek"
                    >
                      {project.techStack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

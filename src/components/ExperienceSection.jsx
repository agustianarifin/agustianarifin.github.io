import React from 'react';

export default function ExperienceSection({ experiences, sampleNotice }) {
  return (
    <section
      id="pengalaman"
      aria-labelledby="heading-pengalaman"
      className="scroll-mt-16 pb-16 md:pb-24"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id="heading-pengalaman"
          className="text-sm font-bold tracking-widest text-[var(--text-primary)] uppercase"
        >
          Pengalaman
        </h2>
        <span className="text-xs font-medium text-[var(--text-muted)]">
          {sampleNotice}
        </span>
      </div>

      <div className="group/list space-y-4">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="group relative grid gap-3 rounded-2xl border border-[var(--border-glass)] bg-white p-5 shadow-2xs transition duration-200 sm:grid-cols-8 sm:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-55 hover:border-[var(--border-glass-strong)] hover:shadow-md"
          >
            <header className="text-xs font-semibold tracking-wide text-[var(--text-muted)] uppercase sm:col-span-2 sm:pt-1">
              {exp.periodLabel}
            </header>

            <div className="sm:col-span-6">
              <h3 className="text-base font-bold leading-snug text-[var(--text-primary)]">
                {exp.role}{' '}
                <span className="text-[#1d4ed8]">· {exp.company}</span>
              </h3>

              <ul className="fancy-list mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Teknologi yang digunakan"
              >
                {exp.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-obsidian)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

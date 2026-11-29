import React from 'react';
import SocialIcon from './SocialIcon';

export default function ProfileSidebar({
  profile,
  navSections,
  activeSection,
  onNavigate,
}) {
  return (
    <header
      aria-label="Profil dan Navigasi Utama"
      className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[44%] lg:max-w-[460px] lg:flex-col lg:justify-between lg:py-20"
    >
      <div>
        <h1 className="text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
          {profile.name}
        </h1>

        <p className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-xl">
          {profile.role}
        </p>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
          {profile.tagline}
        </p>

        <nav
          aria-label="Navigasi Bagian Mobile"
          className="mt-6 flex flex-wrap gap-1.5 lg:hidden"
        >
          {navSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => onNavigate(sec.id, e)}
              className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                activeSection === sec.id
                  ? 'bg-[var(--text-primary)] text-white'
                  : 'border border-[var(--border-glass)] bg-white text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {sec.label}
            </a>
          ))}
        </nav>

        <nav
          aria-label="Daftar Bagian Halaman"
          className="mt-16 hidden lg:block"
        >
          <ul className="w-max">
            {navSections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={(e) => onNavigate(sec.id, e)}
                    className="group flex min-h-[40px] items-center py-3"
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-4 h-px transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'w-16 bg-[var(--text-primary)]'
                          : 'w-8 bg-[var(--text-muted)]/60 group-hover:w-16 group-hover:bg-[var(--text-primary)]'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                        isActive
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {sec.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <ul
        aria-label="Media Sosial"
        className="mt-8 flex flex-wrap items-center gap-2 lg:mt-0"
      >
        {profile.socials.map((social) => (
          <li key={social.id}>
            <a
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label} ${profile.name} (buka di tab baru)`}
              title={social.label}
              className="v4-offset-btn inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-glass)] bg-white text-[var(--text-secondary)] shadow-2xs hover:border-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-white"
            >
              <span className="sr-only">{social.label}</span>
              <SocialIcon id={social.id} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

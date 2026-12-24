import React from 'react';
import SocialIcon from './SocialIcon';

/**
 * Content-driven editorial footer (zero generic 4-column template filler):
 * identity + location, real section links, real social channels, and direct email.
 */
export default function Footer({ profile, navSections, onNavigate }) {
  return (
    <footer
      data-testid="site-footer"
      className="relative z-20 border-t border-[var(--border-glass)]"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-sm font-bold tracking-[-0.02em] text-[var(--text-primary)] uppercase">
              {profile.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {profile.role} · {profile.location}
            </p>
          </div>

          <nav
            aria-label="Navigasi Footer"
            className="flex flex-wrap items-center gap-1.5"
          >
            {navSections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => onNavigate(sec.id, e)}
                className="nav-pill-item inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {profile.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${soc.label} ${profile.name} (buka di tab baru)`}
                className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <SocialIcon name={soc.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--border-glass)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <a
            href={`mailto:${profile.email}`}
            className="highlight-link self-start sm:self-auto"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

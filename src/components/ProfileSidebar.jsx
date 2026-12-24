import React, { useState } from 'react';
import SocialIcon from './SocialIcon';

export default function ProfileSidebar({
  profile,
  navSections,
  activeSection,
  activeMood,
  theme,
  onToggleTheme,
  onNavigate,
}) {
  const [emailCopied, setEmailCopied] = useState(false);

  const isDark = theme === 'dark';
  const activeIndex = Math.max(
    0,
    navSections.findIndex((sec) => sec.id === activeSection)
  );
  const totalLabel = String(navSections.length).padStart(2, '0');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <header
      aria-label="Profil dan Navigasi Utama"
      className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[42%] lg:max-w-[440px] lg:flex-col lg:justify-between lg:py-16"
    >
      <div>
        <div className="intro-step" style={{ '--intro-delay': '40ms' }}>
          <h1 className="text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            {profile.name}
          </h1>

          <p className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-xl">
            {profile.role}
          </p>

          <p className="mt-1.5 font-mono-code text-xs font-medium text-[var(--text-muted)]">
            {profile.location}
          </p>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {profile.tagline}
          </p>
        </div>

        {/* Desktop Odometer Counter + Vertical Section Navigation */}
        <div
          className="intro-step mt-11 hidden lg:block"
          style={{ '--intro-delay': '140ms' }}
        >
          <div
            aria-live="polite"
            data-testid="section-odometer"
            className="mb-5 flex max-w-[270px] items-center gap-3 border-b border-[var(--border-glass)] pb-3.5"
          >
            <div className="font-mono-code flex items-baseline gap-1 font-semibold">
              <span className="inline-flex h-7 overflow-hidden text-2xl tracking-[-0.04em] text-[var(--text-primary)]">
                <span
                  data-testid="odometer-track"
                  className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translate3d(0, -${activeIndex * 1.75}rem, 0)`,
                  }}
                >
                  {navSections.map((sec, idx) => (
                    <span key={sec.id} className="h-7 shrink-0 leading-7">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  ))}
                </span>
              </span>
              <span className="text-xs font-medium text-[var(--text-muted)]">
                / {totalLabel}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[var(--border-glass-strong)]"
            />

            <div className="h-5 overflow-hidden text-xs font-semibold tracking-wider uppercase">
              <div
                data-testid="odometer-label-track"
                className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(0, -${activeIndex * 1.25}rem, 0)`,
                }}
              >
                {navSections.map((sec) => (
                  <span
                    key={sec.id}
                    className="h-5 shrink-0 leading-5 transition-colors duration-500"
                    style={{ color: activeMood.accentHex }}
                  >
                    {sec.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <nav aria-label="Daftar Bagian Halaman">
            <ul className="w-max">
              {navSections.map((sec, idx) => {
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => onNavigate(sec.id, e)}
                      aria-current={isActive ? 'location' : undefined}
                      className="group flex min-h-[44px] items-center py-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`font-mono-code mr-3 text-[10px] font-semibold transition-colors duration-300 ${
                          isActive
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)]/80 group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mr-4 h-px transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'w-14'
                            : 'w-7 bg-[var(--text-muted)]/55 group-hover:w-14 group-hover:bg-[var(--text-primary)]'
                        }`}
                        style={
                          isActive
                            ? { backgroundColor: activeMood.accentHex }
                            : undefined
                        }
                      />
                      <span
                        className={`text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                          isActive
                            ? 'translate-x-0.5 text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]'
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
      </div>

      {/* Bottom Socials + Copy Email + Light/Dark Theme Toggle */}
      <div
        className="intro-step mt-8 flex flex-wrap items-center gap-2 lg:mt-0"
        style={{ '--intro-delay': '380ms' }}
      >
        <ul aria-label="Media Sosial" className="flex items-center gap-2">
          {profile.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} ${profile.name} (buka di tab baru)`}
                title={social.label}
                className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl"
              >
                <span className="sr-only">{social.label}</span>
                <SocialIcon id={social.id} />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-live="polite"
          aria-label={`Salin alamat surel ${profile.email}`}
          className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-xs font-semibold"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {emailCopied ? (
              <path d="M20 6 9 17l-5-5" />
            ) : (
              <>
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </>
            )}
          </svg>
          <span>{emailCopied ? 'Tersalin' : 'Surel'}</span>
        </button>

        <button
          type="button"
          data-testid="theme-toggle-desktop"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          title={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
          className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {isDark ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </>
            ) : (
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            )}
          </svg>
          <span>{isDark ? 'Terang' : 'Gelap'}</span>
        </button>
      </div>
    </header>
  );
}

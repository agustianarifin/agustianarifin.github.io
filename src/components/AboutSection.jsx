import React, { useEffect, useRef, useState } from 'react';
import {
  ABOUT_CORE_SKILLS,
  ABOUT_DETAIL_SKILL_PILLS,
  ABOUT_EDUCATION,
  ABOUT_FEATURED_STACK,
} from '../data/exhibitsData';
import TechIcon from './TechIcon';

function LocationPinIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function MailEnvelopeIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GitHubMarkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function PadlockGlyph({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function CloseXGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

// Deterministic organic paper imperfections for the 4x5 Sticky-Note Portrait Mosaic (20 square tiles)
const STICKY_MOSAIC_TILES = [
  // Row 0
  { id: '0-0', r: 0, c: 0, rot: -1.1, curl: 6, dx: -1, dy: 0, note: 'Yogyakarta', notePos: 'top-left' },
  { id: '0-1', r: 0, c: 1, rot: 0.7, curl: 4, dx: 0, dy: 1 },
  { id: '0-2', r: 0, c: 2, rot: -0.6, curl: 5, dx: 1, dy: -1 },
  { id: '0-3', r: 0, c: 3, rot: 1.2, curl: 7, dx: 0, dy: 0 },
  // Row 1
  { id: '1-0', r: 1, c: 0, rot: 0.8, curl: 5, dx: -1, dy: 0 },
  { id: '1-1', r: 1, c: 1, rot: -0.5, curl: 6, dx: 0, dy: 0 },
  { id: '1-2', r: 1, c: 2, rot: 0.9, curl: 7, dx: 1, dy: 0 },
  { id: '1-3', r: 1, c: 3, rot: -0.9, curl: 5, dx: 0, dy: 1, note: 'clean code', notePos: 'top-right' },
  // Row 2
  { id: '2-0', r: 2, c: 0, rot: -0.8, curl: 8, dx: 0, dy: 0 },
  { id: '2-1', r: 2, c: 1, rot: 0.5, curl: 4, dx: -1, dy: 1 },
  { id: '2-2', r: 2, c: 2, rot: -0.7, curl: 6, dx: 0, dy: 0 },
  { id: '2-3', r: 2, c: 3, rot: 1.0, curl: 7, dx: 1, dy: -1 },
  // Row 3
  { id: '3-0', r: 3, c: 0, rot: 0.9, curl: 6, dx: -1, dy: 1 },
  { id: '3-1', r: 3, c: 1, rot: -0.6, curl: 7, dx: 0, dy: 0 },
  { id: '3-2', r: 3, c: 2, rot: 0.8, curl: 5, dx: 1, dy: 0 },
  { id: '3-3', r: 3, c: 3, rot: -1.1, curl: 8, dx: 0, dy: 1 },
  // Row 4
  { id: '4-0', r: 4, c: 0, rot: -0.9, curl: 7, dx: 0, dy: 0 },
  { id: '4-1', r: 4, c: 1, rot: 0.6, curl: 6, dx: -1, dy: 0, note: 'agstnarifin', notePos: 'bottom-center', lightInk: true },
  { id: '4-2', r: 4, c: 2, rot: -0.7, curl: 8, dx: 1, dy: -1 },
  { id: '4-3', r: 4, c: 3, rot: 1.1, curl: 6, dx: 0, dy: 0 },
];

/**
 * Interactive Tactile Sticky-Note Portrait Mosaic for Detail About Me:
 * - Replaces the lanyard card with an artistic 4x5 curled sticky-note mosaic built from Agustian's real portrait
 * - Every portrait tile gently peels up on hover or click/tap
 * - Floating handwritten archival sticky notes around the perimeter filter the Stack Explorer or reset peeled tiles
 */
function DetailStickyPortraitMosaic({ onSelectStackTab, activeTab }) {
  const [peeledIds, setPeeledIds] = useState(() => new Set());

  const toggleTile = (id) => {
    setPeeledIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      data-testid="about-detail-sticky-mosaic"
      className="relative flex flex-col items-center select-none"
    >
      {/* Hidden accessible portrait img so screen readers and R-40 dimensions are explicitly declared */}
      <img
        src="/images/about-mosaic-portrait.webp"
        alt="Mozaik foto sticky notes Agustian Arifin"
        width="800"
        height="1000"
        loading="lazy"
        decoding="async"
        className="sr-only"
      />

      {/* 4x5 Curled Sticky-Note Portrait Grid */}
      <div className="relative mx-auto my-2 w-[264px] sm:w-[292px]">
        <div
          role="group"
          aria-label="Mozaik potret sticky notes interaktif Agustian Arifin"
          className="sticky-mosaic-grid grid aspect-[4/5] w-full grid-cols-4 grid-rows-5 gap-[2px]"
        >
          {STICKY_MOSAIC_TILES.map((tile) => {
            const isPeeled = peeledIds.has(tile.id);
            const posX = (tile.c / 3) * 100;
            const posY = (tile.r / 4) * 100;
            return (
              <button
                key={tile.id}
                type="button"
                data-testid={`sticky-tile-${tile.id}`}
                data-no-bubble-morph="true"
                aria-pressed={isPeeled}
                aria-label={`Kupas catatan potret baris ${tile.r + 1} kolom ${tile.c + 1}`}
                onClick={() => toggleTile(tile.id)}
                style={{
                  '--tile-rot': `${tile.rot}deg`,
                  '--tile-curl': `${tile.curl}deg`,
                  '--tile-dx': `${tile.dx}px`,
                  '--tile-dy': `${tile.dy}px`,
                  backgroundImage: "url('/images/about-mosaic-portrait.webp')",
                  backgroundSize: '400% 500%',
                  backgroundPosition: `${posX}% ${posY}%`,
                }}
                className={`sticky-mosaic-tile relative h-full w-full overflow-hidden rounded-[2px] border-0 p-0 text-left ${
                  isPeeled ? 'is-peeled' : ''
                }`}
              >
                {/* Realistic paper-curl light sheen & bottom shadow */}
                <span
                  aria-hidden="true"
                  className="sticky-tile-sheen pointer-events-none absolute inset-0"
                />

                {tile.note ? (
                  <span
                    aria-hidden="true"
                    className={`font-hand pointer-events-none absolute z-10 text-[13px] leading-none font-semibold tracking-tight ${
                      tile.lightInk
                        ? 'text-white/75'
                        : 'text-[#1c263b]/85'
                    } ${
                      tile.notePos === 'top-left'
                        ? 'top-1.5 left-1.5 -rotate-3'
                        : tile.notePos === 'top-right'
                          ? 'top-1.5 right-1.5 rotate-3'
                          : tile.notePos === 'bottom-right'
                            ? 'right-1 bottom-1.5 -rotate-2'
                            : 'inset-x-0 bottom-1.5 text-center -rotate-2'
                    }`}
                  >
                    {tile.note}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* FLOATING HANDWRITTEN STICKY NOTES PINNED AROUND THE PERIMETER */}
        {/* 1. Top-Right Archival Cream Note -> resets any peeled portrait tiles */}
        <button
          type="button"
          data-testid="sticky-note-name"
          data-no-bubble-morph="true"
          onClick={() => setPeeledIds(new Set())}
          aria-label="Rapikan semua sticky notes potret"
          className="sticky-accent-note sticky-accent-cream absolute -top-2.5 -right-5 z-20 flex h-[64px] w-[68px] rotate-[3deg] flex-col items-center justify-center p-1.5 text-center sm:-right-7 sm:h-[70px] sm:w-[74px]"
        >
          <span className="font-hand text-[14px] leading-[1.05] font-semibold text-[#182235]">
            Agustian
            <br />
            Arifin
          </span>
          <svg
            width="38"
            height="6"
            viewBox="0 0 38 6"
            fill="none"
            aria-hidden="true"
            className="mt-1 text-[#35558a]/70"
          >
            <path
              d="M1 3.5C6 1 11 5.5 16 3C21 0.8 26 5.2 31 2.8C33.5 1.8 35.5 2.5 37 3.2"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* 2. Mid-Left Warm Ivory Note -> filters Stack Explorer to Frontend & UI */}
        <button
          type="button"
          data-testid="sticky-note-frontend"
          data-no-bubble-morph="true"
          aria-pressed={activeTab === 'Frontend & UI'}
          onClick={() => onSelectStackTab?.('Frontend & UI')}
          className={`sticky-accent-note sticky-accent-ivory absolute top-[39%] -left-6 z-20 flex h-[64px] w-[68px] -rotate-[4deg] flex-col items-center justify-center p-1.5 text-center sm:-left-8 sm:h-[70px] sm:w-[74px] ${
            activeTab === 'Frontend & UI' ? 'is-active' : ''
          }`}
        >
          <span className="font-hand text-[13.5px] leading-[1.08] font-semibold text-[#182235]">
            Laravel +
            <br />
            React UI
          </span>
        </button>

        {/* 3. Mid-Right Soft Cream Note -> filters Stack Explorer to AI & Tools */}
        <button
          type="button"
          data-testid="sticky-note-ai"
          data-no-bubble-morph="true"
          aria-pressed={activeTab === 'AI & Tools'}
          onClick={() => onSelectStackTab?.('AI & Tools')}
          className={`sticky-accent-note sticky-accent-cream absolute top-[57%] -right-5 z-20 flex h-[64px] w-[68px] rotate-[3.5deg] flex-col items-center justify-center p-1.5 text-center sm:-right-7 sm:h-[70px] sm:w-[74px] ${
            activeTab === 'AI & Tools' ? 'is-active' : ''
          }`}
        >
          <span className="font-hand text-[13.5px] leading-[1.08] font-semibold text-[#182235]">
            UI/UX &amp;
            <br />
            Agentic AI
          </span>
        </button>

        {/* 4. Bottom-Left Soft Cream Note -> resets filter to Semua */}
        <button
          type="button"
          data-testid="sticky-note-studio"
          data-no-bubble-morph="true"
          onClick={() => onSelectStackTab?.('Semua')}
          aria-label="Tampilkan semua teknologi Nifirart Studio"
          className="sticky-accent-note sticky-accent-ivory absolute -bottom-2.5 -left-5 z-20 flex h-[62px] w-[66px] -rotate-[3deg] flex-col items-center justify-center p-1.5 text-center sm:-left-7 sm:h-[68px] sm:w-[72px]"
        >
          <span className="font-hand text-[13px] leading-[1.08] font-semibold text-[#182235]">
            Nifirart
            <br />
            3D Studio
          </span>
        </button>
      </div>

      <p
        aria-hidden="true"
        className="font-ui mt-4 mb-0 text-[11px] font-medium tracking-[0.02em] text-[var(--text-muted)]"
      >
        hover atau ketuk kertas untuk mengupas
      </p>
    </div>
  );
}

/**
 * #about: Open borderless editorial About Me layout + In-Place Kenza-Style Detail View
 * sharing the exact same top-bar choreography as #product and #project:
 * - Front view sits cleanly on the solid section canvas (no card/white box wrapper)
 * - Helvetica "About Me" headline synced with #contact, vertical Let's Connect, original minimal 3D lanyard artwork
 * - Education timeline, Skills (UI/UX, Design, Agentic Coding), Software & Tools (+ Antigravity, Gemini), Locked/Empty Experience
 * - Centered bottom "More" pill morphing smoothly in-place into the 3-column Kenza-style Detail stage
 */
export default function AboutSection({
  profile,
  skillCategories = [],
  reducedMotion = false,
  isDetailOpen = false,
  onOpenDetail,
  onCloseDetail,
}) {
  const [activeTool, setActiveTool] = useState(null);
  const [selectedStackTab, setSelectedStackTab] = useState('Semua');
  const closeBtnRef = useRef(null);
  const moreBtnRef = useRef(null);
  const detailScrollRef = useRef(null);
  const detailStageRef = useRef(null);

  const email = profile?.email || 'agstnarifin@gmail.com';
  const location = profile?.location || 'Yogyakarta, Indonesia';
  const githubUrl =
    profile?.socials?.find((s) => s.id === 'github')?.url ||
    'https://github.com/agustianarifin';
  const linkedinUrl =
    profile?.socials?.find((s) => s.id === 'linkedin')?.url ||
    'https://www.linkedin.com/in/agustianarifin/';

  useEffect(() => {
    if (detailStageRef.current) {
      detailStageRef.current.inert = !isDetailOpen;
    }
    if (isDetailOpen) {
      if (detailScrollRef.current) detailScrollRef.current.scrollTop = 0;
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus({ preventScroll: true });
      }, 280);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isDetailOpen]);

  useEffect(() => {
    if (!isDetailOpen) return undefined;
    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseDetail?.();
        window.setTimeout(() => {
          moreBtnRef.current?.focus({ preventScroll: true });
        }, 120);
        return;
      }
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
      ) {
        return;
      }
      const scroller = detailScrollRef.current;
      if (!scroller) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        scroller.scrollBy({ top: 180, behavior: 'smooth' });
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        scroller.scrollBy({ top: -180, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDetailOpen, onCloseDetail]);

  const handleClose = () => {
    onCloseDetail?.();
    window.setTimeout(() => {
      moreBtnRef.current?.focus({ preventScroll: true });
    }, 140);
  };

  // Ordered skill categories for the interactive Stack Explorer inside Detail About Me
  const orderedDetailGroups = [
    ...skillCategories.filter((g) => /ai/i.test(g.category)),
    ...skillCategories.filter((g) => /frontend/i.test(g.category)),
    ...skillCategories.filter((g) => /backend/i.test(g.category)),
    ...skillCategories.filter((g) => /language/i.test(g.category)),
  ];

  const stackTabs = ['Semua', ...orderedDetailGroups.map((g) => g.category)];
  const visibleStackItems =
    selectedStackTab === 'Semua'
      ? orderedDetailGroups.flatMap((g) =>
          g.items.map((item) => ({ ...item, group: g.category }))
        )
      : (
          orderedDetailGroups.find((g) => g.category === selectedStackTab)
            ?.items || []
        ).map((item) => ({ ...item, group: selectedStackTab }));

  return (
    <section
      id="about"
      aria-labelledby="heading-tentang"
      data-testid="about-section"
      data-detail-open={isDetailOpen ? 'true' : 'false'}
      className="relative flex min-h-dvh flex-col justify-center overflow-x-clip pt-20 pb-8 sm:pt-22 sm:pb-10 lg:h-dvh lg:max-h-dvh lg:overflow-hidden lg:pt-[76px] lg:pb-6"
    >
      {/* RESTING FRONT VIEW: Compact 1-Viewport Open Editorial Composition Directly on Section Background */}
      <div
        data-testid="about-front-content"
        aria-hidden={isDetailOpen}
        className={`about-front-stage relative mx-auto w-full max-w-[980px] ${
          isDetailOpen ? 'is-receded' : ''
        }`}
      >
        {/* OPEN SINGLE-SCREEN EDITORIAL SPLIT: Unified Left Info Column | Clear Acrylic Lanyard Sweeping Under Software & Tools */}
        <div className="relative md:min-h-[690px] lg:min-h-[755px]">
          <div className="relative z-10 md:w-[50%] lg:w-[49%]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <h2
                id="heading-tentang"
                className="font-display m-0 text-[clamp(2.2rem,4.3vw,3.5rem)] leading-none font-bold tracking-[-0.04em]"
              >
                <span className="contact-headline-first">About</span>{' '}
                <span className="contact-headline-second">Me</span>
              </h2>

              <button
                ref={moreBtnRef}
                type="button"
                data-testid="more-tentang-btn"
                onClick={onOpenDetail}
                aria-expanded={isDetailOpen}
                aria-label="Buka detail lengkap About Me"
                className="btn-crystal-glass inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full px-6 text-xs font-semibold tracking-wide"
              >
                More
              </button>
            </div>

            <div className="font-body mt-3 flex flex-col gap-2 text-[13px] leading-[1.6] text-[var(--text-secondary)] sm:text-[13.5px]">
              <p className="m-0">
                Saya{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  Full-Stack Web Developer
                </strong>{' '}
                yang membangun aplikasi web skala produksi dengan{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  Laravel, React, TypeScript, dan Tailwind CSS
                </strong>{' '}
                secara bersih dan modular.
              </p>
              <p className="m-0">
                Fokus pada arsitektur backend rapi, antarmuka UI/UX modern, dan
                alur kerja AI untuk membuat sistem kompleks tetap cepat serta
                nyaman dipakai.
              </p>
            </div>

            {/* Compact Vertical 3-Item Let's Connect Stack */}
            <div className="mt-3.5">
              <h3 className="font-display m-0 text-[1.05rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Let&apos;s Connect
              </h3>

              <ul className="mt-1.5 m-0 list-none space-y-1 p-0 text-[12.5px] font-medium text-[var(--text-secondary)] sm:text-[13px]">
                <li className="flex items-center gap-2.5">
                  <span className="about-connect-dot about-connect-dot-loc inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                    <LocationPinIcon />
                  </span>
                  <span>{location}</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <span className="about-connect-dot about-connect-dot-mail inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                    <MailEnvelopeIcon />
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex min-h-[24px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:underline"
                  >
                    {email}
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <span className="about-connect-dot about-connect-dot-gh inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white">
                    <GitHubMarkIcon />
                  </span>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[24px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:underline"
                  >
                    github.com/agustianarifin
                  </a>
                </li>
              </ul>
            </div>

            {/* Education Vertical Timeline directly below Let's Connect */}
            <div className="mt-4">
              <h3 className="font-display m-0 text-[1.05rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Education
              </h3>

              <ol className="mt-2 m-0 list-none space-y-2 p-0">
                {ABOUT_EDUCATION.map((edu, idx) => (
                  <li
                    key={edu.id}
                    className="grid grid-cols-[44px_12px_1fr] items-start gap-x-2"
                  >
                    <span className="font-mono-code pt-0.5 text-[11px] font-bold text-[var(--text-primary)]">
                      {edu.period}
                    </span>

                    <div className="relative flex flex-col items-center self-stretch">
                      <span className="about-timeline-node mt-1.5 h-2 w-2 shrink-0 rounded-full" />
                      {idx < ABOUT_EDUCATION.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="about-timeline-line mt-1 w-px flex-1"
                        />
                      ) : null}
                    </div>

                    <div className="min-w-0">
                      <p className="font-ui m-0 text-[11.5px] leading-snug font-bold tracking-[0.01em] text-[var(--text-primary)] uppercase">
                        {edu.institution}
                      </p>
                      <p className="font-body mt-0.5 mb-0 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                        {edu.program}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Skills Pill Chips (UI/UX, Design, Agentic Coding, Web Dev) */}
            <div className="mt-4">
              <h3 className="font-display m-0 text-[1.05rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Skills
              </h3>

              <ul
                aria-label="Keahlian inti"
                className="mt-2 m-0 flex list-none flex-wrap gap-2 p-0"
              >
                {ABOUT_CORE_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="about-skill-pill font-ui inline-flex items-center rounded-full px-3.5 py-1 text-[12px] font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Software & Tools Squircle Row (+ Antigravity & Gemini) */}
            <div data-testid="about-software-tools" className="mt-4">
              <h3 className="font-display m-0 text-[1.05rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Software &amp; Tools
              </h3>

              <ul
                aria-label="Software dan alat utama"
                className="mt-2 m-0 flex list-none flex-wrap items-center gap-2 p-0"
              >
                {ABOUT_FEATURED_STACK.map((tech) => (
                  <li key={tech.id}>
                    <span
                      title={tech.name}
                      aria-label={tech.name}
                      className="about-stack-squircle inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    >
                      <TechIcon name={tech.icon} color={tech.color} size={20} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clear Acrylic 3D Lanyard Positioned Lower Right With Left Loop Anchored Right Below Software & Tools */}
          <figure
            data-testid="about-lanyard-badge"
            className="pointer-events-none relative m-0 mt-6 flex w-full justify-center select-none md:absolute md:top-[96px] md:-right-2 md:z-0 md:mt-0 md:w-[760px] lg:top-[114px] lg:-right-2 lg:w-[900px]"
          >
            <img
              src="/images/about-lanyard-artwork.webp"
              alt="Desain 3D lanyard dan kartu profil Agustian Arifin"
              width="937"
              height="671"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="about-lanyard-artwork block h-auto w-full object-contain"
            />
          </figure>
        </div>
      </div>

      {/* IN-PLACE DETAIL ABOUT ME: Persistent Layer With Smooth Choreographed Open & Reverse Close Transitions */}
      <div
        ref={detailStageRef}
        data-testid="section-detail-tentang"
        data-open={isDetailOpen ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isDetailOpen}
        aria-labelledby="about-detail-dock-title"
        className={`about-detail-stage fixed inset-0 z-35 flex h-dvh w-full flex-col overflow-hidden ${
          isDetailOpen ? 'is-open' : ''
        }`}
      >
        {/* Recessed Architectural Hairline Grid Backdrop */}
        <div
          aria-hidden="true"
          className="about-detail-grid pointer-events-none absolute inset-0 z-0"
        />

        {/* Subtle Single Holo Caustic Ambient Wash */}
        <div
          aria-hidden="true"
          className="about-detail-ambient pointer-events-none absolute inset-0 z-0"
        />

        {/* Soft Top Blur & Fade Veil matching #product and #project */}
        <div
          aria-hidden="true"
          className="about-detail-top-veil pointer-events-none absolute inset-x-0 top-0 z-30 h-[74px]"
        />

        {/* Top-Center Docked "About Me" Title (centerY ~36px, aligned directly with compact top-left Navbar & right X) */}
        <div
          data-testid="about-detail-title-dock"
          className="about-detail-dock-motion pointer-events-none absolute inset-x-0 top-3 z-40 flex h-11 items-center justify-center px-20 sm:top-3.5"
        >
          <h2
            id="about-detail-dock-title"
            className="font-display m-0 text-[clamp(1.2rem,2.1vw,1.65rem)] leading-none font-bold tracking-[-0.035em] select-none"
          >
            <span className="contact-headline-first">About</span>{' '}
            <span className="contact-headline-second">Me</span>
          </h2>
        </div>

        {/* Choreographed Top-Right "X" Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          data-testid="about-detail-close-btn"
          aria-label="Tutup detail About Me"
          onClick={handleClose}
          className={`product-catalog-close btn-crystal-glass absolute top-3 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full sm:top-3.5 sm:right-6 ${
            isDetailOpen ? 'is-visible' : ''
          }`}
        >
          <CloseXGlyph />
        </button>

        {/* ORIGINAL 2-ZONE HOLO GLASS STUDIO DOSSIER: Left Hanging Clear-Acrylic Pass & Quick Links | Right Helvetica Statement + Interactive Stack Explorer + Open 3-Col Credentials */}
        <div
          ref={detailScrollRef}
          data-lenis-prevent
          className="relative z-10 flex-1 overflow-y-auto overscroll-contain pt-20 pb-6 sm:pt-[88px] sm:pb-8"
        >
          <div className="mx-auto grid w-full max-w-[1240px] items-start gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-11">
            {/* LEFT RAIL (~4 cols): Interactive Sticky-Note Portrait Mosaic + Direct Action Links */}
            <aside className="about-detail-col about-detail-col-1 flex flex-col items-center pt-2 lg:sticky lg:top-4 lg:col-span-4">
              <DetailStickyPortraitMosaic
                activeTab={selectedStackTab}
                onSelectStackTab={(tab) => {
                  setSelectedStackTab(tab);
                  setActiveTool(null);
                }}
              />

              {/* Direct Quick Links Below Portrait Mosaic */}
              <div
                aria-label="Tautan cepat profil"
                className="mt-4 flex flex-wrap items-center justify-center gap-2"
              >
                <a
                  href={`mailto:${email}`}
                  className="btn-crystal-glass font-ui inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[12px] font-semibold"
                >
                  Email
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-glass font-ui inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[12px] font-semibold"
                >
                  GitHub
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-glass font-ui inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[12px] font-semibold"
                >
                  LinkedIn
                </a>
              </div>
            </aside>

            {/* RIGHT EDITORIAL CANVAS (~8 cols): Two-Tone Helvetica Statement + Filterable Stack Explorer + Open 3-Col Credentials Strip */}
            <div className="about-detail-col about-detail-col-2 space-y-6 lg:col-span-8">
              {/* 1. Original Two-Tone Helvetica Statement & Narrative */}
              <div>
                <p className="font-ui m-0 text-[12px] font-semibold text-[var(--accent-primary)]">
                  {location} · Full-Stack Web &amp; Visual Design
                </p>

                <h3 className="font-display mt-1.5 mb-0 max-w-[24ch] text-[clamp(1.65rem,2.85vw,2.4rem)] leading-[1.08] font-bold tracking-[-0.035em]">
                  <span className="contact-headline-first">
                    Membangun sistem web yang
                  </span>{' '}
                  <span className="contact-headline-second">
                    rapi, cepat, dan nyaman dipakai.
                  </span>
                </h3>

                <div className="font-body mt-3 flex max-w-[68ch] flex-col gap-2.5 text-[13px] leading-[1.66] text-[var(--text-secondary)] sm:text-[13.5px]">
                  <p className="m-0">
                    Saya Agustian Arifin, Full-Stack Web Developer lulusan
                    Informatika Universitas Ahmad Dahlan. Sehari-hari saya
                    menggabungkan rekayasa backend yang terstruktur (Laravel,
                    RESTful API, basis data relasional) dengan antarmuka UI/UX
                    bersih serta alur pengembangan berbasis AI.
                  </p>
                  <p className="m-0">
                    Di luar rekayasa aplikasi web, saya mengelola Nifirart
                    Design Studio untuk memproduksi aset visual 3D, latar 4K,
                    dan mockup presentasi guna menjaga kualitas visual produk
                    tetap tajam dari kode sampai layar akhir.
                  </p>
                </div>
              </div>

              {/* 2. Interactive Filterable Stack Explorer (Tabs + Readable Icon-Label Chips + Core Focus Pills) */}
              <div
                data-testid="about-detail-stack-explorer"
                className="about-detail-col about-detail-col-3 border-t border-[var(--border-glass-strong)] pt-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Filter kategori teknologi"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {stackTabs.map((tab) => {
                      const isActive = selectedStackTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          data-testid={`about-stack-tab-${tab.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                          onClick={() => {
                            setSelectedStackTab(tab);
                            setActiveTool(null);
                          }}
                          className={`about-detail-tab font-ui inline-flex min-h-[44px] items-center justify-center rounded-full px-3.5 text-[12px] font-semibold sm:min-h-[34px] ${
                            isActive ? 'is-active' : ''
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Active Tool Detail Readout */}
                  <div
                    aria-live="polite"
                    className="font-ui min-h-[20px] text-[12px] font-semibold text-[var(--accent-primary)]"
                  >
                    {activeTool
                      ? `${activeTool.name}${activeTool.detail ? ` · ${activeTool.detail}` : ''}`
                      : `${visibleStackItems.length} teknologi`}
                  </div>
                </div>

                {/* Readable Icon + Name Interactive Stack Grid */}
                <ul
                  aria-label={`Daftar teknologi ${selectedStackTab}`}
                  className="mt-3 m-0 flex list-none flex-wrap gap-1.5 p-0"
                >
                  {visibleStackItems.map((item) => {
                    const isSelected = activeTool?.id === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`${item.name}${item.detail ? ` - ${item.detail}` : ''}`}
                          onMouseEnter={() => setActiveTool(item)}
                          onMouseLeave={() => setActiveTool(null)}
                          onFocus={() => setActiveTool(item)}
                          onClick={() => setActiveTool(item)}
                          className={`about-detail-tool-chip font-ui inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2.5 text-[12px] font-medium sm:min-h-[36px] ${
                            isSelected ? 'is-selected' : ''
                          }`}
                        >
                          <TechIcon
                            name={item.icon}
                            color={item.color}
                            size={16}
                          />
                          <span>{item.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Core Focus Chips */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="font-ui mr-1 text-[11px] font-semibold text-[var(--text-muted)]">
                    Fokus:
                  </span>
                  {ABOUT_DETAIL_SKILL_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="about-skill-pill font-ui inline-flex items-center rounded-full px-3 py-0.5 text-[11.5px] font-medium"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3. Open Architectural 3-Column Credentials Strip */}
              <div className="grid gap-5 border-t border-[var(--border-glass-strong)] pt-5 sm:grid-cols-3">
                {/* Col 1: Education & Language */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                      Pendidikan
                    </h4>
                    <p className="font-body mt-2 mb-0 text-[12.5px] font-semibold text-[var(--text-primary)]">
                      S1 Informatika
                    </p>
                    <p className="font-body mt-0.5 mb-0 text-[12px] leading-relaxed text-[var(--text-muted)]">
                      Universitas Ahmad Dahlan, Yogyakarta
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                      Bahasa
                    </h4>
                    <p className="font-body mt-1.5 mb-0 text-[12px] text-[var(--text-secondary)]">
                      Bahasa Indonesia · English
                    </p>
                  </div>
                </div>

                {/* Col 2: Publication & Studio */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                      Publikasi
                    </h4>
                    <p className="font-body mt-2 mb-0 text-[12.5px] font-semibold text-[var(--text-primary)]">
                      Jurnal Dinamisia Vol. 8 No. 5
                    </p>
                    <p className="font-body mt-0.5 mb-0 text-[12px] leading-relaxed text-[var(--text-muted)]">
                      Digitalisasi Akuntansi Koperasi (2024)
                    </p>
                    <a
                      href="https://doi.org/10.31849/dinamisia.v8i5.21395"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-ui mt-1 inline-flex items-center text-[11.5px] font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      DOI: 10.31849/dinamisia.v8i5.21395 ↗
                    </a>
                  </div>

                  <div>
                    <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                      Design Studio
                    </h4>
                    <p className="font-body mt-1.5 mb-0 text-[12px] leading-relaxed text-[var(--text-muted)]">
                      Nifirart · 3D UI Icons, 4K Backgrounds &amp; Mockup Stages
                    </p>
                  </div>
                </div>

                {/* Col 3: Experience (Honest Locked State) */}
                <div>
                  <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                    Pengalaman
                  </h4>
                  <div
                    data-testid="about-detail-experience-locked"
                    className="about-empty-experience mt-2 rounded-xl p-3.5 text-left"
                  >
                    <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                      <PadlockGlyph size={14} />
                      <span className="font-ui text-[12px] font-semibold text-[var(--text-primary)]">
                        Dikunci Sementara
                      </span>
                    </div>
                    <p className="font-body mt-1.5 mb-0 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                      Detail pengalaman proyek privat sedang disembunyikan
                      sementara dari tampilan publik.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

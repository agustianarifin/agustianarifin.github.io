import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ABOUT_CORE_SKILLS,
  ABOUT_DETAIL_SKILL_PILLS,
  ABOUT_EDUCATION,
  ABOUT_EXPERIENCE,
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

/**
 * Interactive Hanging Lanyard ID Card for the In-Place About Detail View (saved Kenza Karly blueprint):
 * - Drag horizontally to swing with spring-damped pendulum physics
 * - Tap/click (or Enter/Space) to flip smoothly in 3D to the contact/info back face
 * - Strictly photo + name on front (no ID or barcode), harmonized to Holo Glass Caustic Light & Dark
 */
function DetailHangingLanyardCard({ profile, reducedMotion = false }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const swingPivotRef = useRef(null);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
  });

  const applyAngle = useCallback((deg) => {
    if (swingPivotRef.current) {
      swingPivotRef.current.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    }
  }, []);

  const startSwingLoop = useCallback(() => {
    if (rafRef.current) return;
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.04, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const stiffness = dragRef.current.active ? 160 : 48;
      const damping = dragRef.current.active ? 18 : 4.2;

      const force = (targetRef.current - angleRef.current) * stiffness - velRef.current * damping;
      velRef.current += force * dt;
      angleRef.current += velRef.current * dt;
      applyAngle(angleRef.current);

      if (
        !dragRef.current.active &&
        Math.abs(angleRef.current - targetRef.current) < 0.04 &&
        Math.abs(velRef.current) < 0.12
      ) {
        angleRef.current = targetRef.current;
        velRef.current = 0;
        applyAngle(angleRef.current);
        rafRef.current = 0;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyAngle]);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      lastX: event.clientX,
    };
    setIsDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic capture failures
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active || reducedMotion) return;
    const dx = event.clientX - drag.lastX;
    drag.lastX = event.clientX;
    if (!drag.moved && Math.abs(event.clientX - drag.startX) > 6) {
      drag.moved = true;
    }
    if (drag.moved) {
      // Dragging card right tilts pendulum counter-clockwise naturally around top anchor
      const totalDx = event.clientX - drag.startX;
      targetRef.current = Math.max(-24, Math.min(24, -totalDx * 0.14));
      velRef.current -= dx * 0.35;
      startSwingLoop();
    }
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const wasTap = !drag.moved;
    drag.active = false;
    setIsDragging(false);
    targetRef.current = 0;
    if (!reducedMotion) {
      startSwingLoop();
    }
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore release errors
    }
    if (wasTap) {
      setIsFlipped((prev) => !prev);
    }
  };

  const email = profile?.email || 'agstnarifin@gmail.com';
  const location = profile?.location || 'Yogyakarta, Indonesia';

  return (
    <div
      data-testid="about-detail-lanyard"
      className="flex flex-col items-center select-none"
    >
      {/* Top Hanging Pendulum Pivot */}
      <div
        ref={swingPivotRef}
        className="-mt-10 flex origin-top flex-col items-center will-change-transform sm:-mt-14"
      >
        {/* Woven Lanyard Ribbon Hanging From Top Edge */}
        <div
          aria-hidden="true"
          className="relative flex h-32 w-24 items-end justify-center sm:h-36"
        >
          <span
            className="about-detail-strap-left absolute top-0 left-1/2 h-full w-6 origin-bottom -translate-x-1/2 -rotate-[13deg] rounded-t-sm"
          />
          <span
            className="about-detail-strap-right absolute top-0 left-1/2 h-full w-6 origin-bottom -translate-x-1/2 rotate-[13deg] rounded-t-sm"
          />
          {/* Brushed Chrome Clasp */}
          <span className="about-detail-clasp relative z-10 -mb-2.5 flex h-8 w-8 flex-col items-center justify-end rounded-md pb-1.5">
            <span className="h-1.5 w-3.5 rounded-full bg-white/55" />
          </span>
        </div>

        {/* Interactive 3D Flippable Holo Glass ID Card */}
        <div
          role="button"
          tabIndex={0}
          data-testid="about-detail-id-card"
          data-flipped={isFlipped ? 'true' : 'false'}
          data-no-bubble-morph="true"
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? 'Sisi belakang kartu profil Agustian Arifin, ketuk untuk membalik ke depan'
              : 'Kartu profil Agustian Arifin, geser untuk menggoyang atau ketuk untuk membalik'
          }
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsFlipped((prev) => !prev);
            }
          }}
          className={`about-flip-scene relative h-[324px] w-[238px] touch-none rounded-[1.45rem] focus-visible:outline-none sm:h-[344px] sm:w-[252px] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className={`about-flip-inner relative h-full w-full ${
              isFlipped ? 'is-flipped' : ''
            }`}
          >
            {/* FRONT FACE: Holo Glass Caustic Frame + Photo + Name ONLY */}
            <div className="about-flip-face about-flip-front overflow-hidden rounded-[1.45rem]">
              <img
                src="/images/about-id-frame.webp"
                alt=""
                aria-hidden="true"
                width="768"
                height="1024"
                draggable="false"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              {/* Frosted Recessed Portrait Window (pixel-aligned to about-id-frame.webp inner recess) */}
              <div className="absolute top-[19.2%] left-[23.6%] z-10 flex h-[48%] w-[52.8%] items-end justify-center overflow-hidden rounded-[0.95rem] bg-gradient-to-b from-white/92 via-[#eef4fd]/84 to-[#d4e2f7]/62 shadow-inner">
                <img
                  src="/images/about-photo-sticker.webp"
                  alt="Agustian Arifin"
                  width="760"
                  height="633"
                  draggable="false"
                  className="pointer-events-none h-[116%] w-auto max-w-none translate-y-[9%] object-contain object-bottom"
                />
              </div>

              {/* Clean Name-Only Smoked Sapphire Glass Footer (No ID, No Barcode) */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-[#0f1d38]/92 via-[#15284c]/70 to-transparent px-4 pt-6 pb-5 text-center">
                <p className="font-hero m-0 text-[18px] leading-none font-bold tracking-[0.04em] text-white uppercase">
                  AGUSTIAN ARIFIN
                </p>
                <p className="font-ui mt-1.5 mb-0 text-[10.5px] font-medium tracking-[0.04em] text-[#ccebff]">
                  Full-Stack Developer
                </p>
              </div>
            </div>

            {/* BACK FACE: Smoked Sapphire Glass Contact & Focus Summary */}
            <div className="about-flip-face about-flip-back flex flex-col justify-between overflow-hidden rounded-[1.45rem] p-5 text-left">
              <div className="flex items-center justify-between">
                <span className="font-ui text-[10.5px] font-semibold tracking-[0.14em] text-[#a5e4f3] uppercase">
                  agstnarifin
                </span>
                <span className="font-ui text-[10px] font-medium text-[#b9cbf2]">
                  tap to flip ↻
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="font-hero m-0 text-[19px] leading-tight font-bold tracking-[0.03em] text-white uppercase">
                    AGUSTIAN ARIFIN
                  </p>
                  <p className="font-body mt-1 mb-0 text-[12px] text-[#c7d7ef]">
                    Full-Stack Web Developer &amp; Digital Creator
                  </p>
                </div>

                <dl className="m-0 space-y-1.5 border-t border-white/14 pt-3 text-[11.5px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9bb0cf]">based in</dt>
                    <dd className="m-0 font-medium text-white">{location}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9bb0cf]">open to</dt>
                    <dd className="m-0 font-medium text-white">
                      UI/UX · Design · Web
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#9bb0cf]">email</dt>
                    <dd className="m-0 truncate font-medium text-[#a5e4f3]">
                      {email}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="font-ui m-0 border-t border-white/14 pt-3 text-center text-[10px] font-medium tracking-[0.12em] text-[#9bb0cf] uppercase">
                Nifirart · Yogyakarta
              </p>
            </div>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="font-ui mt-4 mb-0 text-[11.5px] font-medium tracking-[0.02em] text-[var(--text-muted)]"
      >
        drag to swing · tap to flip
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
  const closeBtnRef = useRef(null);
  const moreBtnRef = useRef(null);
  const detailScrollRef = useRef(null);
  const detailStageRef = useRef(null);

  const email = profile?.email || 'agstnarifin@gmail.com';
  const location = profile?.location || 'Yogyakarta, Indonesia';
  const githubUrl =
    profile?.socials?.find((s) => s.id === 'github')?.url ||
    'https://github.com/agustianarifin';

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

  // Reorder skill groups in Detail right column to lead with AI & Tools -> Frontend & UI -> Backend -> Languages
  const orderedDetailGroups = [
    ...skillCategories.filter((g) => /ai/i.test(g.category)),
    ...skillCategories.filter((g) => /frontend/i.test(g.category)),
    ...skillCategories.filter((g) => /backend/i.test(g.category)),
    ...skillCategories.filter((g) => /language/i.test(g.category)),
  ];

  const greetingLetters = ['h', 'a', 'i', ' ', 'h', 'e', 'l', 'o', '!'];
  const sublineWords = [
    'Kalau',
    'ada',
    'waktu',
    'sebentar,',
    'boleh',
    'kenalan',
    'dulu?',
  ];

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
        {/* TOP SPLIT: Helvetica "About Me" + More Button + Concise Bio + Let's Connect (Left) | Wide 3D Lanyard Sweeping Under Let's Connect */}
        <div className="relative md:min-h-[480px] lg:min-h-[504px]">
          <div className="relative z-10 md:w-[50%] lg:w-[49%]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <h2
                id="heading-tentang"
                className="font-display m-0 text-[clamp(2.2rem,4.3vw,3.55rem)] leading-none font-bold tracking-[-0.04em]"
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

            <div className="font-body mt-3.5 flex flex-col gap-2.5 text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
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
            <div className="mt-4">
              <h3 className="font-display m-0 text-[1.08rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Let&apos;s Connect
              </h3>

              <ul className="mt-2 m-0 list-none space-y-1.5 p-0 text-[13px] font-medium text-[var(--text-secondary)]">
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
                    className="inline-flex min-h-[26px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:underline"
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
                    className="inline-flex min-h-[26px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] hover:underline"
                  >
                    github.com/agustianarifin
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Wide Static 3D Lanyard Artwork: Enlarged Card on Right, Flowing Tail Reaching Under Let's Connect */}
          <figure
            data-testid="about-lanyard-badge"
            className="pointer-events-none relative m-0 mt-5 flex w-full justify-center select-none md:absolute md:-top-12 md:-right-2 md:z-0 md:mt-0 md:w-[735px] lg:-top-[62px] lg:-right-3 lg:w-[845px]"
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

        {/* MIDDLE 2-COLUMN SPLIT: Education + Skills + Software & Tools (Left) | Locked/Empty Experience (Right) */}
        <div className="relative z-10 mt-5 grid gap-6 md:mt-4 md:grid-cols-12 md:gap-8 lg:mt-4">
          {/* LEFT SUB-COLUMN */}
          <div className="space-y-4 md:col-span-6">
            {/* Education Vertical Timeline */}
            <div>
              <h3 className="font-display m-0 text-[1.14rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Education
              </h3>

              <ol className="mt-2.5 m-0 list-none space-y-2.5 p-0">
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

            {/* Skills Pill Chips (UI/UX, Design, Agentic Coding) */}
            <div>
              <h3 className="font-display m-0 text-[1.14rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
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
            <div>
              <h3 className="font-display m-0 text-[1.14rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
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

          {/* RIGHT SUB-COLUMN: Experience (Locked / Empty State) */}
          <div className="flex flex-col md:col-span-6">
            <h3 className="font-display m-0 text-[1.14rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
              Experience
            </h3>

            {ABOUT_EXPERIENCE.length === 0 ? (
              <div
                data-testid="about-experience-locked"
                className="about-empty-experience mt-2.5 flex flex-1 flex-col items-center justify-center rounded-2xl px-6 py-7 text-center"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-glass-strong)] bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                  <PadlockGlyph size={18} />
                </span>
                <p className="font-ui mt-3 mb-0 text-[13.5px] font-semibold text-[var(--text-primary)]">
                  Riwayat Pengalaman Dikunci
                </p>
                <p className="font-body mt-1 mb-0 max-w-xs text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                  Bagian pengalaman sedang dikosongkan sementara selama proyek
                  privat masih dibatasi akses publiknya.
                </p>
              </div>
            ) : null}
          </div>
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

        {/* Soft Top Blur & Fade Veil matching #product and #project */}
        <div
          aria-hidden="true"
          className="about-detail-top-veil pointer-events-none absolute inset-x-0 top-0 z-30 h-24"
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

        {/* 3-Column Kenza-Style Editorial Detail Content */}
        <div
          ref={detailScrollRef}
          data-lenis-prevent
          className="relative z-10 flex-1 overflow-y-auto overscroll-contain pt-20 pb-12 sm:pt-24 sm:pb-14"
        >
          <div className="mx-auto grid w-full max-w-[1320px] items-start gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
            {/* COLUMN 1 (LEFT ~3 cols): Interactive Hanging Lanyard ID Card (drag to swing · tap to flip) */}
            <div className="about-detail-col about-detail-col-1 lg:sticky lg:top-4 lg:col-span-3">
              <DetailHangingLanyardCard
                profile={profile}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* COLUMN 2 (CENTER ~5 cols): Wide-Spaced Greeting + "my profile" + 2-Column Credentials */}
            <div className="about-detail-col about-detail-col-2 lg:col-span-5">
                {/* Wide-Spaced Editorial Greeting matching Kenza reference */}
                <div aria-label="Hai helo!">
                  <p
                    aria-hidden="true"
                    className="font-display m-0 flex w-full items-center justify-between text-[1.15rem] font-bold text-[var(--text-primary)] sm:text-[1.28rem]"
                  >
                    {greetingLetters.map((ch, idx) => (
                      <span key={idx}>{ch === ' ' ? '\u00A0' : ch}</span>
                    ))}
                  </p>
                  <p className="font-body mt-2.5 mb-0 flex w-full flex-wrap items-center justify-between gap-x-2 text-[13px] text-[var(--text-muted)] sm:text-[14px]">
                    {sublineWords.map((word, idx) => (
                      <span key={idx}>{word}</span>
                    ))}
                  </p>
                </div>

                {/* my profile */}
                <div className="mt-7">
                  <h3 className="font-display m-0 text-[15px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                    my profile
                  </h3>

                  <div className="font-body mt-3 flex flex-col gap-3.5 text-[13.5px] leading-[1.72] text-[var(--text-secondary)] sm:text-[14px]">
                    <p className="m-0">
                      Saya Agustian Arifin, Full-Stack Web Developer berbasis di
                      Yogyakarta yang senang mengubah alur sistem kompleks
                      menjadi antarmuka web yang rapi, cepat, dan nyaman
                      digunakan.
                    </p>
                    <p className="m-0">
                      Berangkat dari Informatika Universitas Ahmad Dahlan, saya
                      menggabungkan rekayasa backend yang terstruktur (Laravel,
                      API, basis data relasional) dengan kepekaan desain UI/UX
                      modern serta workflow pengembangan berbasis AI.
                    </p>
                    <p className="m-0">
                      Selain membangun aplikasi web, saya juga memproduksi aset
                      visual 3D dan 4K melalui Nifirart Design Studio untuk
                      kebutuhan antarmuka dan presentasi kreatif.
                    </p>
                  </div>
                </div>

                {/* 2-Column Credentials Grid Below Profile */}
                <div className="mt-8 grid gap-7 sm:grid-cols-2">
                  {/* Sub-column Left: Education, Publication & Language */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                        Education
                      </h4>
                      <div className="font-body mt-2.5 space-y-2.5 text-[12.5px] leading-relaxed">
                        <div>
                          <p className="m-0 font-semibold text-[var(--text-primary)]">
                            S1 Informatika
                          </p>
                          <p className="m-0 text-[var(--text-muted)]">
                            Universitas Ahmad Dahlan, Yogyakarta
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                        Publication
                      </h4>
                      <div className="font-body mt-2.5 text-[12.5px] leading-relaxed">
                        <p className="m-0 font-semibold text-[var(--text-primary)]">
                          Co-Author · Jurnal Dinamisia Vol. 8 No. 5
                        </p>
                        <p className="m-0 text-[var(--text-muted)]">
                          Digitalisasi Sistem Akuntansi Koperasi (2024)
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
                    </div>

                    <div>
                      <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                        Language
                      </h4>
                      <p className="font-body mt-2 mb-0 text-[12.5px] text-[var(--text-secondary)]">
                        Bahasa Indonesia · English
                      </p>
                    </div>
                  </div>

                  {/* Sub-column Right: Experience (Locked / Empty) & Focus */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                        Experience
                      </h4>
                      <div
                        data-testid="about-detail-experience-locked"
                        className="about-empty-experience mt-2.5 rounded-xl p-4 text-left"
                      >
                        <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                          <PadlockGlyph size={15} />
                          <span className="font-ui text-[12px] font-semibold text-[var(--text-primary)]">
                            Dikunci Sementara
                          </span>
                        </div>
                        <p className="font-body mt-1.5 mb-0 text-[12px] leading-relaxed text-[var(--text-muted)]">
                          Detail pengalaman proyek sedang disembunyikan
                          sementara karena bersifat privat.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-display m-0 text-[13.5px] font-bold text-[var(--text-primary)]">
                        Design &amp; Studio
                      </h4>
                      <div className="font-body mt-2.5 text-[12.5px] leading-relaxed">
                        <p className="m-0 font-semibold text-[var(--text-primary)]">
                          Nifirart Design Studio
                        </p>
                        <p className="m-0 text-[var(--text-muted)]">
                          Aset 3D UI Icons, 4K Backgrounds &amp; Mockup Stages
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* COLUMN 3 (RIGHT ~4 cols): Grouped Squircle Software & Tools Dock + Skill Pills */}
              <div className="about-detail-col about-detail-col-3 space-y-6 lg:col-span-4">
                {/* Active Tool Readout Slot */}
                <div className="flex min-h-[26px] items-center justify-between gap-2">
                  <span className="font-ui text-[11px] font-semibold tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    Software &amp; Tools
                  </span>
                  {activeTool ? (
                    <span className="font-ui text-[11.5px] font-semibold text-[var(--accent-primary)]">
                      {activeTool.name}
                      {activeTool.detail ? ` · ${activeTool.detail}` : ''}
                    </span>
                  ) : null}
                </div>

                {orderedDetailGroups.map((group) => (
                  <div key={group.category}>
                    <h4 className="font-display m-0 text-[12.5px] font-bold text-[var(--text-primary)]">
                      {group.category}
                    </h4>

                    <ul className="mt-2.5 m-0 flex list-none flex-wrap gap-2 p-0">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            title={`${item.name}${item.detail ? ` (${item.detail})` : ''}`}
                            aria-label={`${item.name}${item.detail ? ` - ${item.detail}` : ''}`}
                            onMouseEnter={() => setActiveTool(item)}
                            onMouseLeave={() => setActiveTool(null)}
                            onFocus={() => setActiveTool(item)}
                            onBlur={() => setActiveTool(null)}
                            onClick={() => setActiveTool(item)}
                            className="about-stack-squircle inline-flex h-11 w-11 items-center justify-center rounded-xl"
                          >
                            <TechIcon
                              name={item.icon}
                              color={item.color}
                              size={22}
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Compact Outlined Skill Pills Below Icons */}
                <div className="pt-1">
                  <ul
                    aria-label="Daftar keahlian"
                    className="m-0 flex list-none flex-wrap gap-1.5 p-0"
                  >
                    {ABOUT_DETAIL_SKILL_PILLS.map((pill) => (
                      <li
                        key={pill}
                        className="about-skill-pill font-ui inline-flex items-center rounded-full px-3.5 py-1.5 text-[11.5px] font-medium"
                      >
                        {pill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}

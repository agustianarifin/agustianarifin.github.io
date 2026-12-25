import React, { useCallback, useEffect, useRef, useState } from 'react';

const CARD_PALETTES = ['aqua', 'periwinkle', 'lilac', 'aqua', 'mint', 'periwinkle'];

// Exact Pillowfort desktop 5-visible-card fan keyframes (piecewise-linear interpolated)
const DESKTOP_FAN_SLOTS = [
  { d: -3, x: -86, y: -4.0, rot: -8, scale: 0.46, op: 0, dim: 0.6 },
  { d: -2, x: -67, y: -3.0, rot: 14, scale: 0.596, op: 1, dim: 0.38 },
  { d: -1, x: -39, y: -1.5, rot: -12, scale: 0.777, op: 1, dim: 0.38 },
  { d: 0, x: 0, y: 0.0, rot: 0, scale: 1.0, op: 1, dim: 0.0 },
  { d: 1, x: 39, y: -1.5, rot: 12, scale: 0.777, op: 1, dim: 0.38 },
  { d: 2, x: 67, y: -3.0, rot: -14, scale: 0.596, op: 1, dim: 0.38 },
  { d: 3, x: 86, y: -4.0, rot: 8, scale: 0.46, op: 0, dim: 0.6 },
];

// Exact Pillowfort mobile vertical peeling stack keyframes
const MOBILE_STACK_SLOTS = [
  { d: -1, x: -5, y: 30, rot: -5, scale: 0.94, op: 0, dim: 0.0 },
  { d: 0, x: 0, y: 0, rot: 0, scale: 1.0, op: 1, dim: 0.0 },
  { d: 1, x: 2, y: -36, rot: 3, scale: 0.74, op: 1, dim: 0.34 },
  { d: 2, x: -3, y: -60, rot: -4, scale: 0.58, op: 1, dim: 0.44 },
  { d: 3, x: 2, y: -76, rot: 2.5, scale: 0.47, op: 1, dim: 0.52 },
  { d: 4, x: 0, y: -84, rot: 0, scale: 0.4, op: 0, dim: 0.6 },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleSlots(slots, value) {
  if (value <= slots[0].d) return slots[0];
  const last = slots[slots.length - 1];
  if (value >= last.d) return last;

  for (let i = 0; i < slots.length - 1; i += 1) {
    const a = slots[i];
    const b = slots[i + 1];
    if (value >= a.d && value <= b.d) {
      const t = (value - a.d) / (b.d - a.d);
      return {
        x: lerp(a.x, b.x, t),
        y: lerp(a.y, b.y, t),
        rot: lerp(a.rot, b.rot, t),
        scale: lerp(a.scale, b.scale, t),
        op: lerp(a.op, b.op, t),
        dim: lerp(a.dim, b.dim, t),
      };
    }
  }
  return slots[0];
}

function wrapCircularOffset(rawOffset, count) {
  if (count <= 1) return 0;
  let d = ((rawOffset % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function ProjectMetaIcon({ category }) {
  if (/gis|government/i.test(category)) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
        <path d="M15 5.764v15" />
        <path d="M9 3.236v15" />
      </svg>
    );
  }
  if (/edutech|fintech/i.test(category)) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="7" height="7" x="3" y="3" rx="1.5" />
        <rect width="7" height="7" x="14" y="3" rx="1.5" />
        <rect width="7" height="7" x="14" y="14" rx="1.5" />
        <rect width="7" height="7" x="3" y="14" rx="1.5" />
      </svg>
    );
  }
  if (/ketenagakerjaan/i.test(category)) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </svg>
    );
  }
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  );
}

/**
 * #project: Pillowfort-style Scroll-Driven Fanned Card Showcase adapted to the
 * Holo Glass Caustic portfolio theme (Light & Dark modes):
 * - Monumental uppercase Oswald wordmark behind a sticky 5-visible-card fanned deck
 * - Chunky rounded tactile card surfaces with super-pill cover windows & collapsible front actions
 * - Click any back card, use Prev/Next/dots, or scroll smoothly to cycle all 6 projects
 * - Mobile (< 640px) switches to the exact vertical peeling card stack
 */
export default function ProjectsSection({
  projects = [],
  theme = 'light',
  reducedMotion = false,
  isInteractive = true,
  onScrollToY,
  onSelectProject,
  onOpenDetail,
}) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const frontIndexRef = useRef(0);
  const [frontIndex, setFrontIndex] = useState(0);

  const count = projects.length;
  const isDark = theme === 'dark';

  const applyFanTransforms = useCallback(
    (progress, isMobile) => {
      if (count === 0) return;

      const nextFront = Math.max(
        0,
        Math.min(count - 1, Math.round(progress))
      );
      if (nextFront !== frontIndexRef.current) {
        frontIndexRef.current = nextFront;
        setFrontIndex(nextFront);
      }

      for (let i = 0; i < count; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const d = isMobile
          ? i - progress
          : wrapCircularOffset(i - progress, count);

        const pose = sampleSlots(
          isMobile ? MOBILE_STACK_SLOTS : DESKTOP_FAN_SLOTS,
          d
        );

        let zIndex;
        if (isMobile) {
          zIndex = d < -0.5 ? 110 : Math.max(10, Math.round(100 - Math.max(0, d) * 20));
        } else {
          zIndex = Math.round(100 - Math.abs(d) * 20) + (d < 0 ? 1 : 0);
        }

        el.style.transform = `translate3d(${pose.x.toFixed(3)}%, ${pose.y.toFixed(3)}%, 0) rotate(${pose.rot.toFixed(3)}deg) scale(${pose.scale.toFixed(4)})`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = pose.op.toFixed(4);
        el.style.setProperty('--fan-dim', pose.dim.toFixed(4));
      }
    },
    [count]
  );

  // Scroll-scrubbed fan synchronization (zero idle CPU; 60/120fps on scroll)
  useEffect(() => {
    if (count === 0) return undefined;

    if (reducedMotion) {
      const isMobile = window.innerWidth <= 640;
      applyFanTransforms(frontIndex, isMobile);
      return undefined;
    }

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackRect = track.getBoundingClientRect();
      const stageHeight = stage.getBoundingClientRect().height;
      const scrollable = Math.max(1, trackRect.height - stageHeight);
      const rawFrac = -trackRect.top / scrollable;
      const clampedFrac = Math.max(0, Math.min(1, rawFrac));
      const progress = clampedFrac * Math.max(0, count - 1);
      const isMobile = window.innerWidth <= 640;

      applyFanTransforms(progress, isMobile);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [count, reducedMotion, frontIndex, applyFanTransforms]);

  const jumpToCard = useCallback(
    (targetIdx) => {
      if (count <= 1) return;
      const clampedIdx = ((targetIdx % count) + count) % count;

      if (reducedMotion) {
        setFrontIndex(clampedIdx);
        applyFanTransforms(clampedIdx, window.innerWidth <= 640);
        return;
      }

      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const stageHeight = stage.getBoundingClientRect().height;
      const scrollable = Math.max(1, track.getBoundingClientRect().height - stageHeight);
      const targetY = trackTop + (clampedIdx / (count - 1)) * scrollable;

      if (onScrollToY) {
        onScrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [count, reducedMotion, applyFanTransforms, onScrollToY]
  );

  // Keyboard ArrowLeft / ArrowRight cycles the fanned project deck when #project is active in viewport
  useEffect(() => {
    if (!isInteractive || count <= 1) return undefined;

    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
      ) {
        return;
      }
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;

      const track = trackRef.current;
      if (!track) return;
      const tr = track.getBoundingClientRect();
      const vh = window.innerHeight;
      if (tr.top <= vh * 0.4 && tr.bottom >= vh * 0.6) {
        event.preventDefault();
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        jumpToCard(frontIndexRef.current + delta);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInteractive, count, jumpToCard]);

  const activeProject = projects[frontIndex] || projects[0];

  if (count === 0) return null;

  return (
    <section
      id="project"
      aria-labelledby="heading-proyek"
      data-testid="project-showcase-section"
      className="project-showcase relative w-full"
    >
      <div
        ref={trackRef}
        className="project-showcase-track"
        style={{
          '--card-count': count,
          height: reducedMotion ? 'auto' : undefined,
        }}
      >
        <div
          ref={stageRef}
          className="project-showcase-stage"
          style={{
            position: reducedMotion ? 'relative' : undefined,
            top: reducedMotion ? 'auto' : undefined,
          }}
        >
          <div className="project-showcase-frame">
            {/* Monumental Display Wordmark Behind the Fanned Deck */}
            <h2
              id="heading-proyek"
              className="project-showcase-wordmark font-hero select-none"
            >
              SELECTED PROJECTS
            </h2>

            {/* Interactive Fanned Card Deck */}
            <div
              className="project-showcase-fan"
              role="region"
              aria-roledescription="carousel"
              aria-label="Katalog Proyek Pilihan"
            >
              {projects.map((project, idx) => {
                const isFront = idx === frontIndex;
                const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
                const metaLabel = `${project.category} · ${project.year} · ${project.statusBadge}`;

                return (
                  <article
                    key={project.id}
                    ref={(node) => {
                      cardRefs.current[idx] = node;
                    }}
                    data-testid={`project-fan-card-${idx}`}
                    data-palette={palette}
                    data-front={isFront ? 'true' : 'false'}
                    aria-current={isFront ? 'true' : undefined}
                    className={`project-fan-card ${isFront ? 'is-front' : ''}`}
                  >
                    <div className="project-fan-surface">
                      {/* Iconic Pillowfort Super-Rounded Cover Frame */}
                      <div className="project-fan-cover">
                        {project.stageImage ? (
                          <img
                            src={project.stageImage}
                            alt=""
                            aria-hidden="true"
                            width="924"
                            height="522"
                            decoding="async"
                            className={`project-fan-cover-bg ${
                              isDark ? 'opacity-45' : 'opacity-90'
                            }`}
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="project-fan-cover-fallback"
                          />
                        )}
                        <div className="project-fan-cover-inset">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width="800"
                            height="520"
                            decoding="async"
                            draggable="false"
                            className="project-fan-cover-shot"
                          />
                        </div>
                      </div>

                      {/* Title + Right Metadata Icon with Tooltip (exact Pillowfort row) */}
                      <div className="project-fan-text">
                        <div className="project-fan-title-row">
                          <h3
                            className="project-fan-title font-display"
                            title={project.title}
                          >
                            {project.title}
                          </h3>

                          <span
                            className="project-fan-meta"
                            role="img"
                            aria-label={metaLabel}
                          >
                            <ProjectMetaIcon category={project.category} />
                            <span
                              className="project-fan-meta-tooltip"
                              aria-hidden="true"
                            >
                              {metaLabel}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Expandable Bottom Action Row (reveals smoothly ONLY on front card) */}
                      <div className="project-fan-actions">
                        <div className="project-fan-actions-clip">
                          <div className="project-fan-actions-row">
                            <button
                              type="button"
                              tabIndex={isFront ? 0 : -1}
                              data-testid={
                                isFront ? 'more-proyek-btn' : undefined
                              }
                              onClick={onOpenDetail}
                              className="project-fan-btn project-fan-btn-secondary"
                            >
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <rect width="7" height="7" x="3" y="3" rx="1.5" />
                                <rect width="7" height="7" x="14" y="3" rx="1.5" />
                                <rect width="7" height="7" x="14" y="14" rx="1.5" />
                                <rect width="7" height="7" x="3" y="14" rx="1.5" />
                              </svg>
                              <span>Semua ({count})</span>
                            </button>

                            <button
                              type="button"
                              tabIndex={isFront ? 0 : -1}
                              onClick={(e) => onSelectProject(project, e)}
                              className="project-fan-btn project-fan-btn-primary"
                            >
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                              </svg>
                              <span>Studi Kasus</span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Atmospheric Dim Veil for Back Cards */}
                      <div className="project-fan-dim" aria-hidden="true" />

                      {/* Native Accessible Click Target on Back Cards to Bring Them Forward */}
                      {!isFront ? (
                        <button
                          type="button"
                          data-no-bubble-morph="true"
                          tabIndex={-1}
                          onClick={() => jumpToCard(idx)}
                          aria-label={`Tampilkan proyek ${project.title}`}
                          className="project-fan-back-trigger"
                        />
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Clean Bottom Deck Controls (Keyboard + Tap + Quick Glance Counter) */}
            <div className="project-showcase-controls">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block sm:min-w-[4.5rem]"
              />
              <button
                type="button"
                data-testid="project-fan-prev"
                onClick={() => jumpToCard(frontIndex - 1)}
                aria-label="Proyek sebelumnya"
                className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div
                className="project-showcase-dots"
                role="tablist"
                aria-label="Pilih proyek unggulan"
              >
                {projects.map((project, idx) => {
                  const isActive = idx === frontIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${String(idx + 1).padStart(2, '0')}: ${project.title}`}
                      onClick={() => jumpToCard(idx)}
                      className={`project-showcase-dot ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="project-showcase-dot-pill" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                data-testid="project-fan-next"
                onClick={() => jumpToCard(frontIndex + 1)}
                aria-label="Proyek berikutnya"
                className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <span
                aria-live="polite"
                className="font-mono-code hidden text-xs font-semibold text-[var(--text-muted)] sm:inline-block sm:min-w-[4.5rem] sm:text-right"
              >
                {String(frontIndex + 1).padStart(2, '0')} /{' '}
                {String(count).padStart(2, '0')}
              </span>
            </div>

            {activeProject ? (
              <p className="sr-only" aria-live="polite">
                Menampilkan proyek {frontIndex + 1} dari {count}:{' '}
                {activeProject.title} ({activeProject.category},{' '}
                {activeProject.year})
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

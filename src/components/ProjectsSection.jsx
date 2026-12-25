import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import InfiniteShowcaseCarousel from './InfiniteShowcaseCarousel';

const CARD_PALETTES = ['aqua', 'periwinkle', 'lilac', 'aqua', 'mint', 'periwinkle'];
const WALL_PALETTES = ['aqua', 'periwinkle', 'lilac', 'mint', 'pearl', 'periwinkle'];

// Organic upright constellation stagger offsets for the "Semua" infinite horizontal loop
const UPPER_ROW_OFFSETS = [0, 48, 8];
const LOWER_ROW_OFFSETS = [28, 0, 34];
const UPPER_ROW_X_OFFSETS = [0, -8, 10];
const LOWER_ROW_X_OFFSETS = [-6, 8, -8];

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
  if (/private|hidden|nda/i.test(category)) {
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
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  if (/empty|slot/i.test(category)) {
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
        <rect width="18" height="14" x="3" y="5" rx="2" strokeDasharray="3.5 2.5" />
        <path d="m7 15 10-6" />
      </svg>
    );
  }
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

function ChevronGlyph({ dir = 'left' }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === 'left' ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

function ExternalLinkGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function PlayArrowGlyph() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.5 5.6v12.8c0 .9 1 1.4 1.7.9l10.1-6.4c.7-.4.7-1.4 0-1.8L9.2 4.7c-.7-.5-1.7 0-1.7.9Z" />
    </svg>
  );
}

/**
 * #project: Holo Glass Caustic Project Showcase uniting:
 * 1. Resting Scroll-Driven Fanned Card Deck with automatic smooth snap-to-straight on scroll end,
 *    zero numbers, Archivo Narrow card typography, and real landing-page (or Stuart Little) thumbnails.
 * 2. In-Place "Semua" Unlimited Horizontal Loop sharing #product's exact top-bar choreography
 *    (Navbar glides left to compact pill, SELECTED PROJECTS scales into top-center, X spins in top-right).
 * 3. In-Place Zero-Vertical-Scroll "Studi Kasus" sharing #product's exact Detail showcase
 *    (steady flanking Prev/Next project arrows, directional cross-glide, description, links & full-size infinite carousel).
 */
export default function ProjectsSection({
  projects = [],
  theme = 'light',
  reducedMotion = false,
  isInteractive = true,
  isCatalogOpen = false,
  selectedProject = null,
  onScrollToY,
  onToggleCatalog,
  onSelectProject,
  onCloseProject,
  onNavigateContact,
}) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const frontIndexRef = useRef(0);
  const closeBtnRef = useRef(null);
  const lastSnapScrollYRef = useRef(0);
  const snapTimerRef = useRef(0);
  const isSnappingRef = useRef(false);
  const snapReleaseTimerRef = useRef(0);

  // Continuous circular phase offset so Next/Prev/side-card/dot clicks orbit infinitely
  // without ever reversing back across the scroll track (dots wrap cleanly on their own)
  const scrollProgressRef = useRef(0);
  const phaseCurrentRef = useRef(0);
  const phaseTargetRef = useRef(0);
  const phaseVelRef = useRef(0);
  const phaseRafRef = useRef(0);
  const phaseLastTimeRef = useRef(0);

  // Refs for the "Semua" unlimited horizontal loop pinboard
  const loopBandRef = useRef(null);
  const loopCanvasRef = useRef(null);
  const loopCycleRef = useRef(null);
  const loopCycleWidthRef = useRef(0);
  const loopCurrentRef = useRef(0);
  const loopTargetRef = useRef(0);
  const loopDragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
  });
  const suppressLoopClickUntilRef = useRef(0);
  const leaveCardTimerRef = useRef(0);
  const zReleaseTimerRef = useRef(0);
  const outgoingTimerRef = useRef(0);

  const [frontIndex, setFrontIndex] = useState(0);
  const [activeWallCardId, setActiveWallCardId] = useState(null);
  const [leavingWallCardId, setLeavingWallCardId] = useState(null);
  const [isLoopDragging, setIsLoopDragging] = useState(false);
  const [detailSwitchDir, setDetailSwitchDir] = useState('open');
  const [outgoingProject, setOutgoingProject] = useState(null);

  const count = projects.length;
  const isDark = theme === 'dark';
  const isDetailOpen = Boolean(selectedProject);
  const isStageExpanded = Boolean(isCatalogOpen || isDetailOpen);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      if (snapReleaseTimerRef.current) window.clearTimeout(snapReleaseTimerRef.current);
      if (phaseRafRef.current) window.cancelAnimationFrame(phaseRafRef.current);
      if (leaveCardTimerRef.current) window.clearTimeout(leaveCardTimerRef.current);
      if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
      if (outgoingTimerRef.current) window.clearTimeout(outgoingTimerRef.current);
    };
  }, []);

  const { upperRow, lowerRow } = useMemo(() => {
    const upper = [];
    const lower = [];
    projects.forEach((item, idx) => {
      if (idx % 2 === 0) {
        upper.push({ project: item, origIdx: idx });
      } else {
        lower.push({ project: item, origIdx: idx });
      }
    });
    return { upperRow: upper, lowerRow: lower };
  }, [projects]);

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1;
    return projects.findIndex((p) => p.id === selectedProject.id);
  }, [projects, selectedProject]);

  const prevProject =
    selectedIndex >= 0
      ? projects[(selectedIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    selectedIndex >= 0
      ? projects[(selectedIndex + 1) % projects.length]
      : null;

  const detailSlides = useMemo(() => {
    if (!selectedProject) return [];
    if (selectedProject.previewSlides?.length) {
      return selectedProject.previewSlides;
    }
    return selectedProject.image
      ? [
          {
            id: 'landing',
            label: selectedProject.title,
            src: selectedProject.image,
            fit: 'cover',
          },
        ]
      : [];
  }, [selectedProject]);

  // Preload immediate Prev & Next project preview slides for zero-flash directional glide
  useEffect(() => {
    if (!selectedProject) {
      setOutgoingProject(null);
      setDetailSwitchDir('open');
      return undefined;
    }
    const neighbors = [prevProject, nextProject].filter(Boolean);
    neighbors.forEach((proj) => {
      (proj.previewSlides || []).forEach((s) => {
        const img = new window.Image();
        img.decoding = 'async';
        img.src = s.src;
      });
    });
    return undefined;
  }, [selectedProject?.id, prevProject, nextProject]);

  const navigateDetailProject = useCallback(
    (targetProject, dir) => {
      if (!targetProject || targetProject.id === selectedProject?.id) return;
      if (outgoingTimerRef.current) {
        window.clearTimeout(outgoingTimerRef.current);
      }
      if (!reducedMotion && selectedProject) {
        setOutgoingProject({
          project: selectedProject,
          dir,
          stamp: performance.now(),
        });
        outgoingTimerRef.current = window.setTimeout(() => {
          setOutgoingProject(null);
          outgoingTimerRef.current = 0;
        }, 420);
      } else {
        setOutgoingProject(null);
      }
      setDetailSwitchDir(dir);
      onSelectProject?.(targetProject);
    },
    [selectedProject, reducedMotion, onSelectProject]
  );

  // Focus management when opening expanded Semua / Studi Kasus stage
  useEffect(() => {
    if (isStageExpanded) {
      setActiveWallCardId(null);
      setLeavingWallCardId(null);
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus({ preventScroll: true });
      }, 260);
      return () => window.clearTimeout(focusTimer);
    }
    setIsLoopDragging(false);
    return undefined;
  }, [isStageExpanded]);

  // Escape closes Studi Kasus -> Semua/Fan, or Semua -> Fan; ArrowUp/Down switches projects inside Studi Kasus
  useEffect(() => {
    if (!isStageExpanded) return undefined;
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
        if (isDetailOpen) {
          onCloseProject?.();
        } else if (isCatalogOpen) {
          onToggleCatalog?.(false);
        }
        return;
      }

      if (isDetailOpen) {
        if (
          event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
        ) {
          return;
        }
        if (event.key === 'ArrowDown' && nextProject) {
          event.preventDefault();
          navigateDetailProject(nextProject, 'next');
        } else if (event.key === 'ArrowUp' && prevProject) {
          event.preventDefault();
          navigateDetailProject(prevProject, 'prev');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isStageExpanded,
    isDetailOpen,
    isCatalogOpen,
    prevProject,
    nextProject,
    onCloseProject,
    onToggleCatalog,
    navigateDetailProject,
  ]);

  const applyFanTransforms = useCallback(
    (progress, isMobile) => {
      if (count === 0) return;

      const nextFront =
        ((Math.round(progress) % count) + count) % count;
      if (nextFront !== frontIndexRef.current) {
        frontIndexRef.current = nextFront;
        setFrontIndex(nextFront);
      }

      for (let i = 0; i < count; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let d;
        if (isMobile) {
          const mod = (((i - progress) % count) + count) % count;
          d = mod > count - 1 ? mod - count : mod;
        } else {
          d = wrapCircularOffset(i - progress, count);
        }

        const pose = sampleSlots(
          isMobile ? MOBILE_STACK_SLOTS : DESKTOP_FAN_SLOTS,
          d
        );

        let zIndex;
        if (isMobile) {
          zIndex =
            d < -0.5
              ? 110
              : Math.max(10, Math.round(100 - Math.max(0, d) * 20));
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

  // Smoothly glides the circular deck phase offset with a zero-overshoot critically damped spring
  const startPhaseSpring = useCallback(() => {
    if (reducedMotion) {
      phaseCurrentRef.current = phaseTargetRef.current;
      phaseVelRef.current = 0;
      applyFanTransforms(
        scrollProgressRef.current + phaseCurrentRef.current,
        window.innerWidth <= 640
      );
      return;
    }

    if (phaseRafRef.current) return;
    phaseLastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - phaseLastTimeRef.current) / 1000)
      );
      phaseLastTimeRef.current = now;

      const omega = 10.5;
      const x = phaseCurrentRef.current - phaseTargetRef.current;
      const v = phaseVelRef.current;
      const e = Math.exp(-omega * dt);
      const nextX = (x + (v + omega * x) * dt) * e;
      const nextV = (v - (v + omega * x) * omega * dt) * e;

      if (Math.abs(nextX) < 0.0008 && Math.abs(nextV) < 0.004) {
        phaseCurrentRef.current = phaseTargetRef.current;
        phaseVelRef.current = 0;
        applyFanTransforms(
          scrollProgressRef.current + phaseCurrentRef.current,
          window.innerWidth <= 640
        );
        phaseRafRef.current = 0;
        return;
      }

      phaseCurrentRef.current = phaseTargetRef.current + nextX;
      phaseVelRef.current = nextV;
      applyFanTransforms(
        scrollProgressRef.current + phaseCurrentRef.current,
        window.innerWidth <= 640
      );
      phaseRafRef.current = window.requestAnimationFrame(tick);
    };

    phaseRafRef.current = window.requestAnimationFrame(tick);
  }, [reducedMotion, applyFanTransforms]);

  // Relative forward (+1) or backward (-1) circular orbit (never reverse-spins across the deck!)
  const stepDeckBy = useCallback(
    (delta) => {
      if (count <= 1 || delta === 0) return;
      phaseTargetRef.current = Math.round(phaseTargetRef.current) + delta;
      startPhaseSpring();
    },
    [count, startPhaseSpring]
  );

  // Shortest circular path to a specific card index (used when clicking a peeking card or bottom dot)
  const focusCardIndex = useCallback(
    (targetIdx) => {
      if (count <= 1) return;
      const currentTargetFront =
        ((Math.round(scrollProgressRef.current + phaseTargetRef.current) % count) +
          count) %
        count;
      const delta = wrapCircularOffset(targetIdx - currentTargetFront, count);
      if (delta === 0) return;
      phaseTargetRef.current = Math.round(phaseTargetRef.current) + delta;
      startPhaseSpring();
    },
    [count, startPhaseSpring]
  );

  // Smoothly straightens vertical scroll position when user stops partway between cards
  const snapScrollToSlot = useCallback(
    (slotIdx, duration = 0.56) => {
      if (count <= 1 || reducedMotion) return;
      const clampedSlot = Math.max(0, Math.min(count - 1, slotIdx));

      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }

      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackRect = track.getBoundingClientRect();
      const trackTop = trackRect.top + window.scrollY;
      const stageHeight = stage.getBoundingClientRect().height;
      const scrollable = Math.max(1, trackRect.height - stageHeight);
      const targetY = trackTop + (clampedSlot / (count - 1)) * scrollable;

      isSnappingRef.current = true;
      if (snapReleaseTimerRef.current) {
        window.clearTimeout(snapReleaseTimerRef.current);
      }
      snapReleaseTimerRef.current = window.setTimeout(() => {
        isSnappingRef.current = false;
        snapReleaseTimerRef.current = 0;
      }, Math.round(duration * 1000) + 120);

      if (onScrollToY) {
        onScrollToY(targetY, duration);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [count, reducedMotion, onScrollToY]
  );

  // Scroll-scrubbed fan synchronization + automatic smooth snap-to-straight when scroll stops partway
  useEffect(() => {
    if (count === 0) return undefined;

    if (reducedMotion) {
      const isMobile = window.innerWidth <= 640;
      applyFanTransforms(
        scrollProgressRef.current + phaseCurrentRef.current,
        isMobile
      );
      return undefined;
    }

    let rafId = 0;
    lastSnapScrollYRef.current = window.scrollY;

    const cancelPendingSnap = () => {
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }
      isSnappingRef.current = false;
      if (snapReleaseTimerRef.current) {
        window.clearTimeout(snapReleaseTimerRef.current);
        snapReleaseTimerRef.current = 0;
      }
    };

    const runCenterSnap = () => {
      snapTimerRef.current = 0;
      if (
        !isInteractive ||
        isStageExpanded ||
        isSnappingRef.current ||
        phaseRafRef.current
      ) {
        return;
      }
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackRect = track.getBoundingClientRect();
      const stageHeight = stage.getBoundingClientRect().height;
      const scrollable = Math.max(1, trackRect.height - stageHeight);
      const isPinned = trackRect.top < -4 && trackRect.bottom > stageHeight + 4;
      if (!isPinned) return;

      const rawFrac = -trackRect.top / scrollable;
      const clampedFrac = Math.max(0, Math.min(1, rawFrac));
      const progress = clampedFrac * Math.max(0, count - 1);
      const nearestSlot = Math.round(progress);

      if (Math.abs(progress - nearestSlot) > 0.012) {
        snapScrollToSlot(nearestSlot, 0.56);
      }
    };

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

      scrollProgressRef.current = progress;
      applyFanTransforms(progress + phaseCurrentRef.current, isMobile);

      const isPinned = trackRect.top < -4 && trackRect.bottom > stageHeight + 4;
      lastSnapScrollYRef.current = window.scrollY;

      if (!isInteractive || isStageExpanded || !isPinned || isSnappingRef.current) {
        if (!isPinned && snapTimerRef.current) {
          window.clearTimeout(snapTimerRef.current);
          snapTimerRef.current = 0;
        }
        return;
      }

      // Always reset debounce while scrolling/Lenis inertia is active; only straighten once fully settled
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(runCenterSnap, 230);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', cancelPendingSnap, { passive: true });
    window.addEventListener('touchstart', cancelPendingSnap, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', cancelPendingSnap);
      window.removeEventListener('touchstart', cancelPendingSnap);
    };
  }, [
    count,
    reducedMotion,
    isInteractive,
    isStageExpanded,
    applyFanTransforms,
    snapScrollToSlot,
  ]);

  // Keyboard ArrowLeft / ArrowRight orbits the resting fanned project deck continuously without reverse spin
  useEffect(() => {
    if (!isInteractive || isStageExpanded || count <= 1) return undefined;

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
        stepDeckBy(delta);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInteractive, isStageExpanded, count, stepDeckBy]);

  // Expanded "Semua" mode: butter-smooth 4-cycle unlimited infinite horizontal loop (zero edge gap up to 4K!)
  useEffect(() => {
    if (!isCatalogOpen) return undefined;

    const wrap = (val, mod) => {
      if (mod <= 0) return 0;
      return ((val % mod) + mod) % mod;
    };

    const measureCycle = () => {
      if (loopCycleRef.current) {
        const w = loopCycleRef.current.offsetWidth;
        if (w > 0) loopCycleWidthRef.current = w;
      }
    };

    loopCurrentRef.current = 0;
    loopTargetRef.current = 0;
    measureCycle();

    const applyLoopTransform = () => {
      const cycleW = loopCycleWidthRef.current;
      if (!loopCanvasRef.current || cycleW <= 0) return;
      // Wrap strictly within [cycleW, 2 * cycleW) so cycle-0 covers left lower-row stagger
      // and cycle-2/cycle-3 always fill the right edge cleanly with zero gap or pop
      const renderPan = cycleW + wrap(loopCurrentRef.current, cycleW);
      loopCanvasRef.current.style.transform = `translate3d(${(-renderPan).toFixed(2)}px, 0, 0)`;
    };

    applyLoopTransform();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measureCycle();
            applyLoopTransform();
          })
        : null;
    if (ro && loopCycleRef.current) ro.observe(loopCycleRef.current);

    if (isDetailOpen) {
      return () => ro?.disconnect();
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (loopCycleWidthRef.current <= 0) {
        measureCycle();
      }

      const diff = loopTargetRef.current - loopCurrentRef.current;
      if (reducedMotion || Math.abs(diff) < 0.08) {
        loopCurrentRef.current = loopTargetRef.current;
        applyLoopTransform();
        rafId = 0;
        return;
      }

      const factor = 1 - Math.exp(-7.5 * dt);
      loopCurrentRef.current += diff * factor;
      applyLoopTransform();
      rafId = window.requestAnimationFrame(tick);
    };

    const ensureTicking = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleWheel = (event) => {
      event.preventDefault();
      let dx = event.deltaX;
      let dy = event.deltaY;
      if (event.deltaMode === 1) {
        dx *= 32;
        dy *= 32;
      } else if (event.deltaMode === 2) {
        dx *= 420;
        dy *= 420;
      }
      const primaryDelta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      loopTargetRef.current += primaryDelta * 1.65;
      ensureTicking();
    };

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
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageDown'
      ) {
        event.preventDefault();
        loopTargetRef.current += event.key === 'PageDown' ? 680 : 380;
        ensureTicking();
      } else if (
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageUp'
      ) {
        event.preventDefault();
        loopTargetRef.current -= event.key === 'PageUp' ? 680 : 380;
        ensureTicking();
      }
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      if (
        event.target instanceof Element &&
        event.target.closest('button, a, [role="button"]')
      ) {
        return;
      }
      loopDragRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        lastX: event.clientX,
      };
      setIsLoopDragging(true);
    };

    const handlePointerMove = (event) => {
      const drag = loopDragRef.current;
      if (!drag.active) return;
      const dx = drag.lastX - event.clientX;
      drag.lastX = event.clientX;
      if (!drag.moved && Math.abs(event.clientX - drag.startX) > 6) {
        drag.moved = true;
        setActiveWallCardId(null);
      }
      if (drag.moved) {
        loopTargetRef.current += dx * 1.35;
        ensureTicking();
      }
    };

    const endDrag = () => {
      const drag = loopDragRef.current;
      if (!drag.active) return;
      if (drag.moved) {
        suppressLoopClickUntilRef.current = performance.now() + 180;
      }
      drag.active = false;
      drag.moved = false;
      setIsLoopDragging(false);
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let touchLastX = 0;
    let touchLastY = 0;
    const handleTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      const t = event.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchLastX = t.clientX;
      touchLastY = t.clientY;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length !== 1) return;
      const t = event.touches[0];
      const dx = touchLastX - t.clientX;
      const dy = touchLastY - t.clientY;
      touchLastX = t.clientX;
      touchLastY = t.clientY;
      if (
        Math.abs(t.clientX - touchStartX) > 4 ||
        Math.abs(t.clientY - touchStartY) > 4
      ) {
        event.preventDefault();
      }
      const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
      loopTargetRef.current += delta * 1.35;
      ensureTicking();
    };

    const bandEl = loopBandRef.current;
    window.addEventListener('wheel', handleWheel, { passive: false });
    bandEl?.addEventListener('pointerdown', handlePointerDown);
    bandEl?.addEventListener('touchstart', handleTouchStart, { passive: true });
    bandEl?.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      ro?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      bandEl?.removeEventListener('pointerdown', handlePointerDown);
      bandEl?.removeEventListener('touchstart', handleTouchStart);
      bandEl?.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCatalogOpen, isDetailOpen, reducedMotion, count]);

  const snapStageFlushTop = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    if (Math.abs(stageRect.top) > 2) {
      window.scrollTo({
        top: window.scrollY + stageRect.top,
        behavior: 'instant',
      });
    }
  };

  const handleOpenCatalog = () => {
    snapStageFlushTop();
    onToggleCatalog?.(true);
  };

  const handleOpenCaseStudy = (project, event) => {
    if (performance.now() < suppressLoopClickUntilRef.current) {
      event?.preventDefault?.();
      return;
    }
    setOutgoingProject(null);
    setDetailSwitchDir('open');
    snapStageFlushTop();
    onSelectProject?.(project);
  };

  const handleCloseAction = () => {
    if (isDetailOpen) {
      onCloseProject?.();
      return;
    }
    onToggleCatalog?.(false);
  };

  const activateWallCard = useCallback((id) => {
    if (loopDragRef.current.active) return;
    if (leaveCardTimerRef.current) {
      window.clearTimeout(leaveCardTimerRef.current);
      leaveCardTimerRef.current = 0;
    }
    setActiveWallCardId((prev) => {
      if (prev && prev !== id) {
        setLeavingWallCardId(prev);
        if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
        zReleaseTimerRef.current = window.setTimeout(() => {
          setLeavingWallCardId(null);
        }, 380);
      }
      return id;
    });
  }, []);

  const scheduleDeactivateWallCard = useCallback((id) => {
    if (leaveCardTimerRef.current) window.clearTimeout(leaveCardTimerRef.current);
    leaveCardTimerRef.current = window.setTimeout(() => {
      leaveCardTimerRef.current = 0;
      setActiveWallCardId((prev) => {
        if (prev !== id) return prev;
        setLeavingWallCardId(id);
        if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
        zReleaseTimerRef.current = window.setTimeout(() => {
          setLeavingWallCardId((curr) => (curr === id ? null : curr));
        }, 380);
        return null;
      });
    }, 65);
  }, []);

  const renderWallCard = ({ project, origIdx }, rowIdx, isLower, cycleIdx = 0) => {
    const palette = WALL_PALETTES[origIdx % WALL_PALETTES.length];
    const yOffsets = isLower ? LOWER_ROW_OFFSETS : UPPER_ROW_OFFSETS;
    const xOffsets = isLower ? LOWER_ROW_X_OFFSETS : UPPER_ROW_X_OFFSETS;
    const yOffset = yOffsets[rowIdx % yOffsets.length];
    const xOffset = xOffsets[rowIdx % xOffsets.length];
    const isClone = cycleIdx !== 1;
    const disableTab = isClone || isDetailOpen || !isCatalogOpen;
    const instanceKey = `${cycleIdx}-${project.id}`;
    const cardState =
      activeWallCardId === instanceKey
        ? 'active'
        : leavingWallCardId === instanceKey
          ? 'leaving'
          : 'idle';
    const externalHref = project.liveUrl || project.repoUrl;
    const externalLabel = project.liveUrl ? 'Jurnal' : 'GitHub';

    return (
      <article
        key={instanceKey}
        data-testid={
          isClone
            ? `project-wall-clone-${cycleIdx}-${project.id}`
            : `project-wall-card-${project.id}`
        }
        data-palette={palette}
        data-card-state={cardState}
        className="product-wall-card"
        style={{ '--wall-x': `${xOffset}px`, '--wall-y': `${yOffset}px` }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'touch' || isDetailOpen) return;
          activateWallCard(instanceKey);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'touch' || isDetailOpen) return;
          scheduleDeactivateWallCard(instanceKey);
        }}
        onFocus={() => {
          if (!isDetailOpen) activateWallCard(instanceKey);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            scheduleDeactivateWallCard(instanceKey);
          }
        }}
      >
        <div className="product-wall-shell">
          <div className="product-wall-surface">
            <button
              type="button"
              tabIndex={disableTab ? -1 : 0}
              data-no-bubble-morph="true"
              onClick={(e) => handleOpenCaseStudy(project, e)}
              aria-label={`Buka studi kasus ${project.title}`}
              className="product-wall-main-trigger"
            >
              <div className="product-wall-thumb relative overflow-hidden rounded-[1.7rem] border border-black/10 bg-[#0d1320]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="1200"
                  height="675"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="h-full w-full object-cover select-none"
                />
              </div>

              <div className="product-wall-body">
                <div className="product-wall-title-row">
                  <h3 className="product-wall-title" title={project.title}>
                    {project.title}
                  </h3>
                  <span className="product-wall-hover-mark" aria-hidden="true">
                    <ProjectMetaIcon category={project.category} />
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div className="product-wall-tray">
            <div className="product-wall-actions-row">
              {externalHref ? (
                <a
                  href={externalHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  tabIndex={disableTab ? -1 : 0}
                  className="product-wall-chip-link"
                >
                  <ExternalLinkGlyph />
                  <span>{externalLabel}</span>
                </a>
              ) : null}

              <button
                type="button"
                tabIndex={disableTab ? -1 : 0}
                onClick={(e) => handleOpenCaseStudy(project, e)}
                className="product-wall-chip-cta"
              >
                <PlayArrowGlyph />
                <span>Studi Kasus</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  const renderWallCycle = (cycleIdx) => (
    <div
      key={`proj-cycle-${cycleIdx}`}
      ref={cycleIdx === 1 ? loopCycleRef : undefined}
      aria-hidden={cycleIdx !== 1 ? true : undefined}
      data-testid={`project-wall-cycle-${cycleIdx}`}
      className="product-wall-cycle"
    >
      <div className="product-wall-row product-wall-row-upper">
        {upperRow.map((entry, idx) =>
          renderWallCard(entry, idx, false, cycleIdx)
        )}
      </div>

      {lowerRow.length > 0 ? (
        <div className="product-wall-row product-wall-row-lower">
          {lowerRow.map((entry, idx) =>
            renderWallCard(entry, idx, true, cycleIdx)
          )}
        </div>
      ) : null}
    </div>
  );

  const activeProject = projects[frontIndex] || projects[0];

  if (count === 0) return null;

  return (
    <section
      id="project"
      aria-labelledby="heading-proyek"
      data-testid="project-showcase-section"
      data-catalog-open={isCatalogOpen ? 'true' : 'false'}
      data-detail-open={isDetailOpen ? 'true' : 'false'}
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
          data-testid="project-showcase-stage"
          className={`project-showcase-stage ${isDark ? 'is-dark' : ''} ${
            isStageExpanded ? 'is-expanded' : ''
          }`}
          style={{
            position: reducedMotion ? 'relative' : undefined,
            top: reducedMotion ? 'auto' : undefined,
          }}
        >
          {/* Architectural Grid Backdrop revealed smoothly during "Semua" & "Studi Kasus" modes */}
          <div
            aria-hidden="true"
            data-testid="project-stage-grid"
            className={`project-stage-grid ${isStageExpanded ? 'is-visible' : ''}`}
          />

          {/* Soft Top Blur & Fade Veil behind top-left compact Navbar, scaled heading & X button */}
          <div
            aria-hidden="true"
            data-testid="project-top-blur-veil"
            className={`project-catalog-top-veil pointer-events-none absolute inset-x-0 top-0 z-30 h-28 ${
              isStageExpanded ? 'is-visible' : ''
            }`}
          />

          {/* Choreographed "SELECTED PROJECTS" Wordmark (sits behind resting deck, lifts to z-40 when docked top) */}
          <div
            data-testid="project-heading-morph"
            aria-hidden={isDetailOpen}
            className={`project-heading-morph pointer-events-none flex justify-center px-4 text-center ${
              isStageExpanded ? 'z-40 is-docked-top' : 'z-[1]'
            } ${isDetailOpen ? 'is-swapped-out' : ''}`}
          >
            <h2
              id="heading-proyek"
              className="project-showcase-wordmark font-hero select-none"
            >
              SELECTED PROJECTS
            </h2>
          </div>

          {/* Studi Kasus Top-Center Project Name flanked directly by Prev (Left) & Next (Right) Project Buttons */}
          {selectedProject ? (
            <div
              data-testid="project-detail-title-dock"
              className="product-detail-title-dock pointer-events-none absolute inset-x-0 top-3 z-40 flex h-11 items-center justify-center px-16 sm:top-3.5 sm:px-48"
            >
              <div className="pointer-events-auto inline-flex max-w-full items-center gap-2 sm:gap-3.5">
                <button
                  type="button"
                  data-testid="project-detail-prev"
                  onClick={() =>
                    prevProject && navigateDetailProject(prevProject, 'prev')
                  }
                  aria-label={
                    prevProject
                      ? `Proyek sebelumnya: ${prevProject.title}`
                      : 'Proyek sebelumnya'
                  }
                  className="product-detail-nav-arrow product-detail-nav-prev btn-crystal-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                >
                  <ChevronGlyph dir="left" />
                </button>

                <div
                  data-testid="project-detail-title-slot"
                  className="relative grid w-[164px] place-items-center overflow-hidden py-1 sm:w-[340px] md:w-[440px]"
                >
                  {outgoingProject ? (
                    <span
                      key={`out-proj-title-${outgoingProject.project.id}-${outgoingProject.stamp}`}
                      aria-hidden="true"
                      className={`font-hero pointer-events-none col-start-1 row-start-1 m-0 max-w-full truncate text-[clamp(1.02rem,1.95vw,1.58rem)] leading-none font-bold tracking-[-0.02em] uppercase select-none ${
                        outgoingProject.dir === 'next'
                          ? 'product-dir-leave-next'
                          : 'product-dir-leave-prev'
                      }`}
                    >
                      <span className="about-me-gradient">
                        {outgoingProject.project.title}
                      </span>
                    </span>
                  ) : null}

                  <h2
                    key={selectedProject.id}
                    data-testid="project-detail-active-title"
                    className={`font-hero col-start-1 row-start-1 m-0 max-w-full truncate text-[clamp(1.02rem,1.95vw,1.58rem)] leading-none font-bold tracking-[-0.02em] uppercase select-none ${
                      detailSwitchDir === 'next'
                        ? 'product-dir-enter-next'
                        : detailSwitchDir === 'prev'
                          ? 'product-dir-enter-prev'
                          : 'product-heading-swap'
                    }`}
                    title={selectedProject.title}
                  >
                    <span className="about-me-gradient">
                      {selectedProject.title}
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  data-testid="project-detail-next"
                  onClick={() =>
                    nextProject && navigateDetailProject(nextProject, 'next')
                  }
                  aria-label={
                    nextProject
                      ? `Proyek berikutnya: ${nextProject.title}`
                      : 'Proyek berikutnya'
                  }
                  className="product-detail-nav-arrow product-detail-nav-next btn-crystal-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                >
                  <ChevronGlyph dir="right" />
                </button>
              </div>
            </div>
          ) : null}

          {/* Choreographed Top-Right "X" Close Button */}
          <button
            ref={closeBtnRef}
            type="button"
            data-testid="project-catalog-close-btn"
            aria-label={
              isDetailOpen
                ? 'Tutup studi kasus proyek'
                : 'Tutup mode jelajah penuh semua proyek'
            }
            aria-hidden={!isStageExpanded}
            tabIndex={isStageExpanded ? 0 : -1}
            onClick={handleCloseAction}
            className={`product-catalog-close btn-crystal-glass absolute top-3 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full sm:top-3.5 sm:right-6 ${
              isStageExpanded ? 'is-visible' : ''
            }`}
          >
            <CloseXGlyph />
          </button>

          {/* Resting Fanned Card Deck Layer */}
          <div
            aria-hidden={isStageExpanded}
            className={`project-fan-layer project-showcase-frame ${
              isStageExpanded ? 'is-receded' : ''
            }`}
          >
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
                      {/* Full-bleed Landing Page / Stuart Little Thumbnail inside Super-Rounded Cover */}
                      <div className="project-fan-cover">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width="1200"
                          height="675"
                          decoding="async"
                          draggable="false"
                          className="project-fan-cover-shot"
                        />
                      </div>

                      {/* Condensed Bold Product-Matched Card Title + Metadata Tooltip Icon */}
                      <div className="project-fan-text">
                        <div className="project-fan-title-row">
                          <h3
                            className="project-fan-title font-card-title"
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
                              tabIndex={isFront && !isStageExpanded ? 0 : -1}
                              data-testid={
                                isFront ? 'more-proyek-btn' : undefined
                              }
                              onClick={handleOpenCatalog}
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
                              <span>Semua</span>
                            </button>

                            <button
                              type="button"
                              tabIndex={isFront && !isStageExpanded ? 0 : -1}
                              data-testid={
                                isFront ? 'project-case-study-btn' : undefined
                              }
                              onClick={(e) => handleOpenCaseStudy(project, e)}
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

                      {/* Native Accessible Click Target on Back Cards to Bring Them Forward via Shortest Circular Path */}
                      {!isFront ? (
                        <button
                          type="button"
                          data-no-bubble-morph="true"
                          tabIndex={-1}
                          onClick={() => focusCardIndex(idx)}
                          aria-label={`Tampilkan proyek ${project.title}`}
                          className="project-fan-back-trigger"
                        />
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Clean Number-Free Bottom Deck Controls */}
            <div className="project-showcase-controls">
              <button
                type="button"
                tabIndex={isStageExpanded ? -1 : 0}
                data-testid="project-fan-prev"
                onClick={() => stepDeckBy(-1)}
                aria-label="Proyek sebelumnya"
                className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <ChevronGlyph dir="left" />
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
                      tabIndex={isStageExpanded ? -1 : 0}
                      aria-selected={isActive}
                      aria-label={project.title}
                      onClick={() => focusCardIndex(idx)}
                      className={`project-showcase-dot ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="project-showcase-dot-pill" />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                tabIndex={isStageExpanded ? -1 : 0}
                data-testid="project-fan-next"
                onClick={() => stepDeckBy(1)}
                aria-label="Proyek berikutnya"
                className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <ChevronGlyph dir="right" />
              </button>
            </div>

            {activeProject ? (
              <p className="sr-only" aria-live="polite">
                Menampilkan proyek: {activeProject.title} (
                {activeProject.category})
              </p>
            ) : null}
          </div>

          {/* In-Place "Semua" Unlimited Horizontal Loop Layer (mirrors #product More) */}
          {isCatalogOpen ? (
            <div
              ref={loopBandRef}
              data-testid="project-all-loop-stage"
              aria-hidden={isDetailOpen}
              className={`project-catalog-layer absolute inset-0 z-20 flex flex-col pt-20 pb-5 sm:pt-22 ${
                isLoopDragging ? 'is-dragging' : ''
              } ${isDetailOpen ? 'is-detail-open' : ''}`}
            >
              <div className="project-wall-fade-left" aria-hidden="true" />
              <div className="project-wall-fade-right" aria-hidden="true" />

              <div className="project-catalog-enter flex min-h-0 flex-1 flex-col">
                <div
                  ref={loopCanvasRef}
                  data-testid="project-wall-canvas"
                  className="product-wall-canvas project-wall-canvas-wide is-infinite-loop relative z-10 my-auto"
                >
                  {renderWallCycle(0)}
                  {renderWallCycle(1)}
                  {renderWallCycle(2)}
                  {renderWallCycle(3)}
                </div>

                <div className="relative z-20 mt-2 flex min-h-[32px] items-center justify-center">
                  <p
                    data-testid="project-loop-hint"
                    className="font-ui pointer-events-none m-0 text-[11.5px] font-medium tracking-[0.02em] text-[var(--text-secondary)] opacity-80 select-none"
                  >
                    Scroll atau geser bebas - semua proyek pilihan looping tanpa batas
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* Zero-Vertical-Scroll In-Place "Studi Kasus" Showcase (mirrors #product Detail) */}
          {selectedProject ? (
            <div
              data-testid="project-inline-detail"
              role="region"
              aria-label={`Studi kasus ${selectedProject.title}`}
              className="product-detail-stage"
            >
              <div className="product-detail-flow flex h-full w-full flex-col justify-between pt-20 pb-3 sm:pt-22 sm:pb-4">
                {/* 1. Complete Project Summary & Tech Stack */}
                <div className="mx-auto w-full max-w-3xl shrink-0 px-5 text-center sm:px-8">
                  <div className="relative grid min-h-[4.6rem] items-center overflow-hidden">
                    {outgoingProject ? (
                      <p
                        key={`out-proj-desc-${outgoingProject.project.id}-${outgoingProject.stamp}`}
                        aria-hidden="true"
                        className={`font-body pointer-events-none col-start-1 row-start-1 m-0 line-clamp-3 text-[13.5px] leading-[1.65] text-[var(--text-secondary)] sm:text-[14.5px] ${
                          outgoingProject.dir === 'next'
                            ? 'product-copy-leave-next'
                            : 'product-copy-leave-prev'
                        }`}
                      >
                        {outgoingProject.project.summary}
                      </p>
                    ) : null}

                    <p
                      key={`in-proj-desc-${selectedProject.id}`}
                      data-testid="project-detail-description"
                      className={`font-body col-start-1 row-start-1 m-0 line-clamp-3 text-[13.5px] leading-[1.65] text-[var(--text-secondary)] sm:text-[14.5px] ${
                        detailSwitchDir === 'next'
                          ? 'product-copy-enter-next'
                          : detailSwitchDir === 'prev'
                            ? 'product-copy-enter-prev'
                            : ''
                      }`}
                    >
                      {selectedProject.summary}
                    </p>
                  </div>

                  {/* Subtle Tech Stack Line */}
                  {selectedProject.techStack?.length ? (
                    <p
                      data-testid="project-detail-stack"
                      className="font-ui mt-1.5 mb-0 truncate text-[11.5px] font-medium tracking-[0.01em] text-[var(--text-muted)]"
                    >
                      {selectedProject.techStack.join(' · ')}
                    </p>
                  ) : null}

                  {/* 2. Rock-Steady Direct Action Links right beneath Description */}
                  <div
                    data-testid="project-detail-links-section"
                    className="mt-3 flex flex-wrap items-center justify-center gap-2"
                  >
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        data-testid="project-detail-link-live"
                        className="btn-crystal-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
                      >
                        <span>{selectedProject.liveLabel || 'Buka Live'}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}

                    {selectedProject.repoUrl ? (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        data-testid="project-detail-link-github"
                        className={`${
                          selectedProject.liveUrl
                            ? 'btn-crystal-glass'
                            : 'btn-crystal-primary'
                        } inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold`}
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}

                    {!selectedProject.liveUrl &&
                    !selectedProject.repoUrl &&
                    onNavigateContact ? (
                      <button
                        type="button"
                        data-testid="project-detail-link-contact"
                        onClick={onNavigateContact}
                        className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
                      >
                        <span>Hubungi via Contact</span>
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* 3. Full-Size Tab-Free Infinite Horizontal Showcase Carousel */}
                <div className="relative mt-2 flex min-h-0 flex-1 flex-col">
                  {outgoingProject?.project?.image ? (
                    <div
                      key={`out-proj-banner-${outgoingProject.project.id}-${outgoingProject.stamp}`}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden ${
                        outgoingProject.dir === 'next'
                          ? 'product-stage-leave-next'
                          : 'product-stage-leave-prev'
                      }`}
                    >
                      <div className="detail-carousel-item detail-carousel-frame overflow-hidden rounded-[1.5rem]">
                        <img
                          src={outgoingProject.project.image}
                          alt=""
                          width="1200"
                          height="675"
                          className="aspect-[16/9] h-auto w-full object-cover select-none"
                        />
                      </div>
                    </div>
                  ) : null}

                  <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                    <InfiniteShowcaseCarousel
                      slides={detailSlides}
                      itemId={selectedProject.id}
                      itemTitle={selectedProject.title}
                      switchDir={detailSwitchDir}
                      reducedMotion={reducedMotion}
                      testIdPrefix="project-detail-carousel"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

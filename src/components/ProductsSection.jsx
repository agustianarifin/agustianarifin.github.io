import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { PRODUCT_PARALLAX_PROPS } from '../data/exhibitsData';

// Curated 7 diverse packs for the default front horizontal showcase pinboard (4 upper + 3 brick-staggered lower)
const CURATED_WALL_IDS = [
  'prod-01', // 3D UI Icons
  'prod-06', // 4K Backgrounds (Holo)
  'prod-13', // 4K Mockup Stages (Chrome)
  'prod-09', // 4K Textures (Frosted Glass)
  'prod-22', // 3D Elements (Liquid Glass)
  'prod-23', // Seasonal Banners (Black Friday)
  'prod-04', // 4K Backgrounds (Corporate Blue)
];

// Harmonized Holo Glass Caustic card shell cycle (WCAG AAA ink contrast verified)
const WALL_PALETTES = ['pearl', 'aqua', 'periwinkle', 'lilac', 'mint'];

// Organic staggered offsets (px) mirroring Pillowfort /showcase airy constellation spacing (100% upright 0deg)
const UPPER_ROW_OFFSETS = [0, 56, 6, 52, 4, 48];
const LOWER_ROW_OFFSETS = [30, 0, 38, 6, 34, 0];
const UPPER_ROW_X_OFFSETS = [0, -8, 10, -6, 8, 0];
const LOWER_ROW_X_OFFSETS = [-6, 8, -8, 10, -6, 6];

const PARALLAX_RATIO = 0.58;

function getShortCardTitle(title = '') {
  const split = title.split(' - ');
  return split[0]?.trim() || title;
}

function BehanceGlyph() {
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

function DetailPlayGlyph() {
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

function PackStackGlyph() {
  return (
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
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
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

export function ProductDisplayFrame({
  product,
  compact = true,
  tight = false,
  minimal = false,
  roundedClass = 'rounded-2xl',
  className = '',
}) {
  const [c1, c2] = product.palette || ['#2563eb', '#7c3aed'];
  const aspectClass = minimal
    ? ''
    : tight
      ? 'aspect-[16/5.2]'
      : compact
        ? 'aspect-[16/10]'
        : 'aspect-[16/9]';

  return (
    <div
      className={`relative overflow-hidden border border-black/10 bg-[#0d1320] ${roundedClass} ${aspectClass} ${className}`}
    >
      {product.showcaseImage ? (
        <img
          src={product.showcaseImage}
          alt={product.title}
          width="640"
          height="400"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="h-full w-full object-cover select-none"
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-3.5 sm:p-4"
          style={{
            background: `radial-gradient(circle at 20% 22%, ${c1}a6 0%, transparent 58%), radial-gradient(circle at 84% 80%, ${c2}99 0%, transparent 56%), linear-gradient(145deg, #0d1524 0%, #152136 100%)`,
          }}
        />
      )}
    </div>
  );
}

/**
 * Infinite Horizontal Showcase Carousel for Product Detail (zero vertical scroll):
 * - Displays Showcase -> 50 Assets -> Detail Spread -> Categories seamlessly in an endless 2-way loop
 * - Supports mouse wheel (vertical or horizontal), trackpad, pointer drag, touch swipe, click-to-advance,
 *   peeking side-slide click, keyboard ArrowLeft/ArrowRight, and clean label selector pills below
 */
function DetailShowcaseCarousel({
  slides = [],
  productId = '',
  productTitle = '',
  switchDir = 'open',
  reducedMotion = false,
}) {
  const slideCount = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const prevProductIdRef = useRef(productId);

  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const rafRef = useRef(0);
  const snapTimerRef = useRef(0);
  const lastTimeRef = useRef(0);
  const activeIdxRef = useRef(0);
  const suppressClickUntilRef = useRef(0);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
  });

  const repeatedSlides = useMemo(() => {
    if (!slideCount) return [];
    const list = [];
    for (let cycle = 0; cycle < 3; cycle += 1) {
      slides.forEach((slide, idx) => {
        list.push({
          slide,
          slideIdx: idx,
          slotIdx: cycle * slideCount + idx,
          cycle,
        });
      });
    }
    return list;
  }, [slides, slideCount]);

  const measureStride = useCallback(() => {
    const first = itemRefs.current[0];
    const second = itemRefs.current[1];
    const viewport = viewportRef.current;
    if (!first || !viewport) return { slideW: 0, stride: 0, viewportW: 0 };
    const slideW = first.offsetWidth;
    const stride = second
      ? second.offsetLeft - first.offsetLeft
      : slideW + 32;
    return {
      slideW,
      stride: Math.max(1, stride),
      viewportW: viewport.clientWidth,
    };
  }, []);

  const applyFrame = useCallback(() => {
    const track = trackRef.current;
    if (!track || slideCount <= 0) return;
    const { slideW, stride, viewportW } = measureStride();
    if (slideW <= 0 || viewportW <= 0) return;

    const rawPos = currentPosRef.current;
    const wrapped = ((rawPos % slideCount) + slideCount) % slideCount;
    const centerSlot = slideCount + wrapped;
    const tx = viewportW / 2 - (centerSlot * stride + slideW / 2);
    track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

    const nearest = ((Math.round(rawPos) % slideCount) + slideCount) % slideCount;
    if (nearest !== activeIdxRef.current) {
      activeIdxRef.current = nearest;
      setActiveIndex(nearest);
    }

    // Subtle GPU depth focus on center vs peeking neighbors
    for (let i = 0; i < itemRefs.current.length; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const dist = Math.min(2, Math.abs(i - centerSlot));
      const scale = 1 - Math.min(1, dist) * 0.085;
      const opacity = 1 - Math.min(1, dist) * 0.44;
      el.style.transform = `scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
    }
  }, [measureStride, slideCount]);

  const startLoop = useCallback(() => {
    if (rafRef.current) return;
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const diff = targetPosRef.current - currentPosRef.current;
      if (reducedMotion || Math.abs(diff) < 0.0015) {
        currentPosRef.current = targetPosRef.current;
        applyFrame();
        rafRef.current = 0;
        return;
      }

      const factor = 1 - Math.exp(-10.5 * dt);
      currentPosRef.current += diff * factor;
      applyFrame();
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyFrame, reducedMotion]);

  const scheduleSnap = useCallback(
    (delayMs = 150) => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        snapTimerRef.current = 0;
        targetPosRef.current = Math.round(targetPosRef.current);
        startLoop();
      }, delayMs);
    },
    [startLoop]
  );

  const stepBy = useCallback(
    (deltaSlides) => {
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }
      targetPosRef.current = Math.round(targetPosRef.current) + deltaSlides;
      startLoop();
    },
    [startLoop]
  );

  const goToSlide = useCallback(
    (targetIdx) => {
      if (slideCount <= 0) return;
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }
      const base = Math.round(targetPosRef.current);
      const currentMod = ((base % slideCount) + slideCount) % slideCount;
      let delta = targetIdx - currentMod;
      if (delta > slideCount / 2) delta -= slideCount;
      if (delta < -slideCount / 2) delta += slideCount;
      targetPosRef.current = base + delta;
      startLoop();
    },
    [slideCount, startLoop]
  );

  // Reset to Showcase (index 0) SYNCHRONOUSLY before paint (zero 1-frame flash!) + smooth directional glide
  useLayoutEffect(() => {
    currentPosRef.current = 0;
    targetPosRef.current = 0;
    activeIdxRef.current = 0;
    setActiveIndex(0);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (snapTimerRef.current) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = 0;
    }
    applyFrame();

    const changedProduct =
      prevProductIdRef.current && prevProductIdRef.current !== productId;
    prevProductIdRef.current = productId;

    const vp = viewportRef.current;
    if (changedProduct && vp && !reducedMotion && (switchDir === 'next' || switchDir === 'prev')) {
      vp.getAnimations().forEach((anim) => anim.cancel());
      const startX = switchDir === 'next' ? 76 : -76;
      vp.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${startX}px, 0, 0) scale(0.985)`,
          },
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1)',
          },
        ],
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
        }
      );
    }
  }, [productId, switchDir, reducedMotion, applyFrame]);

  // Keep layout perfectly centered on resize
  useEffect(() => {
    applyFrame();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(applyFrame)
        : null;
    if (ro && viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', applyFrame, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', applyFrame);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, [applyFrame]);

  // Wheel (vertical or horizontal), Drag, Touch swipe & Keyboard ArrowLeft/ArrowRight
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || slideCount <= 0) return undefined;

    const handleWheel = (event) => {
      event.preventDefault();
      let dx = event.deltaX;
      let dy = event.deltaY;
      if (event.deltaMode === 1) {
        dx *= 32;
        dy *= 32;
      } else if (event.deltaMode === 2) {
        dx *= 360;
        dy *= 360;
      }
      const primary = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      const { stride } = measureStride();
      const stepDelta = primary / Math.max(260, stride * 0.72);
      targetPosRef.current += stepDelta;
      startLoop();
      scheduleSnap(160);
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        lastX: event.clientX,
      };
      setIsDragging(true);
    };

    const handlePointerMove = (event) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const dx = drag.lastX - event.clientX;
      drag.lastX = event.clientX;
      if (!drag.moved && Math.abs(event.clientX - drag.startX) > 6) {
        drag.moved = true;
      }
      if (drag.moved) {
        const { stride } = measureStride();
        targetPosRef.current += (dx / Math.max(240, stride)) * 1.15;
        startLoop();
      }
    };

    const handlePointerUp = () => {
      const drag = dragRef.current;
      if (!drag.active) return;
      if (drag.moved) {
        suppressClickUntilRef.current = performance.now() + 180;
        targetPosRef.current = Math.round(targetPosRef.current);
        startLoop();
      }
      drag.active = false;
      drag.moved = false;
      setIsDragging(false);
    };

    let touchStartX = 0;
    let touchLastX = 0;
    const handleTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchLastX = touchStartX;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length !== 1) return;
      const x = event.touches[0].clientX;
      const dx = touchLastX - x;
      touchLastX = x;
      if (Math.abs(x - touchStartX) > 5) {
        event.preventDefault();
      }
      const { stride } = measureStride();
      targetPosRef.current += (dx / Math.max(220, stride)) * 1.2;
      startLoop();
    };

    const handleTouchEnd = () => {
      targetPosRef.current = Math.round(targetPosRef.current);
      startLoop();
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
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepBy(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepBy(-1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    vp.addEventListener('pointerdown', handlePointerDown);
    vp.addEventListener('touchstart', handleTouchStart, { passive: true });
    vp.addEventListener('touchmove', handleTouchMove, { passive: false });
    vp.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      vp.removeEventListener('pointerdown', handlePointerDown);
      vp.removeEventListener('touchstart', handleTouchStart);
      vp.removeEventListener('touchmove', handleTouchMove);
      vp.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [slideCount, measureStride, startLoop, scheduleSnap, stepBy]);

  const handleSlideClick = (slotIdx) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    const rawPos = currentPosRef.current;
    const wrapped = ((rawPos % slideCount) + slideCount) % slideCount;
    const centerSlot = slideCount + wrapped;
    const delta = Math.round(slotIdx - centerSlot);
    if (delta === 0) {
      // Clicking the active center showcase advances cleanly to the next slide
      stepBy(1);
    } else {
      stepBy(delta > 0 ? 1 : -1);
    }
  };

  if (!slideCount) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
      {/* Infinite Horizontal Slide Filmstrip (full available height, zero bottom tab clutter) */}
      <div
        ref={viewportRef}
        data-testid="detail-carousel-viewport"
        className={`detail-carousel-viewport relative w-full overflow-hidden py-1.5 ${
          isDragging ? 'is-dragging' : ''
        }`}
      >
        <div
          ref={trackRef}
          data-testid="detail-carousel-track"
          className="detail-carousel-track flex w-max items-center"
        >
          {repeatedSlides.map(({ slide, slideIdx, slotIdx, cycle }) => {
            const isActiveCenter = cycle === 1 && slideIdx === activeIndex;
            return (
              <div
                key={`slot-${slotIdx}`}
                ref={(el) => {
                  itemRefs.current[slotIdx] = el;
                }}
                data-testid={
                  cycle === 1 ? `detail-carousel-slide-${slide.id}` : undefined
                }
                data-slide-id={slide.id}
                data-active={isActiveCenter ? 'true' : 'false'}
                className="detail-carousel-item shrink-0"
              >
                <button
                  type="button"
                  tabIndex={cycle === 1 ? 0 : -1}
                  aria-hidden={cycle !== 1}
                  data-no-bubble-morph="true"
                  onClick={() => handleSlideClick(slotIdx)}
                  aria-label={
                    isActiveCenter
                      ? `${slide.label} - klik untuk lanjut ke preview berikutnya`
                      : `Tampilkan preview ${slide.label}`
                  }
                  className="detail-carousel-frame block w-full overflow-hidden rounded-[1.5rem] p-0 text-left"
                >
                  <img
                    src={slide.src}
                    alt={`${productTitle} - ${slide.label}`}
                    width="1200"
                    height="675"
                    decoding="async"
                    draggable="false"
                    className="aspect-[16/9] h-auto w-full object-cover select-none"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * #product: Full-Screen Framed Blueprint Gallery featuring:
 * 1. Resting 7-card staggered horizontal pinboard backed by smooth parallax transparent 3D elements.
 * 2. "More" unlimited 24-card infinite horizontal loop with zero-jump entry & infinite parallax.
 * 3. Zero-vertical-scroll In-Place Product Detail Showcase right over the exact same grid:
 *    - Top bar: compact left Navbar pill, flanking Prev/Next product buttons around product name, right X button
 *    - Centered full description -> direct store links immediately below -> infinite horizontal showcase carousel
 */
export default function ProductsSection({
  products = [],
  storeLinks,
  theme = 'light',
  reducedMotion = false,
  isCatalogOpen = false,
  selectedProduct = null,
  onToggleCatalog,
  onSelectProduct,
  onCloseProduct,
}) {
  const [maxPanX, setMaxPanX] = useState(0);
  const [parallaxCycleWidth, setParallaxCycleWidth] = useState(6600);
  const [activeCardId, setActiveCardId] = useState(null);
  const [leavingCardId, setLeavingCardId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [detailSwitchDir, setDetailSwitchDir] = useState('open');
  const [outgoingProduct, setOutgoingProduct] = useState(null);
  const outgoingTimerRef = useRef(0);

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const bandRef = useRef(null);
  const canvasRef = useRef(null);
  const parallaxTrackRef = useRef(null);
  const cycleRef = useRef(null);
  const closeBtnRef = useRef(null);
  const moreBtnRef = useRef(null);

  const maxPanXRef = useRef(0);
  const lastRestingPanRef = useRef(0);
  const restingPadLeftRef = useRef(0);
  const cycleWidthRef = useRef(0);
  const parallaxCycleWRef = useRef(6600);
  const loopCurrentRef = useRef(0);
  const loopTargetRef = useRef(0);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
    pointerId: null,
  });
  const suppressClickUntilRef = useRef(0);
  const leaveTimerRef = useRef(0);
  const zReleaseTimerRef = useRef(0);

  const isDark = theme === 'dark';
  const isDetailOpen = Boolean(selectedProduct);
  const isStageExpanded = Boolean(isCatalogOpen || isDetailOpen);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
      if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
      if (outgoingTimerRef.current) window.clearTimeout(outgoingTimerRef.current);
    };
  }, []);

  const curatedProducts = useMemo(() => {
    const curated = CURATED_WALL_IDS.map((id) =>
      products.find((p) => p.id === id)
    ).filter(Boolean);
    return curated.length > 0 ? curated : products.slice(0, 7);
  }, [products]);

  // Keep the curated 7 packs first so expanding to all 24 packs has ZERO visual jump on screen
  const allLoopProducts = useMemo(() => {
    const curatedSet = new Set(curatedProducts.map((p) => p.id));
    const remaining = products.filter((p) => !curatedSet.has(p.id));
    return [...curatedProducts, ...remaining];
  }, [curatedProducts, products]);

  const activeList = isCatalogOpen ? allLoopProducts : curatedProducts;

  const { upperRow, lowerRow } = useMemo(() => {
    const upper = [];
    const lower = [];
    activeList.forEach((item, idx) => {
      if (idx % 2 === 0) {
        upper.push({ product: item, origIdx: idx });
      } else {
        lower.push({ product: item, origIdx: idx });
      }
    });
    return { upperRow: upper, lowerRow: lower };
  }, [activeList]);

  const selectedIndex = useMemo(() => {
    if (!selectedProduct) return -1;
    return allLoopProducts.findIndex((p) => p.id === selectedProduct.id);
  }, [allLoopProducts, selectedProduct]);

  const prevProduct =
    selectedIndex >= 0
      ? allLoopProducts[
          (selectedIndex - 1 + allLoopProducts.length) % allLoopProducts.length
        ]
      : null;
  const nextProduct =
    selectedIndex >= 0
      ? allLoopProducts[(selectedIndex + 1) % allLoopProducts.length]
      : null;

  const detailSlides = useMemo(() => {
    if (!selectedProduct) return [];
    if (selectedProduct.previewSlides?.length) {
      return selectedProduct.previewSlides;
    }
    return selectedProduct.bannerImage
      ? [
          {
            id: 'banner',
            label: 'Showcase',
            src: selectedProduct.bannerImage,
          },
        ]
      : [];
  }, [selectedProduct]);

  // Preload immediate Prev & Next product showcase slides so directional switching has zero blank frame
  useEffect(() => {
    if (!selectedProduct) {
      setOutgoingProduct(null);
      setDetailSwitchDir('open');
      return undefined;
    }
    const neighbors = [prevProduct, nextProduct].filter(Boolean);
    neighbors.forEach((pack) => {
      (pack.previewSlides || []).forEach((s) => {
        const img = new window.Image();
        img.decoding = 'async';
        img.src = s.src;
      });
    });
    return undefined;
  }, [selectedProduct?.id, prevProduct, nextProduct]);

  const navigateDetailProduct = useCallback(
    (targetProduct, dir) => {
      if (!targetProduct || targetProduct.id === selectedProduct?.id) return;
      if (outgoingTimerRef.current) {
        window.clearTimeout(outgoingTimerRef.current);
      }
      if (!reducedMotion && selectedProduct) {
        setOutgoingProduct({
          product: selectedProduct,
          dir,
          stamp: performance.now(),
        });
        outgoingTimerRef.current = window.setTimeout(() => {
          setOutgoingProduct(null);
          outgoingTimerRef.current = 0;
        }, 420);
      } else {
        setOutgoingProduct(null);
      }
      setDetailSwitchDir(dir);
      onSelectProduct?.(targetProduct);
    },
    [selectedProduct, reducedMotion, onSelectProduct]
  );

  // Focus management on expand/detail open
  useEffect(() => {
    if (isStageExpanded) {
      setActiveCardId(null);
      setLeavingCardId(null);
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus({ preventScroll: true });
      }, 260);
      return () => window.clearTimeout(focusTimer);
    }
    setIsDragging(false);
    return undefined;
  }, [isStageExpanded]);

  // Escape closes Detail -> Loop/Rest, or closes Loop -> Rest; ArrowUp/Down switches products inside Detail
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
          onCloseProduct?.();
        } else if (isCatalogOpen) {
          onToggleCatalog?.(false);
          window.setTimeout(() => {
            moreBtnRef.current?.focus({ preventScroll: true });
          }, 120);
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
        if (event.key === 'ArrowDown' && nextProduct) {
          event.preventDefault();
          navigateDetailProduct(nextProduct, 'next');
        } else if (event.key === 'ArrowUp' && prevProduct) {
          event.preventDefault();
          navigateDetailProduct(prevProduct, 'prev');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isStageExpanded,
    isDetailOpen,
    isCatalogOpen,
    prevProduct,
    nextProduct,
    onCloseProduct,
    onToggleCatalog,
    navigateDetailProduct,
  ]);

  const activateCard = useCallback((id) => {
    if (dragStateRef.current.active) return;
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = 0;
    }
    setActiveCardId((prev) => {
      if (prev && prev !== id) {
        setLeavingCardId(prev);
        if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
        zReleaseTimerRef.current = window.setTimeout(() => {
          setLeavingCardId(null);
        }, 380);
      }
      return id;
    });
  }, []);

  const scheduleDeactivateCard = useCallback((id) => {
    if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = 0;
      setActiveCardId((prev) => {
        if (prev !== id) return prev;
        setLeavingCardId(id);
        if (zReleaseTimerRef.current) window.clearTimeout(zReleaseTimerRef.current);
        zReleaseTimerRef.current = window.setTimeout(() => {
          setLeavingCardId((curr) => (curr === id ? null : curr));
        }, 380);
        return null;
      });
    }, 65);
  }, []);

  const applyParallaxTransform = useCallback((virtualPanPx) => {
    const track = parallaxTrackRef.current;
    const cycleW = parallaxCycleWRef.current;
    if (!track || cycleW <= 0) return;
    const raw = virtualPanPx * PARALLAX_RATIO;
    const wrapped = ((raw % cycleW) + cycleW) % cycleW;
    track.style.transform = `translate3d(${(-wrapped).toFixed(2)}px, 0, 0)`;
  }, []);

  // Measure resting horizontal pan distance, loop cycle width & matching parallax cycle width
  const measureGeometry = useCallback(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    if (cycleRef.current) {
      const upperCards = cycleRef.current.querySelectorAll(
        '.product-wall-row-upper .product-wall-card'
      );
      if (upperCards.length >= 2) {
        const stride = upperCards[1].offsetLeft - upperCards[0].offsetLeft;
        if (stride > 0) {
          const fullParallaxW = Math.round(stride * 12);
          parallaxCycleWRef.current = fullParallaxW;
          setParallaxCycleWidth((prev) =>
            Math.abs(prev - fullParallaxW) > 2 ? fullParallaxW : prev
          );
        }
      }
    }

    if (isCatalogOpen) {
      if (cycleRef.current) {
        const nextCycleW = cycleRef.current.getBoundingClientRect().width;
        if (nextCycleW > 0) {
          cycleWidthRef.current = nextCycleW;
        }
      }
      return;
    }

    const padLeft = parseFloat(window.getComputedStyle(canvas).paddingLeft) || 0;
    restingPadLeftRef.current = padLeft;

    const nextMax = Math.max(
      0,
      Math.round(canvas.scrollWidth - stage.clientWidth)
    );
    maxPanXRef.current = nextMax;
    setMaxPanX(nextMax);
  }, [isCatalogOpen]);

  useEffect(() => {
    measureGeometry();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(measureGeometry)
        : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    if (ro && cycleRef.current) ro.observe(cycleRef.current);
    window.addEventListener('resize', measureGeometry, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureGeometry);
    };
  }, [measureGeometry, activeList.length, isCatalogOpen]);

  // Resting mode: pure scroll-driven horizontal pan + smooth parallax synchronization
  useEffect(() => {
    if (isCatalogOpen || isDetailOpen) return undefined;

    const applyPan = (frac) => {
      const clamped = Math.max(0, Math.min(1, frac));
      const panX = clamped * maxPanXRef.current;
      lastRestingPanRef.current = panX;
      if (canvasRef.current) {
        canvasRef.current.style.transform = `translate3d(${(-panX).toFixed(2)}px, 0, 0)`;
      }
      applyParallaxTransform(panX);
    };

    if (reducedMotion) {
      applyPan(0);
      return undefined;
    }

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackRect = track.getBoundingClientRect();
      const stageH = stage.getBoundingClientRect().height;
      const scrollable = Math.max(0, trackRect.height - stageH);
      if (scrollable <= 1) {
        applyPan(0);
        return;
      }

      const rawFrac = -trackRect.top / scrollable;
      applyPan(rawFrac);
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
  }, [
    reducedMotion,
    maxPanX,
    isCatalogOpen,
    isDetailOpen,
    applyParallaxTransform,
  ]);

  // Expanded "More" mode: butter-smooth unlimited infinite horizontal loop + infinite parallax
  useEffect(() => {
    if (!isCatalogOpen) return undefined;

    const wrap = (val, mod) => {
      if (mod <= 0) return 0;
      return ((val % mod) + mod) % mod;
    };

    const initialOffset = lastRestingPanRef.current - restingPadLeftRef.current;
    loopCurrentRef.current = initialOffset;
    loopTargetRef.current = initialOffset;

    const measureCycle = () => {
      if (cycleRef.current) {
        const w = cycleRef.current.getBoundingClientRect().width;
        if (w > 0) cycleWidthRef.current = w;
      }
    };
    measureCycle();

    const applyLoopTransform = () => {
      const cycleW = cycleWidthRef.current;
      if (!canvasRef.current || cycleW <= 0) return;
      const renderPan = wrap(loopCurrentRef.current, cycleW);
      canvasRef.current.style.transform = `translate3d(${(-renderPan).toFixed(2)}px, 0, 0)`;
      applyParallaxTransform(loopCurrentRef.current + restingPadLeftRef.current);
    };

    applyLoopTransform();

    if (isDetailOpen) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (cycleWidthRef.current <= 0) {
        measureCycle();
      }

      const diff = loopTargetRef.current - loopCurrentRef.current;
      if (reducedMotion || Math.abs(diff) < 0.08) {
        loopCurrentRef.current = loopTargetRef.current;
        applyLoopTransform();
        rafId = 0;
        return;
      }

      const factor = 1 - Math.exp(-9.5 * dt);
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
      loopTargetRef.current += primaryDelta * 1.15;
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
      dragStateRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        lastX: event.clientX,
        pointerId: event.pointerId,
      };
      setIsDragging(true);
    };

    const handlePointerMove = (event) => {
      const drag = dragStateRef.current;
      if (!drag.active) return;
      const dx = drag.lastX - event.clientX;
      drag.lastX = event.clientX;
      if (!drag.moved && Math.abs(event.clientX - drag.startX) > 6) {
        drag.moved = true;
        setActiveCardId(null);
      }
      if (drag.moved) {
        loopTargetRef.current += dx * 1.35;
        ensureTicking();
      }
    };

    const endDrag = () => {
      const drag = dragStateRef.current;
      if (!drag.active) return;
      if (drag.moved) {
        suppressClickUntilRef.current = performance.now() + 180;
      }
      drag.active = false;
      drag.moved = false;
      drag.pointerId = null;
      setIsDragging(false);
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

    const bandEl = bandRef.current;
    bandEl?.addEventListener('wheel', handleWheel, { passive: false });
    bandEl?.addEventListener('pointerdown', handlePointerDown);
    bandEl?.addEventListener('touchstart', handleTouchStart, { passive: true });
    bandEl?.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      bandEl?.removeEventListener('wheel', handleWheel);
      bandEl?.removeEventListener('pointerdown', handlePointerDown);
      bandEl?.removeEventListener('touchstart', handleTouchStart);
      bandEl?.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    isCatalogOpen,
    isDetailOpen,
    reducedMotion,
    activeList.length,
    applyParallaxTransform,
  ]);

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

  const handleCloseAction = () => {
    if (isDetailOpen) {
      onCloseProduct?.();
      return;
    }
    onToggleCatalog?.(false);
    window.setTimeout(() => {
      moreBtnRef.current?.focus({ preventScroll: true });
    }, 180);
  };

  const handleCardSelect = (product, event) => {
    if (performance.now() < suppressClickUntilRef.current) {
      event?.preventDefault?.();
      return;
    }
    setOutgoingProduct(null);
    setDetailSwitchDir('open');
    snapStageFlushTop();
    onSelectProduct?.(product);
  };

  const renderShowcaseCard = (
    { product, origIdx },
    rowIdx,
    isLower,
    cycleIdx = 0
  ) => {
    const palette = WALL_PALETTES[origIdx % WALL_PALETTES.length];
    const yOffsets = isLower ? LOWER_ROW_OFFSETS : UPPER_ROW_OFFSETS;
    const xOffsets = isLower ? LOWER_ROW_X_OFFSETS : UPPER_ROW_X_OFFSETS;
    const yOffset = yOffsets[rowIdx % yOffsets.length];
    const xOffset = xOffsets[rowIdx % xOffsets.length];
    const shortTitle = getShortCardTitle(product.title);
    const isClone = cycleIdx > 0;
    const disableTab = isClone || isDetailOpen;
    const cardState =
      activeCardId === product.id
        ? 'active'
        : leavingCardId === product.id
          ? 'leaving'
          : 'idle';

    return (
      <article
        key={`${cycleIdx}-${product.id}`}
        data-testid={
          isClone
            ? `product-wall-clone-${product.id}`
            : `product-wall-card-${product.id}`
        }
        data-palette={palette}
        data-card-state={cardState}
        className="product-wall-card"
        style={{ '--wall-x': `${xOffset}px`, '--wall-y': `${yOffset}px` }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'touch' || isDetailOpen) return;
          activateCard(product.id);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'touch' || isDetailOpen) return;
          scheduleDeactivateCard(product.id);
        }}
        onFocus={() => {
          if (!isDetailOpen) activateCard(product.id);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            scheduleDeactivateCard(product.id);
          }
        }}
      >
        <div className="product-wall-shell">
          <div className="product-wall-surface">
            <button
              type="button"
              tabIndex={disableTab ? -1 : 0}
              data-no-bubble-morph="true"
              onClick={(e) => handleCardSelect(product, e)}
              aria-label={`Lihat detail produk ${product.title}`}
              className="product-wall-main-trigger"
            >
              <ProductDisplayFrame
                product={product}
                minimal
                roundedClass="rounded-[1.7rem]"
                className="product-wall-thumb"
              />

              <div className="product-wall-body">
                <div className="product-wall-title-row">
                  <h3 className="product-wall-title" title={product.title}>
                    {shortTitle}
                  </h3>
                  <span className="product-wall-hover-mark" aria-hidden="true">
                    <PackStackGlyph />
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div className="product-wall-tray">
            <div className="product-wall-actions-row">
              <a
                href={product.behanceUrl}
                target="_blank"
                rel="noreferrer noopener"
                tabIndex={disableTab ? -1 : 0}
                className="product-wall-chip-link"
              >
                <BehanceGlyph />
                <span>Behance</span>
              </a>

              <button
                type="button"
                tabIndex={disableTab ? -1 : 0}
                onClick={(e) => handleCardSelect(product, e)}
                className="product-wall-chip-cta"
              >
                <DetailPlayGlyph />
                <span>Detail</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  const renderCycleBlock = (cycleIdx) => (
    <div
      key={`cycle-${cycleIdx}`}
      ref={cycleIdx === 0 ? cycleRef : undefined}
      aria-hidden={cycleIdx > 0 ? true : undefined}
      data-testid={`product-wall-cycle-${cycleIdx}`}
      className="product-wall-cycle"
    >
      <div className="product-wall-row product-wall-row-upper">
        {upperRow.map((entry, idx) =>
          renderShowcaseCard(entry, idx, false, cycleIdx)
        )}
      </div>

      {lowerRow.length > 0 ? (
        <div className="product-wall-row product-wall-row-lower">
          {lowerRow.map((entry, idx) =>
            renderShowcaseCard(entry, idx, true, cycleIdx)
          )}
        </div>
      ) : null}
    </div>
  );

  const renderParallaxCycle = (cycleIdx) => (
    <div
      key={`px-cycle-${cycleIdx}`}
      data-testid={`product-parallax-cycle-${cycleIdx}`}
      className="product-parallax-cycle"
      style={{ width: `${parallaxCycleWidth}px` }}
    >
      {PRODUCT_PARALLAX_PROPS.map((prop) => (
        <img
          key={`${cycleIdx}-${prop.id}`}
          src={prop.src}
          alt=""
          aria-hidden="true"
          width="240"
          height="240"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="product-parallax-prop"
          style={{
            '--prop-left': `${prop.leftPct}%`,
            '--prop-top': `${prop.topPct}%`,
            '--prop-size': `${prop.size}px`,
            '--prop-rot': `${prop.rot}deg`,
          }}
        />
      ))}
    </div>
  );

  const extraScrollPx = reducedMotion ? 0 : Math.round(maxPanX * 0.72);
  const selectedShortTitle = selectedProduct
    ? getShortCardTitle(selectedProduct.title)
    : '';

  return (
    <section
      id="product"
      aria-labelledby="heading-produk"
      data-testid="product-showcase-section"
      data-catalog-open={isCatalogOpen ? 'true' : 'false'}
      data-detail-open={isDetailOpen ? 'true' : 'false'}
      className="product-showcase relative w-full"
    >
      <div
        ref={trackRef}
        data-testid="product-showcase-track"
        className="product-showcase-track"
        style={{
          height:
            reducedMotion || extraScrollPx <= 0
              ? 'auto'
              : `calc(var(--product-stage-h) + ${extraScrollPx}px)`,
        }}
      >
        <div
          ref={stageRef}
          data-testid="product-wall-stage"
          className={`product-showcase-stage ${isDark ? 'is-dark' : ''} ${
            isStageExpanded ? 'is-catalog-open' : ''
          }`}
          style={{
            position:
              reducedMotion || extraScrollPx <= 0 ? 'relative' : undefined,
            top: reducedMotion || extraScrollPx <= 0 ? 'auto' : undefined,
          }}
        >
          <div className="product-showcase-inner">
            <div
              ref={bandRef}
              data-testid="product-wall-band"
              className={`product-wall-window ${
                isStageExpanded ? 'is-catalog-open' : ''
              } ${isDragging ? 'is-dragging' : ''} ${
                isDetailOpen ? '!cursor-default' : ''
              }`}
            >
              {/* Static High-Contrast Architectural Grid (top softly fades & blurs when expanded or in detail) */}
              <div
                data-testid="product-wall-grid"
                className={`product-wall-grid ${
                  isStageExpanded ? 'is-catalog-open' : ''
                }`}
                aria-hidden="true"
              />

              {/* Soft Top Blur & Fade Veil behind the choreographed expanded top bar */}
              <div
                aria-hidden="true"
                data-testid="product-top-blur-veil"
                className={`product-catalog-top-veil pointer-events-none absolute inset-x-0 top-0 z-30 h-28 ${
                  isStageExpanded ? 'is-visible' : ''
                }`}
              />

              {/* Soft Left & Right Edge Feathers */}
              <div className="product-wall-fade-left" aria-hidden="true" />
              <div className="product-wall-fade-right" aria-hidden="true" />

              {/* Choreographed "DIGITAL PRODUCTS" Title (glides up in More mode; smoothly hands off to product title bar in Detail mode) */}
              <div
                data-testid="product-heading-morph"
                aria-hidden={isDetailOpen}
                className={`product-heading-morph pointer-events-none z-40 mx-auto flex w-full max-w-6xl justify-center px-6 text-center sm:px-10 ${
                  isStageExpanded ? 'is-docked-top' : ''
                } ${isDetailOpen ? 'is-swapped-out' : ''}`}
              >
                <h2
                  id="heading-produk"
                  className="font-hero m-0 whitespace-nowrap text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[0.94] font-bold tracking-[-0.025em] uppercase select-none"
                >
                  <span className="about-me-gradient">Digital Products</span>
                </h2>
              </div>

              {/* Detail Top-Center Product Name flanked directly by Prev (Left) & Next (Right) Product Buttons */}
              {selectedProduct ? (
                <div
                  data-testid="product-detail-title-dock"
                  className="product-detail-title-dock pointer-events-none absolute inset-x-0 top-3 z-40 flex h-11 items-center justify-center px-16 sm:top-3.5 sm:px-48"
                >
                  <div className="pointer-events-auto inline-flex max-w-full items-center gap-2 sm:gap-3.5">
                    <button
                      type="button"
                      data-testid="product-detail-prev"
                      onClick={() =>
                        prevProduct && navigateDetailProduct(prevProduct, 'prev')
                      }
                      aria-label={
                        prevProduct
                          ? `Produk sebelumnya: ${getShortCardTitle(prevProduct.title)}`
                          : 'Produk sebelumnya'
                      }
                      className="product-detail-nav-arrow product-detail-nav-prev btn-crystal-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                    >
                      <ChevronGlyph dir="left" />
                    </button>

                    <div
                      data-testid="product-detail-title-slot"
                      className="relative grid w-[156px] place-items-center overflow-hidden py-1 sm:w-[320px] md:w-[400px]"
                    >
                      {outgoingProduct ? (
                        <span
                          key={`out-title-${outgoingProduct.product.id}-${outgoingProduct.stamp}`}
                          aria-hidden="true"
                          className={`font-hero pointer-events-none col-start-1 row-start-1 m-0 max-w-full truncate text-[clamp(1.05rem,2vw,1.62rem)] leading-none font-bold tracking-[-0.02em] uppercase select-none ${
                            outgoingProduct.dir === 'next'
                              ? 'product-dir-leave-next'
                              : 'product-dir-leave-prev'
                          }`}
                        >
                          <span className="about-me-gradient">
                            {getShortCardTitle(outgoingProduct.product.title)}
                          </span>
                        </span>
                      ) : null}

                      <h2
                        key={selectedProduct.id}
                        data-testid="product-detail-active-title"
                        className={`font-hero col-start-1 row-start-1 m-0 max-w-full truncate text-[clamp(1.05rem,2vw,1.62rem)] leading-none font-bold tracking-[-0.02em] uppercase select-none ${
                          detailSwitchDir === 'next'
                            ? 'product-dir-enter-next'
                            : detailSwitchDir === 'prev'
                              ? 'product-dir-enter-prev'
                              : 'product-heading-swap'
                        }`}
                        title={selectedShortTitle}
                      >
                        <span className="about-me-gradient">
                          {selectedShortTitle}
                        </span>
                      </h2>
                    </div>

                    <button
                      type="button"
                      data-testid="product-detail-next"
                      onClick={() =>
                        nextProduct && navigateDetailProduct(nextProduct, 'next')
                      }
                      aria-label={
                        nextProduct
                          ? `Produk berikutnya: ${getShortCardTitle(nextProduct.title)}`
                          : 'Produk berikutnya'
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
                data-testid="product-catalog-close-btn"
                aria-label={
                  isDetailOpen
                    ? 'Tutup detail produk digital'
                    : 'Tutup mode jelajah penuh produk digital'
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

              {/* Main Pinboard Stage (3D Parallax Layer behind + Horizontal Staggered Cards in front) */}
              <div
                aria-hidden={isDetailOpen}
                className={`product-pinboard-wrap relative z-10 flex flex-1 flex-col ${
                  isDetailOpen ? 'is-detail-open' : ''
                }`}
              >
                {/* Random Transparent 3D Elements Parallax Layer Behind Every Card */}
                <div
                  aria-hidden="true"
                  data-testid="product-parallax-stage"
                  className={`product-parallax-stage ${
                    isDetailOpen ? 'is-dimmed' : ''
                  }`}
                >
                  <div
                    ref={parallaxTrackRef}
                    data-testid="product-parallax-track"
                    className="product-parallax-track"
                  >
                    {renderParallaxCycle(0)}
                    {renderParallaxCycle(1)}
                  </div>
                </div>

                {/* Foreground Staggered Cards (7 cards at rest -> 24-card seamless infinite loop when More is active) */}
                <div
                  ref={canvasRef}
                  data-testid="product-wall-canvas"
                  className={`product-wall-canvas relative z-10 my-auto ${
                    isCatalogOpen ? 'is-infinite-loop' : ''
                  } ${!isCatalogOpen && maxPanX <= 0 ? 'is-centered' : ''}`}
                >
                  {renderCycleBlock(0)}
                  {isCatalogOpen ? renderCycleBlock(1) : null}
                </div>

                {/* Bottom Action Slot: "More" button smoothly swaps to subtle loop affordance when expanded */}
                <div className="relative z-20 mt-4 flex min-h-[44px] items-center justify-center">
                  <button
                    ref={moreBtnRef}
                    type="button"
                    data-testid="more-produk-btn"
                    aria-hidden={isStageExpanded}
                    tabIndex={isStageExpanded ? -1 : 0}
                    onClick={handleOpenCatalog}
                    aria-expanded={isCatalogOpen}
                    aria-label="Buka jelajah tak terbatas semua produk digital"
                    className={`product-more-morph btn-crystal-glass inline-flex min-h-[44px] items-center justify-center rounded-full px-6 text-xs font-semibold tracking-wide ${
                      isStageExpanded ? 'is-hidden' : ''
                    }`}
                  >
                    More
                  </button>

                  <p
                    aria-hidden={!isCatalogOpen || isDetailOpen}
                    data-testid="product-loop-hint"
                    className={`product-loop-hint font-ui pointer-events-none absolute m-0 text-[11.5px] font-medium tracking-[0.02em] text-[var(--text-secondary)] select-none ${
                      isCatalogOpen && !isDetailOpen ? 'is-visible' : ''
                    }`}
                  >
                    Scroll atau geser bebas - 24 paket produk looping tanpa batas
                  </p>
                </div>
              </div>

              {/* Zero-Vertical-Scroll In-Place Product Detail Showcase (Description -> Links -> Infinite Horizontal Carousel) */}
              {selectedProduct ? (
                <div
                  data-testid="product-inline-detail"
                  role="region"
                  aria-label={`Detail produk ${selectedShortTitle}`}
                  className="product-detail-stage"
                >
                  <div className="product-detail-flow flex h-full w-full flex-col justify-between pt-20 pb-3 sm:pt-22 sm:pb-4">
                    {/* 1. Complete Description (steady min-height so Links & Showcase NEVER bounce vertically!) */}
                    <div className="mx-auto w-full max-w-3xl shrink-0 px-5 text-center sm:px-8">
                      <div className="relative grid min-h-[5.1rem] items-center overflow-hidden">
                        {outgoingProduct ? (
                          <p
                            key={`out-desc-${outgoingProduct.product.id}-${outgoingProduct.stamp}`}
                            aria-hidden="true"
                            className={`font-body pointer-events-none col-start-1 row-start-1 m-0 line-clamp-3 text-[13.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[14.5px] ${
                              outgoingProduct.dir === 'next'
                                ? 'product-copy-leave-next'
                                : 'product-copy-leave-prev'
                            }`}
                          >
                            {outgoingProduct.product.fullDescription ||
                              outgoingProduct.product.summary}
                          </p>
                        ) : null}

                        <p
                          key={`in-desc-${selectedProduct.id}`}
                          data-testid="product-detail-description"
                          className={`font-body col-start-1 row-start-1 m-0 line-clamp-3 text-[13.5px] leading-[1.68] text-[var(--text-secondary)] sm:text-[14.5px] ${
                            detailSwitchDir === 'next'
                              ? 'product-copy-enter-next'
                              : detailSwitchDir === 'prev'
                                ? 'product-copy-enter-prev'
                                : ''
                          }`}
                        >
                          {selectedProduct.fullDescription ||
                            selectedProduct.summary}
                        </p>
                      </div>

                      {/* 2. Rock-Steady Direct Links right beneath Description */}
                      <div
                        data-testid="product-detail-links-section"
                        className="mt-3 flex flex-wrap items-center justify-center gap-2"
                      >
                        <a
                          href={selectedProduct.behanceUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          data-testid="detail-link-behance"
                          className="btn-crystal-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
                        >
                          <span>Behance</span>
                          <span aria-hidden="true">↗</span>
                        </a>

                        {storeLinks?.gumroad ? (
                          <a
                            href={storeLinks.gumroad}
                            target="_blank"
                            rel="noreferrer noopener"
                            data-testid="detail-link-gumroad"
                            className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
                          >
                            <span>Gumroad</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}

                        {storeLinks?.lynk ? (
                          <a
                            href={storeLinks.lynk}
                            target="_blank"
                            rel="noreferrer noopener"
                            data-testid="detail-link-lynk"
                            className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
                          >
                            <span>Lynk.id</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* 3. Infinite Horizontal Showcase Carousel with simultaneous outgoing ghost cross-glide */}
                    <div className="relative mt-2 flex min-h-0 flex-1 flex-col">
                      {outgoingProduct?.product?.bannerImage ? (
                        <div
                          key={`out-banner-${outgoingProduct.product.id}-${outgoingProduct.stamp}`}
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden ${
                            outgoingProduct.dir === 'next'
                              ? 'product-stage-leave-next'
                              : 'product-stage-leave-prev'
                          }`}
                        >
                          <div className="detail-carousel-item detail-carousel-frame overflow-hidden rounded-[1.5rem]">
                            <img
                              src={outgoingProduct.product.bannerImage}
                              alt=""
                              width="1200"
                              height="675"
                              className="aspect-[16/9] h-auto w-full object-cover select-none"
                            />
                          </div>
                        </div>
                      ) : null}

                      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                        <DetailShowcaseCarousel
                          slides={detailSlides}
                          productId={selectedProduct.id}
                          productTitle={selectedShortTitle}
                          switchDir={detailSwitchDir}
                          reducedMotion={reducedMotion}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

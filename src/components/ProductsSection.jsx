import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// Curated 12 diverse packs for the default "Semua" showcase wall (2 representatives per category)
const CURATED_WALL_IDS = [
  'prod-01', // 3D UI Icons (Vol. 14)
  'prod-06', // 4K Backgrounds (Holo)
  'prod-13', // 4K Mockup Stages (Chrome)
  'prod-09', // 4K Textures (Frosted Glass)
  'prod-22', // 3D Elements (Liquid Glass)
  'prod-23', // Seasonal Banners (Black Friday)
  'prod-04', // 4K Backgrounds (Corporate Blue)
  'prod-16', // 4K Mockup Stages (Pastel Arches)
  'prod-02', // 3D UI Icons (Green Energy)
  'prod-10', // 4K Textures (Silk & Velvet)
  'prod-19', // 3D Elements (Glossy Numbers)
  'prod-24', // Seasonal Banners (Christmas)
];

// Harmonized Holo Glass Caustic card shell cycle (WCAG AAA ink contrast verified)
const WALL_PALETTES = ['pearl', 'aqua', 'periwinkle', 'lilac', 'mint'];

// Organic staggered vertical offsets (px) — 100% upright (0deg) like Pillowfort /showcase
const UPPER_ROW_OFFSETS = [4, 48, 0, 56, 18, 42];
const LOWER_ROW_OFFSETS = [28, 0, 44, 10, 36, 4];

export function ProductDisplayFrame({
  product,
  compact = true,
  tight = false,
  roundedClass = 'rounded-2xl',
}) {
  const [c1, c2] = product.palette || ['#2563eb', '#7c3aed'];
  const aspectClass = tight
    ? 'aspect-[16/5.2]'
    : compact
      ? 'aspect-[16/10]'
      : 'aspect-[16/9]';

  return (
    <div
      className={`relative overflow-hidden border border-black/10 bg-[#0d1320] ${roundedClass} ${aspectClass}`}
    >
      {product.showcaseImage ? (
        <img
          src={product.showcaseImage}
          alt={product.title}
          width="800"
          height="500"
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
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 320 200"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient
                id={`grad-${product.id}-${tight ? 't' : 'f'}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={c1} stopOpacity="0.65" />
                <stop offset="100%" stopColor={c2} stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <circle
              cx="244"
              cy="64"
              r="76"
              fill={`url(#grad-${product.id}-${tight ? 't' : 'f'})`}
            />
            <circle
              cx="84"
              cy="152"
              r="58"
              fill="none"
              stroke={c1}
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <path
              d="M 22 174 Q 156 104 298 30"
              fill="none"
              stroke={c2}
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono-code rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/95 uppercase backdrop-blur-sm">
              {product.volume}
            </span>
            <span className="font-mono-code rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur-sm">
              {product.assetCount}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <p className="font-ui text-[11px] font-semibold text-white/95 drop-shadow-sm">
              {product.category}
            </p>
            <span className="font-mono-code rounded-full border border-white/15 bg-black/45 px-2 py-0.5 text-[9.5px] font-medium text-white/85">
              {product.resolution}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * #product: Pillowfort /showcase-accurate Sticky Vertical-to-Horizontal Scroll Showcase:
 * - Identical sticky scroll-track architecture as #project: vertical scroll glides the entire
 *   staggered 2-tier pinboard smoothly across the viewport (zero idle animation, zero marquee)
 * - Every card sits 100% upright (0deg) and still at rest; hovering smoothly scales the card up
 *   and reveals its Behance + Detail action row without shifting any neighboring card
 */
export default function ProductsSection({
  products = [],
  categories = [],
  storeLinks,
  theme = 'light',
  reducedMotion = false,
  onScrollToY,
  onSelectProduct,
  onOpenDetail,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [maxPanX, setMaxPanX] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const gridRef = useRef(null);
  const maxPanXRef = useRef(0);
  const progressRef = useRef(0);

  const isDark = theme === 'dark';

  const displayedProducts = useMemo(() => {
    if (activeCategory === 'all') {
      const curated = CURATED_WALL_IDS.map((id) =>
        products.find((p) => p.id === id)
      ).filter(Boolean);
      return curated.length > 0 ? curated : products.slice(0, 12);
    }
    return products.filter((p) => p.categoryId === activeCategory);
  }, [products, activeCategory]);

  const { upperRow, lowerRow } = useMemo(() => {
    const upper = [];
    const lower = [];
    displayedProducts.forEach((item, idx) => {
      if (idx % 2 === 0) {
        upper.push({ product: item, origIdx: idx });
      } else {
        lower.push({ product: item, origIdx: idx });
      }
    });
    return { upperRow: upper, lowerRow: lower };
  }, [displayedProducts]);

  // Measure horizontal pan distance dynamically (automatically collapses track when small filter fits viewport)
  const measurePan = useCallback(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const nextMax = Math.max(
      0,
      Math.round(canvas.scrollWidth - stage.clientWidth)
    );
    maxPanXRef.current = nextMax;
    setMaxPanX(nextMax);
  }, []);

  useEffect(() => {
    measurePan();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(measurePan)
        : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    window.addEventListener('resize', measurePan, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measurePan);
    };
  }, [measurePan, displayedProducts.length, activeCategory]);

  // Pure scroll-driven horizontal pan synchronization (exact same sticky pattern as #project)
  useEffect(() => {
    const applyPan = (frac) => {
      const clamped = Math.max(0, Math.min(1, frac));
      const panX = clamped * maxPanXRef.current;
      if (canvasRef.current) {
        canvasRef.current.style.transform = `translate3d(${(-panX).toFixed(2)}px, 0, 0)`;
      }
      if (gridRef.current) {
        gridRef.current.style.backgroundPosition = `${((-panX * 0.45) % 64).toFixed(2)}px 0px`;
      }
      if (Math.abs(clamped - progressRef.current) > 0.015) {
        progressRef.current = clamped;
        setScrollProgress(clamped);
      }
    };

    if (reducedMotion) {
      applyPan(progressRef.current);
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
  }, [reducedMotion, maxPanX, activeCategory]);

  // Step Prev / Next smoothly along the sticky vertical scroll track (identical to #project)
  const handleStepPan = useCallback(
    (direction) => {
      const nextFrac = Math.max(
        0,
        Math.min(1, progressRef.current + direction * 0.34)
      );

      if (reducedMotion || maxPanXRef.current <= 0) {
        progressRef.current = nextFrac;
        setScrollProgress(nextFrac);
        const panX = nextFrac * maxPanXRef.current;
        if (canvasRef.current) {
          canvasRef.current.style.transform = `translate3d(${(-panX).toFixed(2)}px, 0, 0)`;
        }
        return;
      }

      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(
        0,
        track.getBoundingClientRect().height - stage.getBoundingClientRect().height
      );
      if (scrollable <= 1) return;

      const targetY = trackTop + nextFrac * scrollable;
      if (onScrollToY) {
        onScrollToY(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [reducedMotion, onScrollToY]
  );

  // When switching category filter while scrolled midway inside #product, return cleanly to track start
  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    progressRef.current = 0;
    setScrollProgress(0);
    if (canvasRef.current) {
      canvasRef.current.style.transform = 'translate3d(0px, 0, 0)';
    }
    const track = trackRef.current;
    if (track && !reducedMotion) {
      const trackRect = track.getBoundingClientRect();
      if (trackRect.top < -24) {
        const trackTop = trackRect.top + window.scrollY;
        if (onScrollToY) {
          onScrollToY(trackTop);
        } else {
          window.scrollTo({ top: trackTop, behavior: 'smooth' });
        }
      }
    }
  };

  const renderShowcaseCard = ({ product, origIdx }, rowIdx, isLower) => {
    const palette = WALL_PALETTES[origIdx % WALL_PALETTES.length];
    const offsets = isLower ? LOWER_ROW_OFFSETS : UPPER_ROW_OFFSETS;
    const yOffset = offsets[rowIdx % offsets.length];

    return (
      <article
        key={product.id}
        data-testid={`product-wall-card-${product.id}`}
        data-palette={palette}
        className="product-wall-card"
        style={{ '--wall-y': `${yOffset}px` }}
      >
        <div className="product-wall-surface">
          <button
            type="button"
            data-no-bubble-morph="true"
            onClick={(e) => onSelectProduct(product, e)}
            aria-label={`Lihat detail produk ${product.title}`}
            className="product-wall-main-trigger"
          >
            <ProductDisplayFrame
              product={product}
              compact
              roundedClass="rounded-[1.5rem]"
            />

            <div className="product-wall-body">
              <h3
                className="product-wall-title font-display"
                title={product.title}
              >
                {product.title}
              </h3>
              <p className="product-wall-meta font-mono-code">
                {product.category} · {product.assetCount}
              </p>
            </div>
          </button>

          {/* Smooth hover/focus reveal matching Pillowfort /showcase (expands neatly without shifting neighbors) */}
          <div className="product-wall-actions">
            <div className="product-wall-actions-clip">
              <div className="product-wall-actions-row">
                <a
                  href={product.behanceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="product-wall-chip-link"
                >
                  <span>Behance</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={(e) => onSelectProduct(product, e)}
                  className="product-wall-chip-cta"
                >
                  <span>Detail</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  const extraScrollPx = reducedMotion ? 0 : Math.round(maxPanX * 0.95);

  return (
    <section
      id="product"
      aria-labelledby="heading-produk"
      data-testid="product-showcase-section"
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
          className={`product-showcase-stage ${isDark ? 'is-dark' : ''}`}
          style={{
            position: reducedMotion || extraScrollPx <= 0 ? 'relative' : undefined,
            top: reducedMotion || extraScrollPx <= 0 ? 'auto' : undefined,
          }}
        >
          {/* Subtle Architectural Reference Grid Panning in Sync with Vertical Scroll */}
          <div ref={gridRef} className="product-wall-grid" aria-hidden="true" />

          {/* Soft Left & Right Edge Feathers */}
          <div className="product-wall-fade-left" aria-hidden="true" />
          <div className="product-wall-fade-right" aria-hidden="true" />

          <div className="product-showcase-inner">
            {/* Compact Centered Header + Single Category Filter Bar */}
            <div className="mx-auto w-full max-w-6xl px-6 text-center sm:px-10">
              <h2
                id="heading-produk"
                className="font-hero m-0 text-[clamp(2.6rem,6.8vw,5.4rem)] leading-[0.94] font-bold tracking-[-0.025em] uppercase select-none"
              >
                <span className="about-me-gradient">Digital Products</span>
              </h2>

              {categories.length > 0 ? (
                <div
                  role="group"
                  aria-label="Filter kategori dinding produk"
                  className="mt-4 flex flex-wrap items-center justify-center gap-1.5"
                >
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleCategoryChange(cat.id)}
                        className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-semibold transition-colors duration-200 ${
                          isActive ? 'btn-crystal-primary' : 'btn-crystal-glass'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Upright Staggered 2-Tier Canvas (zero idle animation; pure vertical-scroll horizontal glide) */}
            <div className="product-wall-window">
              <div
                ref={canvasRef}
                data-testid="product-wall-canvas"
                className={`product-wall-canvas ${
                  maxPanX <= 0 ? 'is-centered' : ''
                }`}
              >
                <div className="product-wall-row product-wall-row-upper">
                  {upperRow.map((entry, idx) =>
                    renderShowcaseCard(entry, idx, false)
                  )}
                </div>

                {lowerRow.length > 0 ? (
                  <div className="product-wall-row product-wall-row-lower">
                    {lowerRow.map((entry, idx) =>
                      renderShowcaseCard(entry, idx, true)
                    )}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Clean Bottom Studio Dock (Catalog + Store Channels + Prev/Next Scroll Step) */}
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 sm:px-10">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="more-produk-btn"
                  onClick={onOpenDetail}
                  className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
                >
                  <span>Semua Katalog ({products.length})</span>
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href={storeLinks.behance}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold"
                >
                  Behance
                </a>
                <a
                  href={storeLinks.gumroad}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold"
                >
                  Gumroad
                </a>
                <a
                  href={storeLinks.lynk}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold"
                >
                  Lynk.id
                </a>
              </div>

              {maxPanX > 0 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="product-wall-prev"
                    onClick={() => handleStepPan(-1)}
                    disabled={scrollProgress <= 0.01}
                    aria-label="Geser showcase produk ke kiri"
                    className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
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
                    aria-hidden="true"
                    className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[var(--border-glass-strong)] sm:block"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-150 ease-out"
                      style={{
                        width: `${Math.max(16, Math.round(scrollProgress * 100))}%`,
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    data-testid="product-wall-next"
                    onClick={() => handleStepPan(1)}
                    disabled={scrollProgress >= 0.99}
                    aria-label="Geser showcase produk ke kanan"
                    className="btn-crystal-glass inline-flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-40"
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
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

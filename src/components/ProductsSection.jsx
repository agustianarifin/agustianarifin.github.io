import React from 'react';

// Show 6 diverse showcase representatives across all Behance categories (2x3 balanced grid)
const FEATURED_PRODUCT_IDS = [
  'prod-01', // 3D UI Icons
  'prod-06', // 4K Backgrounds (Holo)
  'prod-09', // 4K Textures (Frosted Glass)
  'prod-13', // 4K Mockup Stages
  'prod-22', // 3D Elements (Liquid Glass)
  'prod-23', // Seasonal Banners
];

export function ProductDisplayFrame({
  product,
  compact = true,
  tight = false,
}) {
  const [c1, c2] = product.palette || ['#2563eb', '#7c3aed'];
  const aspectClass = tight
    ? 'aspect-[16/5.2]'
    : compact
      ? 'aspect-[16/10]'
      : 'aspect-[16/9]';

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[var(--bg-stage)] ${aspectClass}`}
    >
      {product.showcaseImage ? (
        <img
          src={product.showcaseImage}
          alt={product.title}
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-2.5 sm:p-3"
          style={{
            background: `radial-gradient(circle at 18% 20%, ${c1}33 0%, transparent 58%), radial-gradient(circle at 86% 82%, ${c2}33 0%, transparent 56%)`,
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 320 200"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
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
                <stop offset="0%" stopColor={c1} stopOpacity="0.45" />
                <stop offset="100%" stopColor={c2} stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle
              cx="248"
              cy="62"
              r="74"
              fill={`url(#grad-${product.id}-${tight ? 't' : 'f'})`}
            />
            <circle
              cx="88"
              cy="154"
              r="58"
              fill="none"
              stroke={c1}
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
            <path
              d="M 24 176 Q 156 108 296 32"
              fill="none"
              stroke={c2}
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono-code rounded-md border border-[var(--border-glass-strong)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[var(--text-primary)] uppercase">
              {product.volume}
            </span>
            <span className="font-mono-code rounded-md border border-[var(--border-glass)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
              {product.assetCount}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <p className="text-[11px] font-semibold text-[var(--text-primary)]">
              {product.category}
            </p>
            <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
              Display Kustom
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsSection({
  products,
  storeLinks,
  onSelectProduct,
  onOpenDetail,
}) {
  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter(Boolean);

  return (
    <section
      id="produk"
      aria-labelledby="heading-produk"
      className="flex scroll-mt-20 flex-col justify-between gap-5 py-10 lg:min-h-dvh lg:scroll-mt-0 lg:py-16"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="heading-produk"
              className="text-xs font-bold tracking-widest text-[var(--text-primary)] uppercase"
            >
              Produk
            </h2>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              {storeLinks.studioName} · 6 perwakilan kategori dari {products.length} paket Behance
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href={storeLinks.behance}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-xs font-semibold"
            >
              <span>Behance</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={storeLinks.gumroad}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-xs font-semibold"
            >
              <span>Gumroad</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={storeLinks.lynk}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-xs font-semibold"
            >
              <span>Lynk.id</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Balanced 2x3 Product Grid aligned top-to-bottom with sidebar */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              data-testid={`product-card-${product.id}`}
              className="crystal-card group flex flex-col justify-between rounded-2xl p-2.5 transition duration-200"
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => onSelectProduct(product, e)}
                  aria-label={`Lihat detail produk ${product.title}`}
                  className="block w-full text-left"
                >
                  <ProductDisplayFrame product={product} tight />
                </button>

                <h3 className="mt-2 line-clamp-1 text-[13px] font-bold text-[var(--text-primary)]">
                  <button
                    type="button"
                    onClick={(e) => onSelectProduct(product, e)}
                    className="text-left transition-colors hover:text-[var(--accent-prod)]"
                  >
                    {product.title}
                  </button>
                </h3>
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border-glass)] pt-1.5">
                <a
                  href={product.behanceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-[var(--accent-prod)] transition hover:bg-[var(--bg-surface)]"
                >
                  <span>Behance</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={(e) => onSelectProduct(product, e)}
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-xs font-semibold"
                >
                  <span>Detail</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Selengkapnya Trigger aligned with Left Sidebar bottom row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          Buka katalog penuh {products.length} produk lintas 6 kategori (display kustom)
        </span>
        <button
          type="button"
          data-testid="more-produk-btn"
          onClick={onOpenDetail}
          className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
        >
          <span>Selengkapnya ({products.length} Produk)</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

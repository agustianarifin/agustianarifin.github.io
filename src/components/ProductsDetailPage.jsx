import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ProductDisplayFrame } from './ProductsSection';

/**
 * Full-page dedicated Digital Products Storefront Catalog (Violet Prism background, 3-column grid).
 */
export default function ProductsDetailPage({
  products,
  categories,
  storeLinks,
  theme = 'light',
  isSuspended = false,
  onClose,
  onSelectProduct,
  onNavigateSection,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const backBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (isSuspended) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isSuspended]);

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    categories.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = products.filter((p) => p.categoryId === cat.id).length;
      }
    });
    return counts;
  }, [products, categories]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.categoryId === activeCategory);
  }, [products, activeCategory]);

  const isDark = theme === 'dark';
  const pageBackground = isDark
    ? 'radial-gradient(circle at 82% 14%, rgba(168, 85, 247, 0.22) 0%, transparent 45%), radial-gradient(circle at 14% 86%, rgba(56, 189, 248, 0.14) 0%, transparent 44%), #0e081b'
    : 'radial-gradient(circle at 82% 14%, rgba(124, 58, 237, 0.12) 0%, transparent 46%), radial-gradient(circle at 14% 86%, rgba(6, 182, 212, 0.10) 0%, transparent 44%), #f4effe';

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-testid="section-detail-produk"
      role="dialog"
      aria-modal="true"
      aria-labelledby="products-all-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ background: pageBackground }}
    >
      {/* Sticky Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{
          backgroundColor: isDark
            ? 'rgba(14, 8, 27, 0.88)'
            : 'rgba(244, 239, 254, 0.88)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <button
            ref={backBtnRef}
            type="button"
            onClick={onClose}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Portofolio</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="font-mono-code hidden text-xs font-semibold text-[var(--text-muted)] sm:inline">
              03 · Katalog Produk ({products.length} Paket Behance)
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman katalog produk"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: 3-Column Digital Asset Storefront */}
      <article className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-[var(--border-glass)] pb-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--accent-prod)] uppercase">
                {storeLinks.studioName} · Katalog Lengkap
              </span>
              <h1
                id="products-all-title"
                className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
              >
                Semua Produk Digital ({products.length} Paket)
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Koleksi paket 4K Backgrounds, 4K Mockups, 4K Textures, 3D UI Icons, 3D Elements, dan Seasonal Banners yang terpublikasi di Behance. Slot display kustom disiapkan terpisah dari thumbnail Behance.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={storeLinks.behance}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
              >
                <span>Behance</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={storeLinks.gumroad}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
              >
                <span>Gumroad</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={storeLinks.lynk}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
              >
                <span>Lynk.id</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter kategori katalog produk"
            className="mt-6 flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold ${
                    isSelected
                      ? 'btn-crystal-primary'
                      : 'btn-crystal-glass'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono-code text-[11px] ${
                      isSelected ? 'opacity-80' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              data-testid={`catalog-product-${product.id}`}
              className="crystal-card group flex flex-col justify-between rounded-2xl p-4 transition duration-200"
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => onSelectProduct(product, e)}
                  aria-label={`Lihat detail produk ${product.title}`}
                  className="block w-full text-left"
                >
                  <ProductDisplayFrame product={product} compact />
                </button>

                <h2 className="mt-3.5 text-sm font-bold leading-snug text-[var(--text-primary)]">
                  <button
                    type="button"
                    onClick={(e) => onSelectProduct(product, e)}
                    className="text-left transition-colors hover:text-[var(--accent-prod)]"
                  >
                    {product.title}
                  </button>
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {product.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-glass)] pt-3">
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
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold"
                >
                  <span>Detail</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-7">
          <button
            type="button"
            onClick={onClose}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Ringkasan</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span>Lanjut ke Kontak</span>
            <span aria-hidden="true">→</span>
          </button>
        </footer>
      </article>
    </div>
  );
}

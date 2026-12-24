import React, { useEffect, useRef } from 'react';

/**
 * Full-screen dedicated Product Detail Page view (Light + Dark crystal glass aware).
 */
export default function ProductDrawer({
  item,
  theme = 'light',
  storeLinks,
  onClose,
  onNavigateProduct,
  allProducts = [],
}) {
  const backBtnRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [item?.id]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const isDark = theme === 'dark';
  const pageBg = isDark ? '#0c0a18' : '#f7f5ff';
  const topBarBg = isDark
    ? 'rgba(12, 10, 24, 0.90)'
    : 'rgba(247, 245, 255, 0.90)';

  const currentIndex = allProducts.findIndex((p) => p.id === item.id);
  const prevProduct = currentIndex > 0 ? allProducts[currentIndex - 1] : null;
  const nextProduct =
    currentIndex < allProducts.length - 1
      ? allProducts[currentIndex + 1]
      : null;

  const [c1, c2] = item.palette || ['#7c3aed', '#06b6d4'];

  return (
    <div
      ref={scrollContainerRef}
      data-lenis-prevent
      data-testid="product-full-page"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-page-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ backgroundColor: pageBg }}
    >
      {/* Sticky Full-Page Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{ backgroundColor: topBarBg }}
      >
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5 sm:px-8">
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
              Produk · {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(allProducts.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman detail produk"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Full-Page Product Showcase */}
      <article
        key={item.id}
        className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14"
      >
        <header className="border-b border-[var(--border-glass)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              {item.category} · {item.volume}
            </span>
            <span className="crystal-card rounded-full px-3 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
              {item.assetCount} · {item.format}
            </span>
          </div>

          <h1
            id="product-page-title"
            className="mt-3 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            {item.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {item.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={item.behanceUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
            >
              <span>Lihat di Behance</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={storeLinks.gumroad}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
            >
              <span>Katalog Gumroad</span>
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={storeLinks.lynk}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-crystal-glass inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold"
            >
              <span>Katalog Lynk.id</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        {/* Custom Display Stage Placeholder (ready for future custom showcase images) */}
        <div
          className="crystal-card relative mt-8 overflow-hidden rounded-2xl p-6 sm:p-10"
          style={{
            background: `radial-gradient(circle at 18% 20%, ${c1}2b 0%, transparent 56%), radial-gradient(circle at 84% 78%, ${c2}2b 0%, transparent 56%)`,
          }}
        >
          {item.showcaseImage ? (
            <img
              src={item.showcaseImage}
              alt={item.title}
              className="h-auto w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center text-center sm:min-h-[280px]">
              <span className="font-mono-code rounded-full border border-[var(--border-glass-strong)] bg-[var(--bg-card)] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--accent-prod)] uppercase">
                Slot Display Kustom · {item.volume}
              </span>
              <p className="mt-4 max-w-md text-base font-bold text-[var(--text-primary)] sm:text-lg">
                Visual showcase khusus portofolio disiapkan terpisah dari thumbnail Behance
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                Saat gambar display baru sudah siap, cukup isi properti showcaseImage pada data produk ini untuk langsung tampil penuh di kartu dan halaman detail.
              </p>
            </div>
          )}
        </div>

        {/* Specifications & Commercial License */}
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="crystal-card rounded-2xl p-5">
            <h2 className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Jumlah Aset
            </h2>
            <p className="mt-2 text-lg font-bold text-[var(--text-primary)]">
              {item.assetCount}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Siap pakai dalam satu paket terkurasi
            </p>
          </div>

          <div className="crystal-card rounded-2xl p-5">
            <h2 className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Format &amp; Resolusi
            </h2>
            <p className="mt-2 text-lg font-bold text-[var(--text-primary)]">
              {item.format}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {item.resolution}
            </p>
          </div>

          <div className="crystal-card rounded-2xl p-5">
            <h2 className="font-mono-code text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Studio &amp; Lisensi
            </h2>
            <p className="mt-2 text-lg font-bold text-[var(--text-primary)]">
              {storeLinks.studioName}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Komersial penuh untuk proyek pribadi &amp; klien
            </p>
          </div>
        </div>

        <div className="crystal-card mt-5 rounded-2xl p-5">
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {storeLinks.licenseNote}
          </p>
        </div>

        {/* Bottom Prev / Next Navigation */}
        <nav
          aria-label="Navigasi antar produk"
          className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-8"
        >
          <button
            type="button"
            disabled={!prevProduct}
            onClick={() => prevProduct && onNavigateProduct(prevProduct)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span aria-hidden="true">‹</span>
            <span className="max-w-[200px] truncate">
              {prevProduct ? prevProduct.title : 'Produk Sebelumnya'}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextProduct}
            onClick={() => nextProduct && onNavigateProduct(nextProduct)}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold disabled:opacity-35"
          >
            <span className="max-w-[200px] truncate">
              {nextProduct ? nextProduct.title : 'Produk Berikutnya'}
            </span>
            <span aria-hidden="true">›</span>
          </button>
        </nav>
      </article>
    </div>
  );
}

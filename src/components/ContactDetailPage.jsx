import React, { useEffect, useRef, useState } from 'react';
import SocialIcon from './SocialIcon';

const COLLABORATION_SCOPES = [
  {
    title: 'Sistem Informasi & e-Government GIS',
    desc: 'Pengembangan platform lintas instansi dengan peta interaktif Leaflet, otorisasi RBAC ketat, dan generator dokumen PDF/QR.',
  },
  {
    title: 'Platform LMS, CBT & Payment Gateway',
    desc: 'Arsitektur modular Laravel + React/TypeScript, mesin ujian berbatas waktu, integrasi pembayaran Duitku/BIFAST, serta notifikasi WhatsApp.',
  },
  {
    title: 'Optimasi Backend & RESTful API',
    desc: 'Audit kueri Eloquent & indeks database MySQL/PostgreSQL, WebSockets Reverb, hingga pengujian otomatis Pest PHP.',
  },
  {
    title: 'Paket Aset Visual & Desain Digital',
    desc: 'Katalog Nifirart Design Studio berisi 4K Backgrounds, 4K Mockups, Textures, dan 3D Icons berlisensi komersial penuh.',
  },
];

/**
 * Full-page dedicated Collaboration, Channels & Technical Info view (Emerald Botanical Glass theme).
 */
export default function ContactDetailPage({
  profile,
  storeLinks,
  theme = 'light',
  onClose,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const backBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    backBtnRef.current?.focus({ preventScroll: true });
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const isDark = theme === 'dark';
  const pageBackground = isDark
    ? 'radial-gradient(circle at 16% 18%, rgba(16, 185, 129, 0.18) 0%, transparent 44%), radial-gradient(circle at 86% 82%, rgba(6, 182, 212, 0.14) 0%, transparent 45%), #061310'
    : 'radial-gradient(circle at 16% 18%, rgba(4, 120, 87, 0.11) 0%, transparent 46%), radial-gradient(circle at 86% 82%, rgba(14, 165, 233, 0.09) 0%, transparent 45%), #eefaf5';

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      data-testid="section-detail-kontak"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-detail-title"
      className="fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain text-[var(--text-primary)]"
      style={{ background: pageBackground }}
    >
      {/* Sticky Top Bar */}
      <div
        className="sticky top-0 z-20 border-b border-[var(--border-glass)] backdrop-blur-md"
        style={{
          backgroundColor: isDark
            ? 'rgba(6, 19, 16, 0.88)'
            : 'rgba(238, 250, 245, 0.88)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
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
              05 · Info Kolaborasi &amp; Kanal Resmi
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup halaman info kolaborasi"
              className="btn-crystal-glass inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-sm font-medium"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: 2-Column Collaboration Hub */}
      <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-[var(--border-glass)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--status-active-bg)',
                color: 'var(--status-active-text)',
                borderColor: 'var(--status-active-border)',
              }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--status-active-dot)' }}
              />
              Terbuka untuk Diskusi &amp; Kolaborasi
            </span>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {profile.location} (WIB / UTC+7)
            </span>
          </div>

          <h1
            id="contact-detail-title"
            className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl"
          >
            Ruang Lingkup Kerja &amp; Kanal Kontak
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Baik untuk kebutuhan pengembangan sistem web end-to-end, konsultasi arsitektur Laravel &amp; React, maupun kolaborasi aset digital, berikut jalur komunikasi langsung dan area fokus saya.
          </p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left: Collaboration Scopes */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
              Bidang Fokus &amp; Kolaborasi
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {COLLABORATION_SCOPES.map((item, idx) => (
                <div key={item.title} className="crystal-card rounded-2xl p-5">
                  <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Direct Channels & Credits */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="crystal-card rounded-2xl p-5">
              <h2 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                Surel Langsung
              </h2>
              <p className="mt-2 text-base font-bold text-[var(--text-primary)]">
                {profile.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="btn-crystal-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
                >
                  <span>Kirim Surel</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="btn-crystal-glass inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold"
                >
                  {copiedEmail ? 'Tersalin ✓' : 'Salin Alamat'}
                </button>
              </div>
            </div>

            <div className="crystal-card rounded-2xl p-5">
              <h2 className="font-mono-code text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                Jejaring &amp; Toko Digital
              </h2>
              <ul className="mt-3 space-y-2">
                {profile.socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <SocialIcon id={s.id} />
                        <span>{s.label}</span>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={storeLinks.gumroad}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
                  >
                    <span>Gumroad ({storeLinks.studioName})</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={storeLinks.lynk}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--text-primary)]"
                  >
                    <span>Lynk.id ({storeLinks.studioName})</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="crystal-card rounded-2xl p-5 text-xs leading-relaxed text-[var(--text-muted)]">
              <p>
                Portofolio ini dibangun dengan{' '}
                <strong className="font-semibold text-[var(--text-secondary)]">
                  React, Tailwind CSS, Three.js, dan View Transitions API
                </strong>
                . Tipografi memadukan{' '}
                <strong className="font-semibold text-[var(--text-secondary)]">
                  Helvetica, Inter, dan Mulish
                </strong>
                .
              </p>
            </div>
          </aside>
        </div>

        <footer className="mt-12 flex items-center justify-between border-t border-[var(--border-glass)] pt-7">
          <button
            type="button"
            onClick={onClose}
            className="btn-crystal-glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-xs font-semibold"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Form Kontak</span>
          </button>
        </footer>
      </article>
    </div>
  );
}

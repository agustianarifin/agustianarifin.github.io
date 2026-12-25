import React, { useState } from 'react';
import HoloCausticBackground from './HoloCausticBackground';

const CONTACT_STICKERS = [
  // Left constellation (4 Liquid Glass & Chrome 3D elements from Nifirart Drive pack)
  {
    id: 'tiles',
    src: '/images/contact-stickers/38_geo_floating_tiles.webp',
    posClass: 'left-[7%] top-[11%] md:left-[6%] md:top-[16%] lg:left-[5%] lg:top-[16%]',
    sizeClass: 'w-11 sm:w-12 lg:w-[62px]',
    rot: '-8deg',
  },
  {
    id: 'sphere',
    src: '/images/contact-stickers/13_holo_crystal_sphere.webp',
    posClass: 'hidden lg:block lg:left-[15%] lg:top-[25%]',
    sizeClass: 'w-[54px]',
    rot: '10deg',
  },
  {
    id: 'cube',
    src: '/images/contact-stickers/33_geo_hollow_cube.webp',
    posClass: 'hidden lg:block lg:left-[9%] lg:top-[56%]',
    sizeClass: 'w-[58px]',
    rot: '-7deg',
  },
  {
    id: 'ring',
    src: '/images/contact-stickers/02_chrome_twisted_ring.webp',
    posClass: 'left-[8%] bottom-[16%] md:left-[7%] md:bottom-[20%] lg:left-[6%] lg:bottom-[24%]',
    sizeClass: 'w-11 sm:w-12 lg:w-[60px]',
    rot: '6deg',
  },
  // Right constellation (4 Liquid Glass & Chrome 3D elements organically staggered)
  {
    id: 'droplet',
    src: '/images/contact-stickers/43_accent_glass_droplet.webp',
    posClass: 'hidden lg:block lg:right-[15%] lg:top-[24%]',
    sizeClass: 'w-[52px]',
    rot: '-9deg',
  },
  {
    id: 'planet',
    src: '/images/contact-stickers/44_accent_orbit_planet.webp',
    posClass: 'right-[7%] top-[11%] md:right-[6%] md:top-[16%] lg:right-[5%] lg:top-[15%]',
    sizeClass: 'w-11 sm:w-12 lg:w-[62px]',
    rot: '9deg',
  },
  {
    id: 'rings',
    src: '/images/contact-stickers/17_holo_floating_rings.webp',
    posClass: 'hidden lg:block lg:right-[9%] lg:top-[55%]',
    sizeClass: 'w-[58px]',
    rot: '7deg',
  },
  {
    id: 'capsule',
    src: '/images/contact-stickers/39_geo_capsule_pill.webp',
    posClass: 'right-[8%] bottom-[16%] md:right-[7%] md:bottom-[20%] lg:right-[6%] lg:bottom-[24%]',
    sizeClass: 'w-11 sm:w-12 lg:w-[60px]',
    rot: '-7deg',
  },
];

/**
 * #contact: Clean solid-canvas direct contact centerpiece inspired by playful editorial minimalism.
 * - Solid theme surface (no busy background shader), curved bottom arch overlapping the Footer
 * - Two-tone "Let's Build Something" display headline + concise grounded description + direct action pills
 * - 8 subtle, tidily placed Liquid Glass & Chrome 3D stickers from Nifirart's Drive pack framing the open space
 */
export default function ContactSection({
  profile,
  theme = 'light',
  mood,
  contactBgRef,
  isBgActive = true,
  reducedMotion = false,
}) {
  const email = profile.email;
  const contactSocials = profile.socials.filter((soc) => soc.id !== 'behance');
  const isDark = theme === 'dark';
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="heading-kontak"
      data-testid="contact-section"
      className="contact-curtain-section relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[var(--bg-obsidian)] px-6 pt-24 pb-36 sm:px-10 sm:pt-28 sm:pb-44"
    >
      {/* Animated bottom-horizon Holo Glass Caustic ribbon wave matching #home's exact pattern & liquid shader */}
      <HoloCausticBackground
        ref={contactBgRef}
        variant="contact"
        isDark={isDark}
        mood={mood}
        reducedMotion={reducedMotion}
        isActive={isBgActive}
      />

      {/* Airy constellation of 3D Liquid Glass & Chrome studio elements flanking the open center */}
      <div
        aria-hidden="true"
        data-testid="contact-stickers-stage"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1340px]"
      >
        {CONTACT_STICKERS.map((sticker) => (
          <span
            key={sticker.id}
            data-sticker-id={sticker.id}
            style={{ '--sticker-rot': sticker.rot }}
            className={`contact-sticker-wrap pointer-events-auto absolute select-none ${sticker.posClass} ${sticker.sizeClass}`}
          >
            <img
              src={sticker.src}
              alt=""
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="contact-sticker-img block h-auto w-full object-contain"
            />
          </span>
        ))}
      </div>

      {/* Centered Editorial Core: "Let's Build Something" + short intro + direct pill actions */}
      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center text-center">
        <h2
          id="heading-kontak"
          className="m-0 text-[clamp(2.4rem,5.9vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.04em]"
        >
          <span className="contact-headline-first">Let&apos;s Build</span>{' '}
          <span className="contact-headline-second">Something</span>
        </h2>

        <p className="mt-6 max-w-[560px] text-balance text-[15px] leading-[1.7] font-normal text-[var(--text-secondary)] sm:text-[16px]">
          Terbuka untuk proyek pengembangan web, kolaborasi sistem informasi
          berbasis Laravel &amp; React, serta peluang kerja Full-Stack
          Developer.
        </p>

        <nav
          aria-label="Aksi kontak langsung"
          data-testid="contact-action-bar"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <a
            href={`mailto:${email}`}
            data-testid="contact-email-pill"
            className="contact-card-btn contact-card-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-6 text-[13px] font-semibold"
          >
            {email}
          </a>

          <button
            type="button"
            data-testid="contact-copy-email-btn"
            onClick={handleCopyEmail}
            aria-live="polite"
            className="contact-card-btn contact-card-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-[13px] font-semibold"
          >
            {copiedEmail ? 'Tersalin ✓' : 'Salin Surel'}
          </button>

          {contactSocials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noreferrer noopener"
              className="contact-card-btn contact-card-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-[13px] font-semibold"
            >
              {soc.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

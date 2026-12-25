import React from 'react';
import SocialIcon from './SocialIcon';

/**
 * Minimalist curved-arch Footer with zero redundancy:
 * tucked cleanly beneath the rounded bottom edge of the main canvas,
 * holding only copyright and direct social links.
 */
export default function Footer({ profile }) {
  return (
    <footer
      data-testid="site-footer"
      className="site-footer-shell relative z-10 -mt-12 overflow-hidden pt-20 pb-8 sm:-mt-16 sm:pt-24 sm:pb-9 lg:-mt-20 lg:pt-28 lg:pb-10"
    >
      <div
        aria-hidden="true"
        className="site-footer-glow pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10">
        <p className="font-mono-code text-xs text-[#b5c6e3]">
          © {new Date().getFullYear()} {profile.name}
        </p>

        <div className="flex items-center gap-2">
          {profile.socials.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${soc.label} ${profile.name} (buka di tab baru)`}
              className="footer-pill-btn inline-flex h-11 w-11 items-center justify-center rounded-full"
            >
              <SocialIcon id={soc.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

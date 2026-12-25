import React, { useEffect, useRef, useState } from 'react';

function ThemeIcon({ isDark, size = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isDark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </>
      ) : (
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      )}
    </svg>
  );
}

/**
 * Logo-free floating pill dock navbar with smooth in-place morph to top-left compact mobile pill mode:
 * - Default desktop (md+): centered pill dock (Home, About, Project, Product, Contact + theme toggle)
 * - Default mobile (< md): centered compact pill opening stacked peeling dropdown
 * - When compactLeft is true (e.g. expanded #product catalog): smoothly glides from center to top-left
 *   and morphs into the compact mobile menu pill mode so the section title can occupy the center spot
 */
export default function Navbar({
  navSections,
  activeSection,
  theme = 'light',
  compactLeft = false,
  onToggleTheme,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrollHidden, setIsScrollHidden] = useState(false);

  const mobileWrapRef = useRef(null);
  const mobileTriggerRef = useRef(null);
  const mobileOpenRef = useRef(false);
  const compactLeftRef = useRef(compactLeft);
  const lastScrollYRef = useRef(0);
  const scrollStopTimerRef = useRef(null);

  const isDark = theme === 'dark';
  const activeItem =
    navSections.find((s) => s.id === activeSection) || navSections[0];

  useEffect(() => {
    mobileOpenRef.current = mobileOpen;
    if (mobileOpen) {
      setIsScrollHidden(false);
    }
  }, [mobileOpen]);

  useEffect(() => {
    compactLeftRef.current = compactLeft;
    setMobileOpen(false);
    if (compactLeft) {
      setIsScrollHidden(false);
    }
  }, [compactLeft]);

  // Smooth scroll-down auto-hide with fast return the moment scrolling stops
  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const clearStopTimer = () => {
      if (scrollStopTimerRef.current) {
        window.clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = null;
      }
    };

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (mobileOpenRef.current || compactLeftRef.current || currentY <= 24) {
        clearStopTimer();
        setIsScrollHidden(false);
        return;
      }

      if (delta > 2) {
        setIsScrollHidden(true);
        clearStopTimer();
        scrollStopTimerRef.current = window.setTimeout(() => {
          setIsScrollHidden(false);
          scrollStopTimerRef.current = null;
        }, 140);
      } else if (delta < -2) {
        clearStopTimer();
        setIsScrollHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearStopTimer();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        const links = Array.from(
          mobileWrapRef.current?.querySelectorAll('#mobile-nav-dropdown a') || []
        );
        if (!links.length) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const currIdx = links.indexOf(document.activeElement);
        const dir = event.key === 'ArrowDown' ? 1 : -1;
        const nextIdx =
          currIdx < 0
            ? dir > 0
              ? 0
              : links.length - 1
            : (currIdx + dir + links.length) % links.length;
        links[nextIdx]?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (
        mobileWrapRef.current &&
        event.target instanceof Node &&
        !mobileWrapRef.current.contains(event.target)
      ) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768 && !compactLeftRef.current) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId, event) => {
    setMobileOpen(false);
    onNavigate(sectionId, event);
  };

  const handleFocusCapture = () => {
    setIsScrollHidden(false);
  };

  const hideActive = isScrollHidden && !mobileOpen && !compactLeft;

  return (
    <header
      data-testid="site-navbar"
      data-scroll-hidden={hideActive ? 'true' : 'false'}
      data-compact-left={compactLeft ? 'true' : 'false'}
      onFocusCapture={handleFocusCapture}
      className={`nav-header-shell pointer-events-none fixed inset-x-0 top-3.5 px-4 sm:top-4 sm:px-6 ${
        compactLeft ? 'z-[55]' : 'z-40'
      } ${hideActive ? 'nav-header-hidden' : 'nav-header-visible'}`}
    >
      <div className="nav-motion-track relative mx-auto h-10 w-full">
        {/* Desktop Centered Pill Dock (glides left & dissolves seamlessly when morphing to compactLeft) */}
        <nav
          aria-label="Navigasi Utama"
          aria-hidden={compactLeft}
          data-testid="desktop-navbar-dock"
          className={`nav-dock-pill nav-desktop-morph hidden items-center gap-0.5 rounded-full p-1 md:inline-flex ${
            compactLeft || hideActive
              ? 'pointer-events-none'
              : 'pointer-events-auto'
          } ${compactLeft ? 'is-morphed-out' : ''}`}
        >
          {navSections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                tabIndex={compactLeft ? -1 : 0}
                onClick={(e) => handleLinkClick(sec.id, e)}
                aria-current={isActive ? 'location' : undefined}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-pill-item inline-flex h-7 items-center justify-center rounded-full px-3.5 text-[12.5px] leading-none font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  isActive ? 'nav-pill-item-active font-semibold' : ''
                }`}
              >
                {sec.label}
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="nav-dock-divider mx-1 h-3.5 w-px shrink-0"
          />

          <button
            type="button"
            tabIndex={compactLeft ? -1 : 0}
            data-testid="theme-toggle-desktop"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="nav-pill-item inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
          >
            <ThemeIcon isDark={isDark} size={14} />
          </button>
        </nav>

        {/* Compact Mobile Pill Mode (always visible < md; smoothly glides from center to top-left on md+ when compactLeft is active) */}
        <div
          ref={mobileWrapRef}
          data-testid="compact-navbar-dock"
          className={`nav-compact-morph flex flex-col ${
            compactLeft
              ? 'is-compact-left pointer-events-auto items-start'
              : hideActive
                ? 'pointer-events-none items-center'
                : 'pointer-events-auto items-center md:pointer-events-none'
          }`}
        >
          <div
            className={`nav-dock-pill relative z-20 inline-flex items-center justify-between gap-0.5 rounded-full p-[3px] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              compactLeft ? 'w-[126px] sm:w-[168px]' : 'w-[158px] sm:w-[168px]'
            }`}
          >
            <button
              ref={mobileTriggerRef}
              type="button"
              data-testid="mobile-menu-trigger"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-dropdown"
              aria-label={
                mobileOpen
                  ? 'Tutup menu navigasi'
                  : `Buka menu navigasi, bagian aktif: ${activeItem?.label || 'Home'}`
              }
              onClick={() => setMobileOpen((prev) => !prev)}
              className="nav-pill-item nav-mobile-touch-target inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-full px-2 text-[12px] leading-none font-semibold tracking-[-0.01em] transition-colors duration-200 sm:gap-1.5 sm:px-3 sm:text-[12.5px]"
            >
              <span>{mobileOpen ? 'Close' : activeItem?.label || 'Home'}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`opacity-80 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>

            <span
              aria-hidden="true"
              className="nav-dock-divider h-4 w-px shrink-0"
            />

            <button
              type="button"
              data-testid="theme-toggle-mobile"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="nav-pill-item nav-mobile-touch-target inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200"
            >
              <ThemeIcon isDark={isDark} size={14.5} />
            </button>
          </div>

          {/* Individual Floating Pills peeling smoothly downward from the compact pill */}
          <nav
            id="mobile-nav-dropdown"
            data-testid="mobile-nav-dropdown"
            data-open={mobileOpen ? 'true' : 'false'}
            aria-label="Daftar Menu Navigasi"
            aria-hidden={!mobileOpen}
            className={`absolute top-0 z-10 w-[158px] sm:w-[168px] ${
              compactLeft ? 'left-0' : 'left-1/2 -translate-x-1/2'
            } ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
          >
            <ul className="relative m-0 list-none p-0">
              {navSections.map((sec, idx) => {
                const isActive = activeSection === sec.id;
                const offsetY = 48 + idx * 50;
                const openDelay = idx * 34;
                const closeDelay = (navSections.length - 1 - idx) * 26;

                return (
                  <li
                    key={sec.id}
                    data-testid={`mobile-nav-item-${sec.id}`}
                    className="nav-stack-slot absolute top-0 left-0 w-full"
                    style={{
                      zIndex: navSections.length - idx,
                      opacity: mobileOpen ? 1 : 0,
                      transform: mobileOpen
                        ? `translate3d(0, ${offsetY}px, 0) scale(1)`
                        : 'translate3d(0, 0, 0) scale(0.92)',
                      transitionProperty: 'transform, opacity',
                      transitionDuration: mobileOpen
                        ? '380ms, 240ms'
                        : '270ms, 190ms',
                      transitionTimingFunction: mobileOpen
                        ? 'cubic-bezier(0.22, 1.08, 0.36, 1), ease-out'
                        : 'cubic-bezier(0.4, 0, 0.2, 1), ease-in',
                      transitionDelay: mobileOpen
                        ? `${openDelay}ms, ${openDelay}ms`
                        : `${closeDelay}ms, ${closeDelay}ms`,
                    }}
                  >
                    <a
                      href={`#${sec.id}`}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(sec.id, e)}
                      aria-current={isActive ? 'location' : undefined}
                      data-active={isActive ? 'true' : 'false'}
                      className={`nav-pill-item nav-stack-pill flex h-11 w-full items-center justify-center rounded-full px-4 text-[13px] font-medium tracking-[-0.01em] ${
                        isActive ? 'nav-stack-pill-active font-semibold' : ''
                      }`}
                    >
                      {sec.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

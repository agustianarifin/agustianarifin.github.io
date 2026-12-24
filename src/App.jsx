import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import AboutDetailPage from './components/AboutDetailPage';
import AboutSection from './components/AboutSection';
import ContactDetailPage from './components/ContactDetailPage';
import ContactSection from './components/ContactSection';
import ExperienceDetailPage from './components/ExperienceDetailPage';
import ExperienceDrawer from './components/ExperienceDrawer';
import ExperienceSection from './components/ExperienceSection';
import HoloCausticBackground from './components/HoloCausticBackground';
import ProductDrawer from './components/ProductDrawer';
import ProductsDetailPage from './components/ProductsDetailPage';
import ProductsSection from './components/ProductsSection';
import ProfileSidebar from './components/ProfileSidebar';
import ProjectDrawer from './components/ProjectDrawer';
import ProjectsDetailPage from './components/ProjectsDetailPage';
import ProjectsSection from './components/ProjectsSection';
import SmoothCursor from './components/SmoothCursor';
import WelcomeGate from './components/WelcomeGate';
import {
  BEHANCE_PRODUCTS,
  CURATOR_PROFILE,
  EXHIBITS,
  EXPERIENCE_LIST,
  NAV_SECTIONS,
  PRODUCT_CATEGORIES,
  PRODUCT_STORE_LINKS,
  SKILL_CATEGORIES,
} from './data/exhibitsData';
import { usePortfolioScroll } from './hooks/usePortfolioScroll';

// Opalescent & Smoked-Steel spectrum sampled directly from Holo Glass Caustic (Light & Dark)
const SECTION_MOODS_BY_THEME = {
  light: {
    tentang: {
      canvasBg: '#f2f4fe',
      accentHex: '#35558a',
    },
    pengalaman: {
      canvasBg: '#eef4fb',
      accentHex: '#2c607a',
    },
    proyek: {
      canvasBg: '#f0f1fd',
      accentHex: '#4a4d8f',
    },
    produk: {
      canvasBg: '#f3effd',
      accentHex: '#624b8f',
    },
    kontak: {
      canvasBg: '#eff7f6',
      accentHex: '#24665b',
    },
  },
  dark: {
    tentang: {
      canvasBg: '#0d1522',
      accentHex: '#a7c4e8',
    },
    pengalaman: {
      canvasBg: '#0c1623',
      accentHex: '#93cde0',
    },
    proyek: {
      canvasBg: '#101526',
      accentHex: '#b4baf5',
    },
    produk: {
      canvasBg: '#131325',
      accentHex: '#cbb5f0',
    },
    kontak: {
      canvasBg: '#0c181d',
      accentHex: '#8fd4c4',
    },
  },
};

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return 'light';
}

function getClickCoords(event) {
  const fallback = {
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  };
  if (!event) return fallback;

  if (
    typeof event.clientX === 'number' &&
    typeof event.clientY === 'number' &&
    (event.clientX !== 0 || event.clientY !== 0)
  ) {
    return { x: event.clientX, y: event.clientY };
  }

  if (event.currentTarget?.getBoundingClientRect) {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  return fallback;
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  // Blank-white Splash Screen on first load; clicking Buka lifts it with a pure-GPU rolling liquid wave
  const [welcomeStatus, setWelcomeStatus] = useState('open'); // 'open' | 'transitioning' | 'closed'
  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'preparing';
  });
  const bgReadyResolveRef = useRef(null);
  const bgReadyPromiseRef = useRef(null);
  if (!bgReadyPromiseRef.current) {
    bgReadyPromiseRef.current = new Promise((resolve) => {
      bgReadyResolveRef.current = resolve;
    });
  }
  const handleBgReady = useCallback(() => {
    bgReadyResolveRef.current?.();
  }, []);

  // Full-page "Selengkapnya" overlay per menu (horizontal slide smooth ease-in-out)
  const [expandedSection, setExpandedSection] = useState(null);

  // Full-page single-item detail drawer (circular GPU View Transition)
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const holoBgRef = useRef(null);
  const originCoordsRef = useRef({ x: 640, y: 400 });
  const sectionTriggerRef = useRef(null);
  const itemTriggerRef = useRef(null);
  const isTransitioningRef = useRef(false);

  const isDark = theme === 'dark';
  const isWelcomeVisible = welcomeStatus !== 'closed';
  const isAnyOverlayOpen = Boolean(
    isWelcomeVisible ||
      expandedSection ||
      selectedProject ||
      selectedExperience ||
      selectedProduct
  );

  const {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
  } = usePortfolioScroll(NAV_SECTIONS, isAnyOverlayOpen);

  const handleDismissWelcome = useCallback(() => {
    if (welcomeStatus !== 'open') return;
    if (reducedMotion) {
      setWelcomeStatus('closed');
      setIntroPhase('done');
      return;
    }

    // Render WebGL frame-0 synchronously once so the Home/Tentang canvas is already crisp beneath the rising wave
    holoBgRef.current?.renderNow?.();
    setWelcomeStatus('transitioning');
  }, [welcomeStatus, reducedMotion]);

  // Pure GPU rolling wave curtain timing (0 clip-path, 0 heavy shadows, 0 WebGL contention)
  useEffect(() => {
    if (welcomeStatus !== 'transitioning') return undefined;

    const introTimer = window.setTimeout(() => {
      setIntroPhase('entering');
    }, 220);

    const finishTimer = window.setTimeout(() => {
      setWelcomeStatus('closed');
    }, 760);

    return () => {
      window.clearTimeout(introTimer);
      window.clearTimeout(finishTimer);
    };
  }, [welcomeStatus]);

  useEffect(() => {
    if (introPhase !== 'entering') return undefined;
    const doneTimer = window.setTimeout(() => setIntroPhase('done'), 1050);
    return () => window.clearTimeout(doneTimer);
  }, [introPhase]);

  useEffect(() => {
    if (welcomeStatus !== 'closed') {
      document.documentElement.style.overflow = 'hidden';
    } else if (
      !expandedSection &&
      !selectedExperience &&
      !selectedProject &&
      !selectedProduct
    ) {
      document.documentElement.style.overflow = '';
    }
  }, [
    welcomeStatus,
    expandedSection,
    selectedExperience,
    selectedProject,
    selectedProduct,
  ]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (welcomeStatus !== 'open') {
      document.documentElement.style.backgroundColor =
        theme === 'dark' ? '#0d1522' : '#f2f4fe';
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments.
    }
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        theme === 'dark' ? '#0d1522' : '#f2f4fe'
      );
    }
  }, [theme, welcomeStatus]);

  // Atomic GPU crossfade Light <-> Dark
  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;

    if (
      reducedMotion ||
      typeof document.startViewTransition !== 'function' ||
      isTransitioningRef.current
    ) {
      setTheme(nextTheme);
      holoBgRef.current?.snapTheme(nextTheme === 'dark');
      return;
    }

    isTransitioningRef.current = true;
    root.dataset.vt = 'theme';

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      root.dataset.theme = nextTheme;
      root.style.backgroundColor =
        nextTheme === 'dark' ? '#0d1522' : '#f2f4fe';
      holoBgRef.current?.snapTheme(nextTheme === 'dark');
    });

    transition.finished.finally(() => {
      if (root.dataset.vt === 'theme') {
        delete root.dataset.vt;
      }
      isTransitioningRef.current = false;
    });
  }, [theme, reducedMotion]);

  // Smooth horizontal slide ease-in-out to open a menu's dedicated "Selengkapnya" page
  const openSectionDetail = useCallback(
    (sectionId) => {
      if (isTransitioningRef.current) return;
      if (document.activeElement instanceof HTMLElement) {
        sectionTriggerRef.current = document.activeElement;
      }

      const applyState = () => {
        document.documentElement.style.overflow = 'hidden';
        setExpandedSection(sectionId);
      };

      if (reducedMotion || typeof document.startViewTransition !== 'function') {
        applyState();
        return;
      }

      isTransitioningRef.current = true;
      const root = document.documentElement;
      root.dataset.vt = 'slide-open';

      const transition = document.startViewTransition(() => {
        flushSync(applyState);
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              transform: ['translate3d(100%, 0, 0)', 'translate3d(0, 0, 0)'],
            },
            {
              duration: 460,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-new(root)',
            }
          );
          root.animate(
            {
              transform: ['translate3d(0, 0, 0)', 'translate3d(-12%, 0, 0)'],
              opacity: [1, 0.72],
            },
            {
              duration: 460,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-old(root)',
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        if (root.dataset.vt === 'slide-open') {
          delete root.dataset.vt;
        }
        isTransitioningRef.current = false;
      });
    },
    [reducedMotion]
  );

  // Smooth reverse horizontal slide ease-in-out to close "Selengkapnya" page
  const closeSectionDetail = useCallback(
    (nextActiveSection = null) => {
      if (isTransitioningRef.current) return;

      const clearState = () => {
        document.documentElement.style.overflow = '';
        setExpandedSection(null);
        if (nextActiveSection) {
          const targetEl = document.getElementById(nextActiveSection);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
          window.history.replaceState(null, '', `#${nextActiveSection}`);
        }
      };

      if (reducedMotion || typeof document.startViewTransition !== 'function') {
        clearState();
        if (!nextActiveSection) {
          window.requestAnimationFrame(() =>
            sectionTriggerRef.current?.focus?.({ preventScroll: true })
          );
        }
        return;
      }

      isTransitioningRef.current = true;
      const root = document.documentElement;
      root.dataset.vt = 'slide-close';

      const transition = document.startViewTransition(() => {
        flushSync(clearState);
        holoBgRef.current?.renderNow?.();
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              transform: ['translate3d(0, 0, 0)', 'translate3d(100%, 0, 0)'],
            },
            {
              duration: 440,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-old(root)',
            }
          );
          root.animate(
            {
              transform: ['translate3d(-12%, 0, 0)', 'translate3d(0, 0, 0)'],
              opacity: [0.72, 1],
            },
            {
              duration: 440,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        if (root.dataset.vt === 'slide-close') {
          delete root.dataset.vt;
        }
        isTransitioningRef.current = false;
        if (!nextActiveSection) {
          sectionTriggerRef.current?.focus?.({ preventScroll: true });
        }
      });
    },
    [reducedMotion]
  );

  // Zero-flicker GPU circular View Transition (open single item detail)
  const openItemDetail = useCallback(
    (type, item, event) => {
      if (isTransitioningRef.current) return;

      const coords = getClickCoords(event);
      originCoordsRef.current = coords;
      if (document.activeElement instanceof HTMLElement) {
        itemTriggerRef.current = document.activeElement;
      }

      const applyState = () => {
        document.documentElement.style.overflow = 'hidden';
        setSelectedProject(type === 'project' ? item : null);
        setSelectedExperience(type === 'experience' ? item : null);
        setSelectedProduct(type === 'product' ? item : null);
      };

      if (reducedMotion || typeof document.startViewTransition !== 'function') {
        applyState();
        return;
      }

      isTransitioningRef.current = true;
      const root = document.documentElement;
      root.dataset.vt = 'detail-open';

      const endRadius = Math.hypot(
        Math.max(coords.x, window.innerWidth - coords.x),
        Math.max(coords.y, window.innerHeight - coords.y)
      );

      const transition = document.startViewTransition(() => {
        flushSync(applyState);
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${coords.x}px ${coords.y}px)`,
                `circle(${endRadius}px at ${coords.x}px ${coords.y}px)`,
              ],
            },
            {
              duration: 460,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        if (root.dataset.vt === 'detail-open') {
          delete root.dataset.vt;
        }
        isTransitioningRef.current = false;
      });
    },
    [reducedMotion]
  );

  // Zero-flicker GPU circular View Transition (close single item detail)
  const closeItemDetail = useCallback(() => {
    if (isTransitioningRef.current) return;

    const clearState = () => {
      if (!expandedSection) {
        document.documentElement.style.overflow = '';
      }
      setSelectedProject(null);
      setSelectedExperience(null);
      setSelectedProduct(null);
    };

    if (reducedMotion || typeof document.startViewTransition !== 'function') {
      clearState();
      window.requestAnimationFrame(() =>
        itemTriggerRef.current?.focus?.({ preventScroll: true })
      );
      return;
    }

    isTransitioningRef.current = true;
    const root = document.documentElement;
    root.dataset.vt = 'detail-close';

    const coords = originCoordsRef.current;
    const endRadius = Math.hypot(
      Math.max(coords.x, window.innerWidth - coords.x),
      Math.max(coords.y, window.innerHeight - coords.y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(clearState);
      holoBgRef.current?.renderNow?.();
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(${endRadius}px at ${coords.x}px ${coords.y}px)`,
              `circle(0px at ${coords.x}px ${coords.y}px)`,
            ],
          },
          {
            duration: 400,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
            pseudoElement: '::view-transition-old(root)',
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      if (root.dataset.vt === 'detail-close') {
        delete root.dataset.vt;
      }
      isTransitioningRef.current = false;
      itemTriggerRef.current?.focus?.({ preventScroll: true });
    });
  }, [reducedMotion, expandedSection]);

  const handleOpenProject = useCallback(
    (project, event) => openItemDetail('project', project, event),
    [openItemDetail]
  );

  const handleOpenExperience = useCallback(
    (experience, event) => openItemDetail('experience', experience, event),
    [openItemDetail]
  );

  const handleOpenProduct = useCallback(
    (product, event) => openItemDetail('product', product, event),
    [openItemDetail]
  );

  const themeMoods =
    SECTION_MOODS_BY_THEME[theme] || SECTION_MOODS_BY_THEME.light;
  const activeMood = themeMoods[activeSection] || themeMoods.tentang;
  const activeIndex = Math.max(
    0,
    NAV_SECTIONS.findIndex((sec) => sec.id === activeSection)
  );
  const totalSectionsLabel = String(NAV_SECTIONS.length).padStart(2, '0');

  return (
    <>
      <div
        data-active-section={activeSection}
        data-intro={reducedMotion ? 'done' : introPhase}
        className="group/spotlight relative z-10 min-h-screen text-[var(--text-primary)] selection:bg-[var(--btn-primary-bg)] selection:text-[var(--btn-primary-text)]"
        style={{ backgroundColor: activeMood.canvasBg }}
      >
      <a
        href="#tentang"
        onClick={(e) => scrollToSection('tentang', e)}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--btn-primary-text)]"
      >
        Lewati ke Konten Utama
      </a>

      <HoloCausticBackground
        ref={holoBgRef}
        isDark={isDark}
        mood={activeMood}
        reducedMotion={reducedMotion}
        isActive={welcomeStatus !== 'open'}
        onReady={handleBgReady}
      />

      {/* Sticky Mobile Navigation Bar + Compact Odometer + Theme Toggle (< lg) */}
      <div
        data-testid="mobile-sticky-nav"
        className="sticky top-0 z-30 border-b border-[var(--border-glass)] backdrop-blur-md lg:hidden"
        style={{ backgroundColor: 'var(--bg-nav-sticky)' }}
      >
        <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-2 px-4 py-2 sm:px-8 md:px-12">
          <nav
            aria-label="Navigasi Bagian Mobile"
            className="flex items-center gap-1 overflow-x-auto"
          >
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => scrollToSection(sec.id, e)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <div
              aria-hidden="true"
              className="font-mono-code hidden items-center gap-0.5 text-[11px] font-semibold text-[var(--text-muted)] sm:flex"
            >
              <span className="inline-flex h-[1.25em] overflow-hidden text-[var(--text-primary)]">
                <span
                  data-testid="mobile-odometer-track"
                  className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translate3d(0, -${activeIndex * 1.25}em, 0)`,
                  }}
                >
                  {NAV_SECTIONS.map((sec, idx) => (
                    <span
                      key={sec.id}
                      className="h-[1.25em] shrink-0 leading-[1.25em]"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  ))}
                </span>
              </span>
              <span>/{totalSectionsLabel}</span>
            </div>

            <button
              type="button"
              data-testid="theme-toggle-mobile"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className="btn-crystal-glass inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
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
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Two-Column Shell where each right section aligns 1:1 with the left sidebar viewport */}
      <div className="relative z-20 mx-auto max-w-screen-xl px-6 py-8 md:px-12 md:py-10 lg:px-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <ProfileSidebar
            profile={CURATOR_PROFILE}
            navSections={NAV_SECTIONS}
            activeSection={activeSection}
            activeMood={activeMood}
            theme={theme}
            onToggleTheme={toggleTheme}
            onNavigate={scrollToSection}
          />

          <main id="main-content" className="pt-8 lg:w-[58%] lg:pt-0">
            <AboutSection
              skillCategories={SKILL_CATEGORIES}
              onOpenDetail={() => openSectionDetail('tentang')}
            />

            <ExperienceSection
              experiences={EXPERIENCE_LIST}
              onSelectExperience={handleOpenExperience}
              onOpenDetail={() => openSectionDetail('pengalaman')}
            />

            <ProjectsSection
              projects={EXHIBITS}
              theme={theme}
              onSelectProject={handleOpenProject}
              onOpenDetail={() => openSectionDetail('proyek')}
            />

            <ProductsSection
              products={BEHANCE_PRODUCTS}
              storeLinks={PRODUCT_STORE_LINKS}
              onSelectProduct={handleOpenProduct}
              onOpenDetail={() => openSectionDetail('produk')}
            />

            <ContactSection
              email={CURATOR_PROFILE.email}
              onOpenDetail={() => openSectionDetail('kontak')}
            />
          </main>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Kembali ke bagian atas halaman"
        className={`btn-crystal-glass fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${
          showBackToTop && !isAnyOverlayOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>

      {/* Dedicated Full-Page "Selengkapnya" Views (Horizontal Slide Smooth Ease-In-Out) */}
      {expandedSection === 'tentang' ? (
        <AboutDetailPage
          profile={CURATOR_PROFILE}
          skillCategories={SKILL_CATEGORIES}
          theme={theme}
          onClose={() => closeSectionDetail()}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {expandedSection === 'pengalaman' ? (
        <ExperienceDetailPage
          experiences={EXPERIENCE_LIST}
          theme={theme}
          isSuspended={Boolean(
            selectedExperience || selectedProject || selectedProduct
          )}
          onClose={() => closeSectionDetail()}
          onSelectExperience={handleOpenExperience}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {expandedSection === 'proyek' ? (
        <ProjectsDetailPage
          projects={EXHIBITS}
          theme={theme}
          isSuspended={Boolean(
            selectedExperience || selectedProject || selectedProduct
          )}
          onClose={() => closeSectionDetail()}
          onSelectProject={handleOpenProject}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {expandedSection === 'produk' ? (
        <ProductsDetailPage
          products={BEHANCE_PRODUCTS}
          categories={PRODUCT_CATEGORIES}
          storeLinks={PRODUCT_STORE_LINKS}
          theme={theme}
          isSuspended={Boolean(
            selectedExperience || selectedProject || selectedProduct
          )}
          onClose={() => closeSectionDetail()}
          onSelectProduct={handleOpenProduct}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {expandedSection === 'kontak' ? (
        <ContactDetailPage
          profile={CURATOR_PROFILE}
          storeLinks={PRODUCT_STORE_LINKS}
          theme={theme}
          onClose={() => closeSectionDetail()}
        />
      ) : null}

      {/* Single-Item Full-Screen Detail Views (layered above Selengkapnya when opened from inside) */}
      {selectedExperience ? (
        <div className="relative z-[60]">
          <ExperienceDrawer
            item={selectedExperience}
            theme={theme}
            onClose={closeItemDetail}
            onNavigateExperience={setSelectedExperience}
            allExperiences={EXPERIENCE_LIST}
          />
        </div>
      ) : null}

      {selectedProject ? (
        <div className="relative z-[60]">
          <ProjectDrawer
            item={selectedProject}
            theme={theme}
            onClose={closeItemDetail}
            onNavigateProject={setSelectedProject}
            allProjects={EXHIBITS}
          />
        </div>
      ) : null}

      {selectedProduct ? (
        <div className="relative z-[60]">
          <ProductDrawer
            item={selectedProduct}
            theme={theme}
            storeLinks={PRODUCT_STORE_LINKS}
            onClose={closeItemDetail}
            onNavigateProduct={setSelectedProduct}
            allProducts={BEHANCE_PRODUCTS}
          />
        </div>
      ) : null}
      </div>

      {isWelcomeVisible ? (
        <WelcomeGate
          reducedMotion={reducedMotion}
          isExiting={welcomeStatus === 'transitioning'}
          onOpen={handleDismissWelcome}
        />
      ) : null}

      <SmoothCursor
        theme={theme}
        isWelcomeVisible={welcomeStatus === 'open'}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

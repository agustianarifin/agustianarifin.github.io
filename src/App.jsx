import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import AboutDetailPage from './components/AboutDetailPage';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import Navbar from './components/Navbar';
import ProductsSection from './components/ProductsSection';
import ProjectDrawer from './components/ProjectDrawer';
import ProjectsDetailPage from './components/ProjectsDetailPage';
import ProjectsSection from './components/ProjectsSection';
import SmoothCursor from './components/SmoothCursor';
import WelcomeGate from './components/WelcomeGate';
import {
  BEHANCE_PRODUCTS,
  CURATOR_PROFILE,
  EXHIBITS,
  NAV_SECTIONS,
  PRODUCT_STORE_LINKS,
  SKILL_CATEGORIES,
} from './data/exhibitsData';
import { usePortfolioScroll } from './hooks/usePortfolioScroll';

// Opalescent & Smoked-Steel spectrum sampled directly from Holo Glass Caustic (Light & Dark)
const SECTION_MOODS_BY_THEME = {
  light: {
    home: {
      canvasBg: '#f2f4fe',
      accentHex: '#35558a',
    },
    about: {
      canvasBg: '#eef4fb',
      accentHex: '#2c607a',
    },
    project: {
      canvasBg: '#f0f1fd',
      accentHex: '#4a4d8f',
    },
    product: {
      canvasBg: '#f3effd',
      accentHex: '#624b8f',
    },
    contact: {
      canvasBg: '#eff7f6',
      accentHex: '#24665b',
    },
  },
  dark: {
    home: {
      canvasBg: '#0d1522',
      accentHex: '#a7c4e8',
    },
    about: {
      canvasBg: '#0c1623',
      accentHex: '#93cde0',
    },
    project: {
      canvasBg: '#101526',
      accentHex: '#b4baf5',
    },
    product: {
      canvasBg: '#131325',
      accentHex: '#cbb5f0',
    },
    contact: {
      canvasBg: '#0c181d',
      accentHex: '#8fd4c4',
    },
  },
};

const WELCOME_ENTERED_KEY = 'portfolio-welcome-entered';

function hasEnteredWelcome() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('welcome') === '1') return false;
    return localStorage.getItem(WELCOME_ENTERED_KEY) === '1';
  } catch {
    return false;
  }
}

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
  // Blank-white Splash Screen only on first visit; once entered, reloads go straight to the portfolio
  const [welcomeStatus, setWelcomeStatus] = useState(() =>
    hasEnteredWelcome() ? 'closed' : 'open'
  ); // 'open' | 'transitioning' | 'closed'
  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (hasEnteredWelcome()) return 'done';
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
  // In-place choreographed expanded unlimited loop for #product (no page slide)
  const [isProductCatalogOpen, setIsProductCatalogOpen] = useState(false);

  // Full-page single-item detail drawer for #project, and in-place card-to-left detail for #product
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const isProductStageExpanded = Boolean(isProductCatalogOpen || selectedProduct);

  const holoBgRef = useRef(null);
  const contactBgRef = useRef(null);
  const originCoordsRef = useRef({ x: 640, y: 400 });
  const sectionTriggerRef = useRef(null);
  const itemTriggerRef = useRef(null);
  const isTransitioningRef = useRef(false);

  const isDark = theme === 'dark';
  const isWelcomeVisible = welcomeStatus !== 'closed';
  const isAnyOverlayOpen = Boolean(
    isWelcomeVisible ||
      expandedSection ||
      isProductCatalogOpen ||
      selectedProject ||
      selectedProduct
  );

  const {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
    scrollToY,
  } = usePortfolioScroll(NAV_SECTIONS, isAnyOverlayOpen);

  const handleDismissWelcome = useCallback(() => {
    if (welcomeStatus !== 'open') return;
    try {
      localStorage.setItem(WELCOME_ENTERED_KEY, '1');
    } catch {
      // Ignore storage errors in restricted environments.
    }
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
    if (welcomeStatus !== 'closed' || isProductStageExpanded) {
      document.documentElement.style.overflow = 'hidden';
    } else if (
      !expandedSection &&
      !selectedProject &&
      !selectedProduct
    ) {
      document.documentElement.style.overflow = '';
    }
  }, [
    welcomeStatus,
    expandedSection,
    isProductStageExpanded,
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
      contactBgRef.current?.snapTheme(nextTheme === 'dark');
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
      contactBgRef.current?.snapTheme(nextTheme === 'dark');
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
    const clearState = () => {
      if (!expandedSection && !isProductCatalogOpen) {
        document.documentElement.style.overflow = '';
      }
      setSelectedProject(null);
      setSelectedProduct(null);
    };

    if (
      isTransitioningRef.current ||
      reducedMotion ||
      typeof document.startViewTransition !== 'function'
    ) {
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
      contactBgRef.current?.renderNow?.();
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
  }, [reducedMotion, expandedSection, isProductCatalogOpen]);

  const handleOpenProject = useCallback(
    (project, event) => openItemDetail('project', project, event),
    [openItemDetail]
  );

  const handleOpenProduct = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseProduct = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const themeMoods =
    SECTION_MOODS_BY_THEME[theme] || SECTION_MOODS_BY_THEME.light;
  const activeMood = themeMoods[activeSection] || themeMoods.home;

  return (
    <>
      <div
        data-active-section={activeSection}
        data-intro={reducedMotion ? 'done' : introPhase}
        className="group/spotlight relative z-10 flex min-h-screen flex-col bg-[var(--bg-obsidian)] text-[var(--text-primary)] selection:bg-[var(--btn-primary-bg)] selection:text-[var(--btn-primary-text)]"
      >
      <a
        href="#home"
        onClick={(e) => scrollToSection('home', e)}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--btn-primary-text)]"
      >
        Lewati ke Konten Utama
      </a>

      <Navbar
        navSections={NAV_SECTIONS}
        activeSection={activeSection}
        theme={theme}
        compactLeft={isProductStageExpanded}
        onToggleTheme={toggleTheme}
        onNavigate={(sectionId, event) => {
          if (isProductStageExpanded) {
            setSelectedProduct(null);
            setIsProductCatalogOpen(false);
            document.documentElement.style.overflow = '';
            if (sectionId === 'product') return;
            window.requestAnimationFrame(() => {
              scrollToSection(sectionId, event);
            });
            return;
          }
          scrollToSection(sectionId, event);
        }}
      />

      <main id="main-content" className="relative z-20 flex-1">
        <HomeSection
          theme={theme}
          mood={activeMood}
          holoBgRef={holoBgRef}
          isBgActive={welcomeStatus !== 'open'}
          isMascotActive={!isAnyOverlayOpen}
          reducedMotion={reducedMotion}
          onBgReady={handleBgReady}
        />

        {/* Calm solid editorial canvas for About -> Contact with curved bottom overlapping Footer */}
        <div
          data-testid="solid-content-canvas"
          className="content-curtain-curve relative z-20 bg-[var(--bg-obsidian)]"
        >
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <AboutSection
              onOpenDetail={() => openSectionDetail('about')}
            />
          </div>

          <ProjectsSection
            projects={EXHIBITS}
            theme={theme}
            reducedMotion={reducedMotion}
            isInteractive={!isAnyOverlayOpen}
            onScrollToY={scrollToY}
            onSelectProject={handleOpenProject}
            onOpenDetail={() => openSectionDetail('project')}
          />

          <ProductsSection
            products={BEHANCE_PRODUCTS}
            storeLinks={PRODUCT_STORE_LINKS}
            theme={theme}
            reducedMotion={reducedMotion}
            isCatalogOpen={isProductCatalogOpen}
            selectedProduct={selectedProduct}
            onToggleCatalog={setIsProductCatalogOpen}
            onSelectProduct={handleOpenProduct}
            onCloseProduct={handleCloseProduct}
          />

          <ContactSection
            profile={CURATOR_PROFILE}
            theme={theme}
            mood={themeMoods.contact}
            contactBgRef={contactBgRef}
            isBgActive={!isAnyOverlayOpen}
            reducedMotion={reducedMotion}
          />
        </div>
      </main>

      <Footer profile={CURATOR_PROFILE} />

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
      {expandedSection === 'about' ? (
        <AboutDetailPage
          profile={CURATOR_PROFILE}
          skillCategories={SKILL_CATEGORIES}
          theme={theme}
          onClose={() => closeSectionDetail()}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {expandedSection === 'project' ? (
        <ProjectsDetailPage
          projects={EXHIBITS}
          theme={theme}
          isSuspended={Boolean(selectedProject || selectedProduct)}
          onClose={() => closeSectionDetail()}
          onSelectProject={handleOpenProject}
          onNavigateSection={(nextId) => closeSectionDetail(nextId)}
        />
      ) : null}

      {/* Single-Item Full-Screen Detail View for #project */}
      {selectedProject ? (
        <div className="relative z-[70]">
          <ProjectDrawer
            item={selectedProject}
            theme={theme}
            onClose={closeItemDetail}
            onNavigateProject={setSelectedProject}
            allProjects={EXHIBITS}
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

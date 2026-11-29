import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

export function usePortfolioScroll(sections, isScrollLocked) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]?.id || 'tentang');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const lenisRef = useRef(null);
  // Suppress scroll-spy updates while a programmatic scroll animation is in flight.
  const isProgrammaticScrollRef = useRef(false);
  const scrollLockTimeoutRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePref = () => setReducedMotion(mq.matches);
    updatePref();
    mq.addEventListener('change', updatePref);
    return () => mq.removeEventListener('change', updatePref);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (isScrollLocked) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      lenisRef.current?.start();
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isScrollLocked]);

  useEffect(() => {
    const handleScrollSpy = () => {
      setShowBackToTop(window.scrollY > 380);
      if (isProgrammaticScrollRef.current) return;

      const triggerY = window.innerHeight * 0.35;
      let currentId = sections[0]?.id || 'tentang';

      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          currentId = sec.id;
        }
      });
      setActiveSection(currentId);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [sections]);

  const scrollToSection = useCallback(
    (sectionId, event) => {
      if (event) event.preventDefault();
      const targetEl = document.getElementById(sectionId);
      if (!targetEl) return;

      setActiveSection(sectionId);
      window.history.pushState(null, '', `#${sectionId}`);

      if (reducedMotion) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }

      isProgrammaticScrollRef.current = true;
      if (scrollLockTimeoutRef.current) {
        window.clearTimeout(scrollLockTimeoutRef.current);
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset: -48,
          duration: 1.25,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            isProgrammaticScrollRef.current = false;
          },
        });
        scrollLockTimeoutRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 1350);
      } else {
        const targetTop =
          targetEl.getBoundingClientRect().top + window.scrollY - 48;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        scrollLockTimeoutRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 900);
      }
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    setActiveSection(sections[0]?.id || 'tentang');
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, {
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion, sections]);

  return {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
  };
}

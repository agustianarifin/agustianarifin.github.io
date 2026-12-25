import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioScroll(sections, isScrollLocked) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeSection, setActiveSection] = useState(
    sections[0]?.id || 'home'
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  const lenisRef = useRef(null);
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
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause Lenis without mutating html/body overflow (prevents Windows scrollbar jump & flicker!)
  useEffect(() => {
    if (isScrollLocked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }

    return () => {
      lenisRef.current?.start();
    };
  }, [isScrollLocked]);

  useEffect(() => {
    const handleScrollSpy = () => {
      setShowBackToTop(window.scrollY > 380);
      if (isProgrammaticScrollRef.current) return;

      const triggerY = window.innerHeight * 0.42;
      let currentId = sections[0]?.id || 'home';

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

      const scrollOffset = 0;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset: scrollOffset,
          duration: 1.1,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            isProgrammaticScrollRef.current = false;
          },
        });
        scrollLockTimeoutRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 1200);
      } else {
        const targetTop =
          targetEl.getBoundingClientRect().top + window.scrollY + scrollOffset;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        scrollLockTimeoutRef.current = window.setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 900);
      }
    },
    [reducedMotion]
  );

  const scrollToTop = useCallback(() => {
    setActiveSection(sections[0]?.id || 'home');
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, {
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion, sections]);

  const scrollToY = useCallback(
    (targetY) => {
      const clampedY = Math.max(0, Math.round(targetY));
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(clampedY, {
          duration: 0.85,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({
          top: clampedY,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion]
  );

  return {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
    scrollToY,
  };
}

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
  const keyScrollTargetRef = useRef(null);
  const keyScrollResetTimerRef = useRef(null);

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
    (targetY, duration = 0.85) => {
      const clampedY = Math.max(0, Math.round(targetY));
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(clampedY, {
          duration,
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

  // Global smooth keyboard arrow navigation (ArrowUp/Down, PageUp/Down, Home/End, plus ArrowLeft/Right on #product pinboard)
  useEffect(() => {
    if (isScrollLocked) return undefined;

    const isEditableTarget = (target) => {
      if (!(target instanceof HTMLElement)) return false;
      if (target.isContentEditable) return true;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const smoothStepTo = (deltaY, duration = 0.42) => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const base =
        keyScrollTargetRef.current !== null
          ? keyScrollTargetRef.current
          : lenisRef.current?.targetScroll ?? window.scrollY;
      const nextY = Math.max(0, Math.min(maxScroll, base + deltaY));
      keyScrollTargetRef.current = nextY;

      if (keyScrollResetTimerRef.current) {
        window.clearTimeout(keyScrollResetTimerRef.current);
      }
      keyScrollResetTimerRef.current = window.setTimeout(() => {
        keyScrollTargetRef.current = null;
      }, 280);

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(nextY, {
          duration,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        window.scrollTo({
          top: nextY,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    };

    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        isEditableTarget(event.target)
      ) {
        return;
      }

      const key = event.key;
      if (key === 'ArrowDown') {
        event.preventDefault();
        smoothStepTo(185, 0.38);
      } else if (key === 'ArrowUp') {
        event.preventDefault();
        smoothStepTo(-185, 0.38);
      } else if (key === 'PageDown') {
        event.preventDefault();
        smoothStepTo(Math.round(window.innerHeight * 0.82), 0.65);
      } else if (key === 'PageUp') {
        event.preventDefault();
        smoothStepTo(-Math.round(window.innerHeight * 0.82), 0.65);
      } else if (key === 'Home') {
        event.preventDefault();
        keyScrollTargetRef.current = 0;
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      } else if (key === 'End') {
        event.preventDefault();
        const bottom = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        keyScrollTargetRef.current = bottom;
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(bottom, { duration: 0.9 });
        } else {
          window.scrollTo({
            top: bottom,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
      } else if (key === 'ArrowRight' || key === 'ArrowLeft') {
        // When #product resting pinboard is active in view, Left/Right arrows scrub its horizontal wall smoothly
        const productTrack = document.querySelector(
          '[data-testid="product-showcase-track"]'
        );
        if (!productTrack) return;
        const tr = productTrack.getBoundingClientRect();
        const vh = window.innerHeight;
        if (tr.top <= vh * 0.35 && tr.bottom >= vh * 0.65) {
          event.preventDefault();
          const dir = key === 'ArrowRight' ? 1 : -1;
          const minY = Math.max(0, window.scrollY + tr.top);
          const maxY = Math.max(minY, window.scrollY + tr.bottom - vh);
          const base =
            keyScrollTargetRef.current !== null
              ? keyScrollTargetRef.current
              : lenisRef.current?.targetScroll ?? window.scrollY;
          const clampedNext = Math.max(minY, Math.min(maxY, base + dir * 240));
          keyScrollTargetRef.current = clampedNext;
          if (keyScrollResetTimerRef.current) {
            window.clearTimeout(keyScrollResetTimerRef.current);
          }
          keyScrollResetTimerRef.current = window.setTimeout(() => {
            keyScrollTargetRef.current = null;
          }, 280);
          if (lenisRef.current && !reducedMotion) {
            lenisRef.current.scrollTo(clampedNext, {
              duration: 0.45,
              easing: (t) => 1 - Math.pow(1 - t, 3),
            });
          } else {
            window.scrollTo({
              top: clampedNext,
              behavior: reducedMotion ? 'auto' : 'smooth',
            });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (keyScrollResetTimerRef.current) {
        window.clearTimeout(keyScrollResetTimerRef.current);
      }
    };
  }, [isScrollLocked, reducedMotion]);

  return {
    reducedMotion,
    activeSection,
    showBackToTop,
    scrollToSection,
    scrollToTop,
    scrollToY,
  };
}

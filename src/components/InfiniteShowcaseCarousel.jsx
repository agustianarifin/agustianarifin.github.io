import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

/**
 * Shared Zero-Vertical-Scroll Infinite Horizontal Showcase Carousel:
 * - Used identically by #product Detail and #project Studi Kasus
 * - Cycles all preview slides seamlessly in an endless 2-way loop (3x cloned slots, modulo wrapped)
 * - Exact offsetWidth centering (zero sub-pixel drift during scale/transition)
 * - Supports mouse wheel (vertical or horizontal), trackpad, pointer drag, touch swipe,
 *   click-to-advance, peeking side-slide click, and keyboard ArrowLeft/ArrowRight
 */
export default function InfiniteShowcaseCarousel({
  slides = [],
  itemId = '',
  itemTitle = '',
  switchDir = 'open',
  reducedMotion = false,
  testIdPrefix = 'detail-carousel',
}) {
  const slideCount = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const prevItemIdRef = useRef(itemId);

  const currentPosRef = useRef(0);
  const targetPosRef = useRef(0);
  const rafRef = useRef(0);
  const snapTimerRef = useRef(0);
  const lastTimeRef = useRef(0);
  const activeIdxRef = useRef(0);
  const suppressClickUntilRef = useRef(0);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
  });

  const repeatedSlides = useMemo(() => {
    if (!slideCount) return [];
    const list = [];
    for (let cycle = 0; cycle < 5; cycle += 1) {
      slides.forEach((slide, idx) => {
        list.push({
          slide,
          slideIdx: idx,
          slotIdx: cycle * slideCount + idx,
          cycle,
        });
      });
    }
    return list;
  }, [slides, slideCount]);

  const measureStride = useCallback(() => {
    const first = itemRefs.current[0];
    const second = itemRefs.current[1];
    const viewport = viewportRef.current;
    if (!first || !viewport) return { slideW: 0, stride: 0, viewportW: 0 };
    const slideW = first.offsetWidth;
    const stride = second
      ? second.offsetLeft - first.offsetLeft
      : slideW + 32;
    return {
      slideW,
      stride: Math.max(1, stride),
      viewportW: viewport.clientWidth,
    };
  }, []);

  const applyFrame = useCallback(() => {
    const track = trackRef.current;
    if (!track || slideCount <= 0) return;
    const { slideW, stride, viewportW } = measureStride();
    if (slideW <= 0 || viewportW <= 0) return;

    const rawPos = currentPosRef.current;
    const wrapped = ((rawPos % slideCount) + slideCount) % slideCount;
    const centerSlot = 2 * slideCount + wrapped;
    const tx = viewportW / 2 - (centerSlot * stride + slideW / 2);
    track.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;

    const nearest = ((Math.round(rawPos) % slideCount) + slideCount) % slideCount;
    if (nearest !== activeIdxRef.current) {
      activeIdxRef.current = nearest;
      setActiveIndex(nearest);
    }

    for (let i = 0; i < itemRefs.current.length; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const dist = Math.min(2, Math.abs(i - centerSlot));
      const scale = 1 - Math.min(1, dist) * 0.085;
      const opacity = 1 - Math.min(1, dist) * 0.44;
      el.style.transform = `scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
    }
  }, [measureStride, slideCount]);

  const startLoop = useCallback(() => {
    if (rafRef.current) return;
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min(
        0.05,
        Math.max(0.001, (now - lastTimeRef.current) / 1000)
      );
      lastTimeRef.current = now;

      const diff = targetPosRef.current - currentPosRef.current;
      if (reducedMotion || Math.abs(diff) < 0.0015) {
        currentPosRef.current = targetPosRef.current;
        applyFrame();
        rafRef.current = 0;
        return;
      }

      const factor = 1 - Math.exp(-10.5 * dt);
      currentPosRef.current += diff * factor;
      applyFrame();
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyFrame, reducedMotion]);

  const gestureStartSlideRef = useRef(null);

  const scheduleSnap = useCallback(
    (delayMs = 155) => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(() => {
        snapTimerRef.current = 0;
        const startSlide = gestureStartSlideRef.current;
        let nextTarget = Math.round(targetPosRef.current);
        if (startSlide !== null) {
          const delta = targetPosRef.current - startSlide;
          if (Math.abs(delta) >= 0.08 && nextTarget === startSlide) {
            nextTarget = startSlide + Math.sign(delta);
          }
          gestureStartSlideRef.current = null;
        }
        targetPosRef.current = nextTarget;
        startLoop();
      }, delayMs);
    },
    [startLoop]
  );

  const stepBy = useCallback(
    (deltaSlides) => {
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
        snapTimerRef.current = 0;
      }
      gestureStartSlideRef.current = null;
      targetPosRef.current = Math.round(targetPosRef.current) + deltaSlides;
      startLoop();
    },
    [startLoop]
  );

  // Reset to first slide synchronously before paint (zero 1-frame flash) + smooth directional glide
  useLayoutEffect(() => {
    currentPosRef.current = 0;
    targetPosRef.current = 0;
    activeIdxRef.current = 0;
    setActiveIndex(0);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (snapTimerRef.current) {
      window.clearTimeout(snapTimerRef.current);
      snapTimerRef.current = 0;
    }
    applyFrame();

    const changedItem =
      prevItemIdRef.current && prevItemIdRef.current !== itemId;
    prevItemIdRef.current = itemId;

    const vp = viewportRef.current;
    if (
      changedItem &&
      vp &&
      !reducedMotion &&
      (switchDir === 'next' || switchDir === 'prev')
    ) {
      vp.getAnimations().forEach((anim) => anim.cancel());
      const startX = switchDir === 'next' ? 76 : -76;
      vp.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${startX}px, 0, 0) scale(0.985)`,
          },
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1)',
          },
        ],
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
        }
      );
    }
  }, [itemId, switchDir, reducedMotion, applyFrame]);

  useEffect(() => {
    applyFrame();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(applyFrame)
        : null;
    if (ro && viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', applyFrame, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', applyFrame);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, [applyFrame]);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || slideCount <= 0) return undefined;

    const handleWheel = (event) => {
      event.preventDefault();
      let dx = event.deltaX;
      let dy = event.deltaY;
      if (event.deltaMode === 1) {
        dx *= 32;
        dy *= 32;
      } else if (event.deltaMode === 2) {
        dx *= 360;
        dy *= 360;
      }
      const primary = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(primary) < 0.5) return;

      // Discrete notched mouse wheel (e.g. Windows 100/120px ticks):
      // glide cleanly 1 full slide in a single uninterrupted motion with zero 2-stage hitch
      const isDiscreteMouseWheel =
        event.deltaMode > 0 || (Math.abs(dx) === 0 && Math.abs(dy) >= 48);
      if (isDiscreteMouseWheel) {
        stepBy(primary > 0 ? 1 : -1);
        return;
      }

      // Smooth continuous trackpad / precision swipe with directional snap assist
      if (gestureStartSlideRef.current === null) {
        gestureStartSlideRef.current = Math.round(targetPosRef.current);
      }
      const { stride } = measureStride();
      const stepDelta = primary / Math.max(220, stride * 0.42);
      targetPosRef.current += stepDelta;
      startLoop();
      scheduleSnap(140);
    };

    const handlePointerDown = (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragRef.current = {
        active: true,
        moved: false,
        startX: event.clientX,
        lastX: event.clientX,
      };
      setIsDragging(true);
    };

    const handlePointerMove = (event) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const dx = drag.lastX - event.clientX;
      drag.lastX = event.clientX;
      if (!drag.moved && Math.abs(event.clientX - drag.startX) > 6) {
        drag.moved = true;
      }
      if (drag.moved) {
        const { stride } = measureStride();
        targetPosRef.current += (dx / Math.max(240, stride)) * 1.15;
        startLoop();
      }
    };

    const handlePointerUp = () => {
      const drag = dragRef.current;
      if (!drag.active) return;
      if (drag.moved) {
        suppressClickUntilRef.current = performance.now() + 180;
        targetPosRef.current = Math.round(targetPosRef.current);
        startLoop();
      }
      drag.active = false;
      drag.moved = false;
      setIsDragging(false);
    };

    let touchStartX = 0;
    let touchLastX = 0;
    const handleTouchStart = (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchLastX = touchStartX;
    };

    const handleTouchMove = (event) => {
      if (event.touches.length !== 1) return;
      const x = event.touches[0].clientX;
      const dx = touchLastX - x;
      touchLastX = x;
      if (Math.abs(x - touchStartX) > 5) {
        event.preventDefault();
      }
      const { stride } = measureStride();
      targetPosRef.current += (dx / Math.max(220, stride)) * 1.2;
      startLoop();
    };

    const handleTouchEnd = () => {
      targetPosRef.current = Math.round(targetPosRef.current);
      startLoop();
    };

    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepBy(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepBy(-1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    vp.addEventListener('pointerdown', handlePointerDown);
    vp.addEventListener('touchstart', handleTouchStart, { passive: true });
    vp.addEventListener('touchmove', handleTouchMove, { passive: false });
    vp.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      vp.removeEventListener('pointerdown', handlePointerDown);
      vp.removeEventListener('touchstart', handleTouchStart);
      vp.removeEventListener('touchmove', handleTouchMove);
      vp.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [slideCount, measureStride, startLoop, scheduleSnap, stepBy]);

  const handleSlideClick = (slotIdx) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    const rawPos = currentPosRef.current;
    const wrapped = ((rawPos % slideCount) + slideCount) % slideCount;
    const centerSlot = 2 * slideCount + wrapped;
    const delta = Math.round(slotIdx - centerSlot);
    if (delta === 0) {
      stepBy(1);
    } else {
      stepBy(delta > 0 ? 1 : -1);
    }
  };

  if (!slideCount) return null;

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
      <div
        ref={viewportRef}
        data-testid={`${testIdPrefix}-viewport`}
        className={`detail-carousel-viewport relative w-full overflow-hidden py-1.5 ${
          isDragging ? 'is-dragging' : ''
        }`}
      >
        <div
          ref={trackRef}
          data-testid={`${testIdPrefix}-track`}
          className="detail-carousel-track flex w-max items-center"
        >
          {repeatedSlides.map(({ slide, slideIdx, slotIdx, cycle }) => {
            const isActiveCenter = cycle === 2 && slideIdx === activeIndex;
            const fitClass =
              slide.fit === 'contain'
                ? 'object-contain bg-[#0d0d11]'
                : 'object-cover';

            return (
              <div
                key={`slot-${slotIdx}`}
                ref={(el) => {
                  itemRefs.current[slotIdx] = el;
                }}
                data-testid={
                  cycle === 2
                    ? `${testIdPrefix}-slide-${slide.id}`
                    : undefined
                }
                data-slide-id={slide.id}
                data-active={isActiveCenter ? 'true' : 'false'}
                className="detail-carousel-item shrink-0"
              >
                <button
                  type="button"
                  tabIndex={cycle === 2 ? 0 : -1}
                  aria-hidden={cycle !== 2}
                  data-no-bubble-morph="true"
                  onClick={() => handleSlideClick(slotIdx)}
                  aria-label={
                    isActiveCenter
                      ? `${slide.label} - klik untuk lanjut ke preview berikutnya`
                      : `Tampilkan preview ${slide.label}`
                  }
                  className="detail-carousel-frame block w-full overflow-hidden rounded-[1.5rem] p-0 text-left"
                >
                  <img
                    src={slide.src}
                    alt={`${itemTitle} - ${slide.label}`}
                    width="1200"
                    height="675"
                    decoding="async"
                    draggable="false"
                    className={`aspect-[16/9] h-auto w-full select-none ${fitClass}`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

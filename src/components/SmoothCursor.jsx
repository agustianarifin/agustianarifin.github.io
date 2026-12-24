import React, { useEffect, useRef } from 'react';

const MORPH_SELECTOR =
  'button:not(:disabled), a.btn-crystal-glass, a.btn-crystal-primary, a.welcome-open-btn, [role="tab"]';
const INLINE_LINK_SELECTOR = 'a[href], summary, label[for]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

const DEFAULT_BUBBLE_SIZE = 38;
const CAPTURE_PADDING = 2;

function parseBaseRadiusPx(el, height) {
  const raw = window.getComputedStyle(el).borderRadius || '12px';
  const firstToken = raw.split(' ')[0];
  const parsed = parseFloat(firstToken);
  if (Number.isNaN(parsed)) return Math.min(14, height * 0.5);
  return Math.min(parsed, height * 0.5);
}

function sampleButtonColor(el) {
  const style = window.getComputedStyle(el);
  const bg = style.backgroundColor || 'rgba(22, 32, 51, 0.92)';
  const isWelcome = el.classList.contains('welcome-open-btn');
  const isPrimary = el.classList.contains('btn-crystal-primary');
  const isDarkTheme = document.documentElement.dataset.theme === 'dark';

  if (isWelcome) {
    return {
      fill: 'rgba(22, 32, 51, 0.92)',
      tint: 'rgba(58, 74, 107, 0.55)',
      rim: '#4b5582',
      glow: 'rgba(37, 52, 73, 0.42)',
    };
  }
  if (isPrimary) {
    return isDarkTheme
      ? {
          fill: 'rgba(238, 242, 252, 0.92)',
          tint: 'rgba(207, 226, 246, 0.65)',
          rim: '#cfe2f6',
          glow: 'rgba(206, 215, 242, 0.46)',
        }
      : {
          fill: 'rgba(22, 32, 51, 0.92)',
          tint: 'rgba(58, 74, 107, 0.55)',
          rim: '#4b5582',
          glow: 'rgba(37, 52, 73, 0.42)',
        };
  }
  // Crystal glass / icon buttons: copy exact computed surface tint
  return isDarkTheme
    ? {
        fill: bg,
        tint: 'rgba(71, 81, 101, 0.52)',
        rim: '#a7c4e8',
        glow: 'rgba(124, 215, 237, 0.34)',
      }
    : {
        fill: bg,
        tint: 'rgba(221, 230, 251, 0.68)',
        rim: '#73a2d1',
        glow: 'rgba(115, 162, 209, 0.34)',
      };
}

/**
 * Compute organic wavy liquid-bubble 8-value border-radius string.
 * - Free bubble (isCaptured = false): lively organic soap-bubble undulation
 * - Captured button (isCaptured = true): subtle shape-preserving liquid ripple
 *   around the button's exact baseR so pills stay pills & rounded-xl stays crisp.
 */
function computeWaveBorderRadius(w, h, baseR, elapsed, ampScale, isCaptured) {
  if (isCaptured) {
    const isPill = baseR >= h * 0.44;
    if (isPill) {
      // Pill button: stays unmistakably pill-shaped with gentle ±3px liquid breathing
      const halfH = h * 0.5;
      const vAmp = 0.045 * ampScale; // ~±2px around halfH
      const leftSplit = 0.5 + Math.cos(elapsed * 2.5 + 0.7) * vAmp;
      const rightSplit = 0.5 + Math.sin(elapsed * 2.2 + 2.1) * vAmp;
      const tlY = h * leftSplit;
      const blY = h * (1 - leftSplit);
      const trY = h * rightSplit;
      const brY = h * (1 - rightSplit);

      const hSpan = 3.2 * ampScale;
      const tlX = halfH + 1.5 + Math.sin(elapsed * 2.3 + 0.0) * hSpan;
      const trX = halfH + 1.5 + Math.cos(elapsed * 2.1 + 1.2) * hSpan;
      const brX = halfH + 1.5 + Math.sin(elapsed * 2.4 + 2.5) * hSpan;
      const blX = halfH + 1.5 + Math.cos(elapsed * 2.6 + 3.6) * hSpan;

      return `${tlX.toFixed(2)}px ${trX.toFixed(2)}px ${brX.toFixed(2)}px ${blX.toFixed(2)}px / ${tlY.toFixed(2)}px ${trY.toFixed(2)}px ${brY.toFixed(2)}px ${blY.toFixed(2)}px`;
    }

    // Rounded-xl / square button: preserves rounded corners with gentle ±2.4px liquid ripple
    const cSpan = Math.min(2.6, baseR * 0.22) * ampScale;
    const tlX = Math.max(4, baseR + Math.sin(elapsed * 2.4 + 0.0) * cSpan);
    const trX = Math.max(4, baseR + Math.cos(elapsed * 2.2 + 1.1) * cSpan);
    const brX = Math.max(4, baseR + Math.sin(elapsed * 2.5 + 2.3) * cSpan);
    const blX = Math.max(4, baseR + Math.cos(elapsed * 2.7 + 3.5) * cSpan);
    const tlY = Math.max(4, baseR + Math.cos(elapsed * 2.6 + 0.8) * cSpan);
    const trY = Math.max(4, baseR + Math.sin(elapsed * 2.3 + 1.9) * cSpan);
    const brY = Math.max(4, baseR + Math.cos(elapsed * 2.4 + 3.0) * cSpan);
    const blY = Math.max(4, baseR + Math.sin(elapsed * 2.1 + 4.2) * cSpan);

    return `${tlX.toFixed(2)}px ${trX.toFixed(2)}px ${brX.toFixed(2)}px ${blX.toFixed(2)}px / ${tlY.toFixed(2)}px ${trY.toFixed(2)}px ${brY.toFixed(2)}px ${blY.toFixed(2)}px`;
  }

  // Free-roaming soap bubble: full organic complementary liquid wave
  const amp = Math.min(0.16, 0.13 * ampScale);
  const topSplit = 0.5 + Math.sin(elapsed * 2.5) * amp;
  const botSplit = 0.5 + Math.cos(elapsed * 2.2 + 1.4) * amp;
  const leftSplit = 0.5 + Math.cos(elapsed * 2.7 + 0.8) * amp;
  const rightSplit = 0.5 + Math.sin(elapsed * 2.3 + 2.1) * amp;

  const tlX = w * topSplit;
  const trX = w * (1 - topSplit);
  const brX = w * (1 - botSplit);
  const blX = w * botSplit;
  const tlY = h * leftSplit;
  const trY = h * rightSplit;
  const brY = h * (1 - rightSplit);
  const blY = h * (1 - leftSplit);

  return `${tlX.toFixed(2)}px ${trX.toFixed(2)}px ${brX.toFixed(2)}px ${blX.toFixed(2)}px / ${tlY.toFixed(2)}px ${trY.toFixed(2)}px ${brY.toFixed(2)}px ${blY.toFixed(2)}px`;
}

/**
 * Living wavy Holo Glass Caustic bubble cursor that takes over ("contaminates")
 * any hovered button: copies the button's color, transfers its live wavy liquid
 * bubble motion directly onto the button silhouette & surface sheen, and
 * smoothly detaches back into a floating iridescent bubble on release.
 */
export default function SmoothCursor({
  theme = 'light',
  isWelcomeVisible = false,
  reducedMotion = false,
}) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointerMq.matches) return undefined;

    const root = document.documentElement;
    root.classList.add('has-smooth-cursor');

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPos = { x: pointer.x, y: pointer.y };
    const ringState = {
      x: pointer.x,
      y: pointer.y,
      w: DEFAULT_BUBBLE_SIZE,
      h: DEFAULT_BUBBLE_SIZE,
      baseR: DEFAULT_BUBBLE_SIZE * 0.5,
      scale: 1,
      captureMix: 0,
    };

    let visible = false;
    let capturedEl = null;
    let capturedBaseR = 14;
    let isInlineHover = false;
    let isTextInput = false;
    let isPressed = false;
    let dotScale = 1;
    let elapsed = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const releaseCapturedButton = () => {
      if (!capturedEl) return;
      delete capturedEl.dataset.bubbleCaptured;
      capturedEl.style.borderRadius = '';
      capturedEl.style.removeProperty('--bubble-lx');
      capturedEl.style.removeProperty('--bubble-ly');
      capturedEl = null;
    };

    const syncCursorAttrs = () => {
      if (!ringRef.current) return;
      const isCaptured = Boolean(capturedEl);
      ringRef.current.dataset.morph = isCaptured ? 'true' : 'false';
      ringRef.current.dataset.hover =
        isCaptured || isInlineHover ? 'true' : 'false';
    };

    const captureButton = (nextEl) => {
      if (capturedEl === nextEl) return;
      releaseCapturedButton();
      capturedEl = nextEl;

      if (capturedEl && ringRef.current) {
        const rect = capturedEl.getBoundingClientRect();
        capturedBaseR = parseBaseRadiusPx(capturedEl, rect.height);
        capturedEl.dataset.bubbleCaptured = 'true';
        const palette = sampleButtonColor(capturedEl);
        ringRef.current.style.setProperty('--copied-fill', palette.fill);
        ringRef.current.style.setProperty('--copied-tint', palette.tint);
        ringRef.current.style.setProperty('--copied-rim', palette.rim);
        ringRef.current.style.setProperty('--copied-glow', palette.glow);
      }
      syncCursorAttrs();
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!visible) {
        dotPos.x = pointer.x;
        dotPos.y = pointer.y;
        ringState.x = pointer.x;
        ringState.y = pointer.y;
        visible = true;
      }

      const el = event.target instanceof Element ? event.target : null;
      isTextInput = Boolean(el?.closest(TEXT_INPUT_SELECTOR));

      if (isTextInput) {
        captureButton(null);
        isInlineHover = false;
      } else {
        const candidate = el?.closest(MORPH_SELECTOR) || null;
        if (candidate) {
          const rect = candidate.getBoundingClientRect();
          const isButtonSized = rect.width <= 340 && rect.height <= 76;
          if (isButtonSized) {
            captureButton(candidate);
            isInlineHover = false;
          } else {
            captureButton(null);
            isInlineHover = true;
          }
        } else {
          captureButton(null);
          isInlineHover = Boolean(el?.closest(INLINE_LINK_SELECTOR));
        }
      }

      syncCursorAttrs();
    };

    const handlePointerDown = () => {
      isPressed = true;
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handlePointerLeave = () => {
      visible = false;
      captureButton(null);
      isInlineHover = false;
      isPressed = false;
      syncCursorAttrs();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      if (capturedEl && !capturedEl.isConnected) {
        capturedEl = null;
        syncCursorAttrs();
      }

      const dotLerp = 1 - Math.exp(-32 * dt);
      const motionLerp = 1 - Math.exp(-15 * dt);

      const vx = pointer.x - ringState.x;
      const vy = pointer.y - ringState.y;
      const speed = Math.min(1, Math.hypot(vx, vy) / 140);

      let targetX = pointer.x;
      let targetY = pointer.y;
      let targetW = isInlineHover ? 48 : DEFAULT_BUBBLE_SIZE;
      let targetH = isInlineHover ? 48 : DEFAULT_BUBBLE_SIZE;
      let targetBaseR = targetH * 0.5;
      let targetRingScale = isPressed ? 0.92 : 1.0;
      const targetCaptureMix = capturedEl ? 1 : 0;

      if (capturedEl) {
        const rect = capturedEl.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        targetX = cx + (pointer.x - cx) * 0.05;
        targetY = cy + (pointer.y - cy) * 0.05;
        targetW = rect.width + CAPTURE_PADDING;
        targetH = rect.height + CAPTURE_PADDING;
        targetBaseR = capturedBaseR;
        targetRingScale = isPressed ? 0.97 : 1.0;

        // Transfer subtle shape-preserving liquid ripple directly onto the captured button
        const btnWaveRadius = computeWaveBorderRadius(
          rect.width,
          rect.height,
          capturedBaseR,
          elapsed,
          1.0,
          true
        );
        capturedEl.style.borderRadius = btnWaveRadius;
        const lx = ((pointer.x - rect.left) / Math.max(1, rect.width)) * 100;
        const ly = ((pointer.y - rect.top) / Math.max(1, rect.height)) * 100;
        capturedEl.style.setProperty('--bubble-lx', `${lx.toFixed(1)}%`);
        capturedEl.style.setProperty('--bubble-ly', `${ly.toFixed(1)}%`);
      } else {
        const breath = Math.sin(elapsed * 2.6) * 2.0;
        const speedSquish = speed * 2.4;
        targetW +=
          breath +
          (Math.abs(vx) > Math.abs(vy) ? speedSquish : -speedSquish * 0.6);
        targetH +=
          -breath * 0.75 +
          (Math.abs(vy) >= Math.abs(vx) ? speedSquish : -speedSquish * 0.6);
      }

      dotPos.x += (pointer.x - dotPos.x) * dotLerp;
      dotPos.y += (pointer.y - dotPos.y) * dotLerp;

      ringState.x += (targetX - ringState.x) * motionLerp;
      ringState.y += (targetY - ringState.y) * motionLerp;
      ringState.w += (targetW - ringState.w) * motionLerp;
      ringState.h += (targetH - ringState.h) * motionLerp;
      ringState.baseR += (targetBaseR - ringState.baseR) * motionLerp;
      ringState.scale += (targetRingScale - ringState.scale) * motionLerp;
      ringState.captureMix += (targetCaptureMix - ringState.captureMix) * motionLerp;

      const targetDotScale = isPressed ? 0.72 : isInlineHover ? 0.75 : 1.0;
      dotScale += (targetDotScale - dotScale) * motionLerp;

      // Core iridescent pearl dissolves smoothly inside the captured button
      const morphExpansion = Math.max(
        ringState.w - (DEFAULT_BUBBLE_SIZE + 8),
        ringState.h - (DEFAULT_BUBBLE_SIZE + 8)
      );
      const dotMorphFade = capturedEl
        ? 0
        : Math.max(0, Math.min(1, 1 - morphExpansion / 26));

      if (dotRef.current) {
        const dotOpacity = !visible || isTextInput ? 0 : dotMorphFade;
        dotRef.current.style.opacity = dotOpacity.toFixed(3);
        const dx = dotPos.x - 4.5;
        const dy = dotPos.y - 4.5;
        dotRef.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${dotScale.toFixed(3)})`;
      }

      if (ringRef.current) {
        const ringOpacity = !visible ? 0 : isTextInput ? 0.24 : 1;
        ringRef.current.style.opacity = String(ringOpacity);

        // Outer bubble contour stays wavy while free, and hugs the captured button softly when merged
        const outerWaveRadius = computeWaveBorderRadius(
          ringState.w,
          ringState.h,
          ringState.baseR + CAPTURE_PADDING * 0.5,
          elapsed,
          capturedEl ? 1.0 : 1.0 + speed * 0.35,
          Boolean(capturedEl)
        );

        const rx = ringState.x - ringState.w * 0.5;
        const ry = ringState.y - ringState.h * 0.5;

        ringRef.current.style.width = `${ringState.w.toFixed(2)}px`;
        ringRef.current.style.height = `${ringState.h.toFixed(2)}px`;
        ringRef.current.style.borderRadius = outerWaveRadius;
        ringRef.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) scale(${ringState.scale.toFixed(3)})`;
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      releaseCapturedButton();
      root.classList.remove('has-smooth-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const useDarkCursorStyle = theme === 'dark' && !isWelcomeVisible;

  return (
    <div
      aria-hidden="true"
      data-testid="smooth-cursor-layer"
      data-cursor-tone={useDarkCursorStyle ? 'dark' : 'light'}
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Wavy Liquid Bubble Shell (copies button color & waves in sync when merged) */}
      <div
        ref={ringRef}
        data-testid="smooth-cursor-ring"
        data-hover="false"
        data-morph="false"
        className="smooth-cursor-bubble fixed top-0 left-0 box-border origin-center opacity-0 will-change-transform"
      />
      {/* Tiny Iridescent Pearl Core Drop */}
      <div
        ref={dotRef}
        data-testid="smooth-cursor-dot"
        className="smooth-cursor-dot fixed top-0 left-0 h-[9px] w-[9px] origin-center rounded-full opacity-0 will-change-transform"
      />
    </div>
  );
}

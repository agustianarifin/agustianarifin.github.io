import React, { useEffect, useRef } from 'react';

const MORPH_SELECTOR =
  'button:not(:disabled), a.nav-pill-item, a.btn-crystal-glass, a.btn-crystal-primary, a.welcome-open-btn, [role="tab"]';
const ENVELOP_SELECTOR = '[data-bubble-envelop="mascot"]';
const INLINE_LINK_SELECTOR = 'a[href], summary, label[for]';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

const DEFAULT_BUBBLE_SIZE = 38;
const CAPTURE_PADDING = 2;

function isPointerOverMascot(el, px, py, currentlyEnveloped) {
  if (!el || !el.isConnected) return false;
  if (el.closest('.wave-curtain-exit')) return false;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const offsetY = parseFloat(el.dataset.bubbleOffsetY || '0') || 0;
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5 + offsetY;
  const radiusFactor = parseFloat(el.dataset.bubbleScale || '0.85') || 0.85;
  const halfR = Math.min(rect.width, rect.height) * 0.5 * (radiusFactor / 0.85);
  const localDx = (px - cx) / Math.max(1, halfR);
  const localDy = (py - cy) / Math.max(1, halfR);
  const threshold = currentlyEnveloped ? 0.9 : 0.84;
  return Math.hypot(localDx, localDy) < threshold;
}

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
  const isNavItem = el.classList.contains('nav-pill-item');
  const isNavActive = el.dataset.active === 'true';
  const isDarkTheme = document.documentElement.dataset.theme === 'dark';

  if (isNavItem) {
    if (isNavActive) {
      return isDarkTheme
        ? {
            fill: 'rgba(255, 255, 255, 0.96)',
            tint: 'rgba(221, 230, 251, 0.62)',
            rim: '#ffffff',
            glow: 'rgba(206, 215, 242, 0.45)',
          }
        : {
            fill: 'rgba(22, 32, 51, 0.94)',
            tint: 'rgba(58, 74, 107, 0.55)',
            rim: '#4b5582',
            glow: 'rgba(37, 52, 73, 0.42)',
          };
    }
    return isDarkTheme
      ? {
          fill: 'rgba(255, 255, 255, 0.14)',
          tint: 'rgba(124, 215, 237, 0.36)',
          rim: '#a7c4e8',
          glow: 'rgba(124, 215, 237, 0.32)',
        }
      : {
          fill: 'rgba(22, 32, 51, 0.08)',
          tint: 'rgba(169, 162, 222, 0.42)',
          rim: '#73a2d1',
          glow: 'rgba(115, 162, 209, 0.32)',
        };
  }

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
 * - mode === 'free': lively organic soap-bubble undulation
 * - mode === 'envelop': soft, elastic giant soap bubble wrapping the 3D mascot
 * - mode === 'captured': subtle shape-preserving liquid ripple around a button
 */
function computeWaveBorderRadius(w, h, baseR, elapsed, ampScale, mode) {
  if (mode === 'captured') {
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

  // Soap bubble: gentle elastic undulation when enveloping the 3D mascot, lively when free-roaming
  const amp =
    mode === 'envelop'
      ? Math.min(0.08, 0.068 * ampScale)
      : Math.min(0.16, 0.13 * ampScale);
  const speedMul = mode === 'envelop' ? 0.78 : 1.0;
  const t = elapsed * speedMul;

  const topSplit = 0.5 + Math.sin(t * 2.5) * amp;
  const botSplit = 0.5 + Math.cos(t * 2.2 + 1.4) * amp;
  const leftSplit = 0.5 + Math.cos(t * 2.7 + 0.8) * amp;
  const rightSplit = 0.5 + Math.sin(t * 2.3 + 2.1) * amp;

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
    const root = document.documentElement;
    if (finePointerMq.matches) {
      root.classList.add('has-smooth-cursor');
    }

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const lastMouse = { x: pointer.x, y: pointer.y };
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
    let envelopedEl = null;
    let capturedBaseR = 14;
    let isInlineHover = false;
    let isTextInput = false;
    let isPressed = false;
    let isKeyboardMode = false;
    let lastKeyWasNav = false;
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

    const releaseEnvelopedTarget = () => {
      if (!envelopedEl) return;
      delete envelopedEl.dataset.bubbleEnveloped;
      envelopedEl = null;
    };

    const syncCursorAttrs = () => {
      if (!ringRef.current) return;
      const isCaptured = Boolean(capturedEl);
      const isEnveloped = Boolean(envelopedEl);
      ringRef.current.dataset.morph = isCaptured ? 'true' : 'false';
      ringRef.current.dataset.envelop = isEnveloped ? 'mascot' : 'false';
      ringRef.current.dataset.hover =
        isCaptured || isEnveloped || isInlineHover ? 'true' : 'false';
    };

    const captureButton = (nextEl) => {
      if (capturedEl === nextEl) return;
      releaseCapturedButton();
      if (nextEl) releaseEnvelopedTarget();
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

    const setEnvelopedTarget = (nextEl) => {
      if (envelopedEl === nextEl) return;
      releaseEnvelopedTarget();
      if (nextEl) releaseCapturedButton();
      envelopedEl = nextEl;
      if (envelopedEl) {
        envelopedEl.dataset.bubbleEnveloped = 'true';
      }
      syncCursorAttrs();
    };

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }

      if (isKeyboardMode) {
        const moveDist = Math.hypot(
          event.clientX - lastMouse.x,
          event.clientY - lastMouse.y
        );
        if (moveDist < 6) return;
        isKeyboardMode = false;
        lastKeyWasNav = false;
      }

      lastMouse.x = event.clientX;
      lastMouse.y = event.clientY;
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
        setEnvelopedTarget(null);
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
            setEnvelopedTarget(null);
            isInlineHover = true;
          }
        } else {
          captureButton(null);
          const mascotCandidate =
            el?.closest(ENVELOP_SELECTOR) ||
            (envelopedEl && envelopedEl.isConnected ? envelopedEl : null);
          if (
            mascotCandidate &&
            isPointerOverMascot(
              mascotCandidate,
              pointer.x,
              pointer.y,
              Boolean(envelopedEl)
            )
          ) {
            setEnvelopedTarget(mascotCandidate);
            isInlineHover = false;
          } else {
            setEnvelopedTarget(null);
            isInlineHover = Boolean(el?.closest(INLINE_LINK_SELECTOR));
          }
        }
      }

      syncCursorAttrs();
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') {
        visible = false;
        captureButton(null);
        setEnvelopedTarget(null);
        isKeyboardMode = false;
        lastKeyWasNav = false;
        syncCursorAttrs();
        return;
      }
      isPressed = true;
      lastKeyWasNav = false;
      isKeyboardMode = false;
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handleKeyDown = (event) => {
      if (
        event.key === 'Tab' ||
        event.key === 'ArrowRight' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown' ||
        event.key === 'Home' ||
        event.key === 'End'
      ) {
        lastKeyWasNav = true;
      }
    };

    const handleFocusIn = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const isFocusVisible = (() => {
        try {
          return target.matches(':focus-visible');
        } catch {
          return false;
        }
      })();

      if (!lastKeyWasNav && !isFocusVisible) return;

      isKeyboardMode = true;
      setEnvelopedTarget(null);

      if (target.closest(TEXT_INPUT_SELECTOR)) {
        isTextInput = true;
        captureButton(null);
        isInlineHover = false;
        syncCursorAttrs();
        return;
      }

      isTextInput = false;
      const morphTarget =
        target.closest(MORPH_SELECTOR) ||
        target.closest(INLINE_LINK_SELECTOR) ||
        null;

      if (!morphTarget) {
        captureButton(null);
        isInlineHover = false;
        syncCursorAttrs();
        return;
      }

      const rect = morphTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      pointer.x = cx;
      pointer.y = cy;

      if (!visible) {
        dotPos.x = cx;
        dotPos.y = cy;
        ringState.x = cx;
        ringState.y = cy;
        visible = true;
      }

      const canCapture = rect.width <= 380 && rect.height <= 90;
      if (canCapture) {
        captureButton(morphTarget);
        isInlineHover = false;
      } else {
        captureButton(null);
        isInlineHover = true;
      }

      syncCursorAttrs();
    };

    const handleFocusOut = () => {
      if (!isKeyboardMode) return;
      window.requestAnimationFrame(() => {
        if (!isKeyboardMode) return;
        const active = document.activeElement;
        if (!active || active === document.body || active === document.documentElement) {
          captureButton(null);
          isInlineHover = false;
          syncCursorAttrs();
        }
      });
    };

    const handlePointerLeave = () => {
      if (isKeyboardMode) return;
      visible = false;
      captureButton(null);
      setEnvelopedTarget(null);
      isInlineHover = false;
      isPressed = false;
      syncCursorAttrs();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('focusin', handleFocusIn, true);
    document.addEventListener('focusout', handleFocusOut, true);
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

      if (
        envelopedEl &&
        (!envelopedEl.isConnected || envelopedEl.closest('.wave-curtain-exit'))
      ) {
        releaseEnvelopedTarget();
        syncCursorAttrs();
      }

      const dotLerp = 1 - Math.exp(-32 * dt);
      const motionLerp = 1 - Math.exp(-15 * dt);
      const posLerp = envelopedEl ? 1 - Math.exp(-12 * dt) : motionLerp;
      const sizeLerp = envelopedEl ? 1 - Math.exp(-10.5 * dt) : motionLerp;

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
        if (isKeyboardMode) {
          pointer.x = cx;
          pointer.y = cy;
        }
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
          'captured'
        );
        capturedEl.style.borderRadius = btnWaveRadius;
        const lx = isKeyboardMode
          ? 50 + Math.sin(elapsed * 2.1) * 14
          : ((pointer.x - rect.left) / Math.max(1, rect.width)) * 100;
        const ly = isKeyboardMode
          ? 50 + Math.cos(elapsed * 1.9) * 14
          : ((pointer.y - rect.top) / Math.max(1, rect.height)) * 100;
        capturedEl.style.setProperty('--bubble-lx', `${lx.toFixed(1)}%`);
        capturedEl.style.setProperty('--bubble-ly', `${ly.toFixed(1)}%`);
      } else if (envelopedEl) {
        // Inflate smoothly into a translucent iridescent soap bubble wrapping the 3D fluffy mascot
        const rect = envelopedEl.getBoundingClientRect();
        const scaleFactor =
          parseFloat(envelopedEl.dataset.bubbleScale || '0.85') || 0.85;
        const offsetY =
          parseFloat(envelopedEl.dataset.bubbleOffsetY || '-2') || 0;
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5 + offsetY;
        const diameter = Math.min(rect.width, rect.height) * scaleFactor;
        const breatheScale = Math.min(1, diameter / 235);
        const breatheW = Math.sin(elapsed * 2.2) * 3.4 * breatheScale;
        const breatheH = Math.cos(elapsed * 2.0) * 3.4 * breatheScale;

        targetX = cx + (pointer.x - cx) * 0.04;
        targetY = cy + (pointer.y - cy) * 0.04;
        targetW = diameter + breatheW;
        targetH = diameter + breatheH;
        targetBaseR = diameter * 0.5;
        targetRingScale = isPressed ? 0.96 : 1.0;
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

      ringState.x += (targetX - ringState.x) * posLerp;
      ringState.y += (targetY - ringState.y) * posLerp;
      ringState.w += (targetW - ringState.w) * sizeLerp;
      ringState.h += (targetH - ringState.h) * sizeLerp;
      ringState.baseR += (targetBaseR - ringState.baseR) * sizeLerp;
      ringState.scale += (targetRingScale - ringState.scale) * motionLerp;
      ringState.captureMix += (targetCaptureMix - ringState.captureMix) * motionLerp;

      const targetDotScale = isPressed ? 0.72 : isInlineHover ? 0.75 : 1.0;
      dotScale += (targetDotScale - dotScale) * motionLerp;

      // Core iridescent pearl dissolves smoothly inside captured buttons or the enveloped 3D mascot
      const morphExpansion = Math.max(
        ringState.w - (DEFAULT_BUBBLE_SIZE + 8),
        ringState.h - (DEFAULT_BUBBLE_SIZE + 8)
      );
      const dotMorphFade =
        capturedEl || envelopedEl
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

        const waveMode = capturedEl
          ? 'captured'
          : envelopedEl
            ? 'envelop'
            : 'free';
        const outerWaveRadius = computeWaveBorderRadius(
          ringState.w,
          ringState.h,
          ringState.baseR + (capturedEl ? CAPTURE_PADDING * 0.5 : 0),
          elapsed,
          capturedEl || envelopedEl ? 1.0 : 1.0 + speed * 0.35,
          waveMode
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
      releaseEnvelopedTarget();
      root.classList.remove('has-smooth-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('focusin', handleFocusIn, true);
      document.removeEventListener('focusout', handleFocusOut, true);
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
      {/* Wavy Liquid Bubble Shell (copies button color or wraps the 3D mascot) */}
      <div
        ref={ringRef}
        data-testid="smooth-cursor-ring"
        data-hover="false"
        data-morph="false"
        data-envelop="false"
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

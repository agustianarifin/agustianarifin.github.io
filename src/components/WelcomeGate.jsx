import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createWispyMascotScene, WISPY_SILK } from '../lib/wispyMascot3D';

/**
 * Clean blank-white entrance gate with permanent Wispy Silk 3D fluffy mascot:
 * - Real 3D solid-black plush-bead eyes physically nestled into parted fur
 *   sockets (depthTest: true + dynamic socket AO) across all 3 expressions
 * - 360° cursor eye tracking
 * - Idle: deadpan half-lidded tsundere look
 * - Mascot hover: flat deadpan "- -" look (zero shaking) + enveloping soap bubble
 * - "Buka" button hover: happy "^ ^" smiling eyes & cheerful bounce
 */
export default function WelcomeGate({
  reducedMotion = false,
  isExiting = false,
  onOpen,
}) {
  const mountRef = useRef(null);
  const moodRef = useRef('tsundere'); // 'tsundere' | 'shy' | 'happy'
  const cursorNormRef = useRef({ x: 0, y: -0.25 });
  const reducedRef = useRef(reducedMotion);
  const exitingRef = useRef(isExiting);
  const hasOpenedRef = useRef(false);

  const [moodUi, setMoodUi] = useState('tsundere');
  const [revealPhase, setRevealPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'preparing';
  });

  useEffect(() => {
    reducedRef.current = reducedMotion;
    if (reducedMotion) setRevealPhase('done');
  }, [reducedMotion]);

  useEffect(() => {
    exitingRef.current = isExiting;
    if (isExiting) setRevealPhase('done');
  }, [isExiting]);

  // Synchronize smooth-motion reveal right after Inter font is ready (max 140ms wait, zero FOUT)
  useEffect(() => {
    if (revealPhase !== 'preparing') return undefined;
    let cancelled = false;
    const fontsReady = document.fonts?.ready || Promise.resolve();
    const maxWait = new Promise((resolve) => window.setTimeout(resolve, 140));

    Promise.race([fontsReady, maxWait]).then(() => {
      if (cancelled) return;
      window.requestAnimationFrame(() => {
        if (!cancelled) setRevealPhase('entering');
      });
    });

    return () => {
      cancelled = true;
    };
  }, [revealPhase]);

  useEffect(() => {
    if (revealPhase !== 'entering') return undefined;
    const doneTimer = window.setTimeout(() => setRevealPhase('done'), 1180);
    return () => window.clearTimeout(doneTimer);
  }, [revealPhase]);

  const setMood = (next) => {
    if (moodRef.current !== next) {
      moodRef.current = next;
      setMoodUi(next);
    }
  };

  const triggerOpen = (event) => {
    if (hasOpenedRef.current) return;
    hasOpenedRef.current = true;
    onOpen(event);
  };

  // Permanent Wispy Silk Three.js Mascot
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const sceneRig = createWispyMascotScene({
      container,
      width: 300,
      height: 276,
      shells: WISPY_SILK.shells,
      cameraPos: [0, 0.06, 5.15],
      cameraLookAt: [0, -0.02, 0],
      shadowY: -1.36,
      shadowColor: '#b4c5e4',
      shadowOpacity: 0.22,
    });
    if (!sceneRig) return undefined;

    const {
      renderer,
      scene,
      camera,
      mascotRoot,
      eyesOrbitalPivot,
      sharedTimeUniform,
      sharedEyeLookUniform,
      tsundereEyesGroup,
      tsundereEyes,
      shyEyesGroup,
      shyEyes,
      happyEyesGroup,
      happyEyes,
      shadowDisc,
      dispose,
    } = sceneRig;

    // Track cursor across the entire viewport in all directions relative to mascot center
    const handleWindowPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const normX = THREE.MathUtils.clamp(
        (event.clientX - cx) / Math.max(240, window.innerWidth * 0.42),
        -1,
        1
      );
      const normY = THREE.MathUtils.clamp(
        -(event.clientY - cy) / Math.max(220, window.innerHeight * 0.42),
        -1,
        1
      );
      cursorNormRef.current = { x: normX, y: normY };

      const localDx = (event.clientX - cx) / (rect.width * 0.5);
      const localDy = (event.clientY - cy) / (rect.height * 0.5);
      const threshold = moodRef.current === 'shy' ? 0.88 : 0.84;
      const overMascot = Math.hypot(localDx, localDy) < threshold;

      if (moodRef.current !== 'happy') {
        setMood(overMascot ? 'shy' : 'tsundere');
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, {
      passive: true,
    });

    let elapsed = 0;
    let shyBlend = 0;
    let happyBlend = 0;
    let last = performance.now();
    let rafId = 0;

    renderer.render(scene, camera);

    const animate = (now) => {
      // Freeze the 48-shell mascot immediately when exiting so GPU is 100% free for the wave sweep
      if (exitingRef.current) return;
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const mood = moodRef.current;
      const targetShy = mood === 'shy' ? 1 : 0;
      const targetHappy = mood === 'happy' ? 1 : 0;

      if (reducedRef.current) {
        tsundereEyesGroup.visible = mood === 'tsundere';
        shyEyesGroup.visible = mood === 'shy';
        happyEyesGroup.visible = mood === 'happy';
        renderer.render(scene, camera);
        return;
      }

      elapsed += dt;
      sharedTimeUniform.value = elapsed;

      shyBlend += (targetShy - shyBlend) * Math.min(1, dt * 11);
      happyBlend += (targetHappy - happyBlend) * Math.min(1, dt * 11);

      const c = cursorNormRef.current;

      // Calm float (idle), gentle tuck with ZERO shaking (shy), cheerful hop (happy)
      const idleFloat = Math.sin(elapsed * 2.0) * 0.055;
      const happyHop = Math.abs(Math.sin(elapsed * 4.4)) * 0.12 * happyBlend;
      const shyTuckY = -0.07 * shyBlend;

      mascotRoot.position.x += (0 - mascotRoot.position.x) * 0.1;
      mascotRoot.position.y =
        idleFloat * (1 - happyBlend * 0.5) + happyHop + shyTuckY;
      mascotRoot.position.z += (-0.12 * shyBlend - mascotRoot.position.z) * 0.1;

      const breathe = Math.sin(elapsed * 2.0) * 0.015;
      const happySquish = Math.sin(elapsed * 8.8) * 0.022 * happyBlend;
      mascotRoot.scale.set(
        1 + breathe - shyBlend * 0.025 + happySquish,
        1 - breathe - shyBlend * 0.04 - happySquish,
        1 + breathe * 0.5 - shyBlend * 0.02
      );

      const bodyRotY = c.x * 0.2;
      const bodyRotX = -c.y * 0.14 + happyBlend * 0.06;
      mascotRoot.rotation.y += (bodyRotY - mascotRoot.rotation.y) * 0.08;
      mascotRoot.rotation.x += (bodyRotX - mascotRoot.rotation.x) * 0.08;
      mascotRoot.rotation.z +=
        (happyBlend * Math.sin(elapsed * 4.4) * 0.06 - mascotRoot.rotation.z) *
        0.12;

      shadowDisc.scale.setScalar(
        1 - mascotRoot.position.y * 0.42 - shyBlend * 0.03
      );

      // 360° orbital eye tracking synced directly to the fur shader's eye-socket parting
      const eyeTargetYaw = THREE.MathUtils.clamp(c.x * 0.34, -0.36, 0.36);
      const eyeTargetPitch = THREE.MathUtils.clamp(-c.y * 0.28, -0.3, 0.3);
      eyesOrbitalPivot.rotation.y +=
        (eyeTargetYaw - eyesOrbitalPivot.rotation.y) * 0.16;
      eyesOrbitalPivot.rotation.x +=
        (eyeTargetPitch - eyesOrbitalPivot.rotation.x) * 0.16;

      sharedEyeLookUniform.value.set(
        eyesOrbitalPivot.rotation.y,
        eyesOrbitalPivot.rotation.x
      );

      const showShy = shyBlend > 0.42;
      const showHappy = happyBlend > 0.42;

      tsundereEyesGroup.visible = !showShy && !showHappy;
      shyEyesGroup.visible = showShy && !showHappy;
      happyEyesGroup.visible = showHappy;

      if (tsundereEyesGroup.visible) {
        const blinkCycle = elapsed % 4.3;
        const isBlinking = blinkCycle > 4.16;
        const scaleY = isBlinking ? 0.08 : 1.04;
        tsundereEyes.forEach(({ eyeMesh }) => {
          eyeMesh.scale.y += (scaleY - eyeMesh.scale.y) * 0.32;
        });
      }

      if (shyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((shyBlend - 0.42) / 0.58, 0.25, 1);
        shyEyes.forEach((flatGroup) => {
          flatGroup.scale.setScalar(pop);
        });
      }

      if (happyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((happyBlend - 0.42) / 0.58, 0.25, 1);
        const joyPulse = 1 + Math.sin(elapsed * 6.5) * 0.04;
        happyEyes.forEach((hGroup) => {
          hGroup.scale.set(pop * joyPulse, pop * joyPulse, 1);
        });
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      dispose();
    };
  }, []);

  const moodCaption =
    moodUi === 'happy'
      ? 'Nah gitu dong, ayo masuk!'
      : moodUi === 'shy'
        ? '-_- jangan dipegang, klik Buka aja.'
        : 'Hm... klik tombol Buka di bawah.';

  return (
    <div
      data-testid="welcome-gate"
      data-welcome-reveal={reducedMotion ? 'done' : revealPhase}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-gate-title"
      className={`fixed inset-x-0 top-0 z-[100] flex h-dvh w-full flex-col items-center justify-center bg-[#ffffff] px-6 text-center text-[#141d2e] ${
        isExiting ? 'wave-curtain-exit pointer-events-none' : ''
      }`}
    >
      <div
        className={`flex max-w-md flex-col items-center ${
          isExiting ? 'wave-content-exit' : ''
        }`}
      >
        {/* Permanent Wispy Silk Fluffy Mascot (physically nestled 3D black eyes in all 3 moods) */}
        <div
          ref={mountRef}
          data-testid="welcome-3d-character"
          data-bubble-envelop="mascot"
          data-bubble-scale="0.85"
          data-bubble-offset-y="-2"
          data-mood={moodUi}
          onMouseEnter={(event) => {
            if (moodRef.current === 'happy') return;
            const rect = event.currentTarget.getBoundingClientRect();
            const localDx =
              (event.clientX - (rect.left + rect.width * 0.5)) /
              (rect.width * 0.5);
            const localDy =
              (event.clientY - (rect.top + rect.height * 0.5)) /
              (rect.height * 0.5);
            if (Math.hypot(localDx, localDy) < 0.84) {
              setMood('shy');
            }
          }}
          onMouseLeave={() => {
            if (moodRef.current === 'shy') setMood('tsundere');
          }}
          aria-hidden="true"
          className="welcome-reveal-mascot h-[250px] w-[272px] cursor-default sm:h-[276px] sm:w-[300px]"
        />

        {/* Masked upward typographic reveal for clean editorial motion */}
        <div className="mt-1 overflow-hidden pb-1">
          <p
            id="welcome-gate-title"
            role="heading"
            aria-level={1}
            className="font-display welcome-reveal-title text-3xl font-bold tracking-[-0.035em] text-[#141d2e] sm:text-4xl"
          >
            Welcome to My site
          </p>
        </div>

        <p
          aria-live="polite"
          className="welcome-reveal-caption mt-1 flex h-7 items-center justify-center text-xs font-medium text-[#52607a] sm:text-sm"
        >
          {moodCaption}
        </p>

        <button
          type="button"
          data-testid="welcome-open-btn"
          onClick={triggerOpen}
          onMouseEnter={() => setMood('happy')}
          onMouseLeave={() => setMood('tsundere')}
          onFocus={() => setMood('happy')}
          onBlur={() => setMood('tsundere')}
          className="welcome-open-btn welcome-reveal-btn group mt-5 inline-flex min-h-[46px] min-w-[144px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M13 4h3a2 2 0 0 1 2 2v14" />
            <path d="M2 20h3" />
            <path d="M13 20h9" />
            <g className="origin-[6px_12px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-[0.84]">
              <path d="M13 20V3.5a1 1 0 0 0-1.3-.95l-6 2A1 1 0 0 0 5 5.5V20" />
              <circle cx="10" cy="12" r="0.85" fill="currentColor" stroke="none" />
            </g>
          </svg>
          <span>Buka</span>
        </button>
      </div>

      {/* Ultra-lightweight GPU Rolling Liquid Wave Skirt (Holo Glass Caustic colors) hanging seamlessly below the curtain */}
      <div
        aria-hidden="true"
        data-testid="welcome-wave-skirt"
        className="pointer-events-none absolute inset-x-0 top-[calc(100%-2px)] h-[22dvh] min-h-[120px] max-h-[210px] w-full overflow-hidden"
      >
        {/* Back Translucent Iridescent Liquid Wave Crest (rolls counter-phase) */}
        <svg
          viewBox="0 0 2400 220"
          preserveAspectRatio="none"
          className={`absolute inset-0 h-full w-[160%] ${
            isExiting ? 'wave-crest-back' : ''
          }`}
        >
          <defs>
            <linearGradient
              id="welcome-wave-caustic-back"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#7cd7ed" stopOpacity="0.62" />
              <stop offset="25%" stopColor="#97f0e7" stopOpacity="0.58" />
              <stop offset="50%" stopColor="#a9a2de" stopOpacity="0.62" />
              <stop offset="75%" stopColor="#ceacdb" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#7cd7ed" stopOpacity="0.62" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L2400,0 L2400,115 C2200,205 2000,65 1800,135 C1600,205 1400,65 1200,135 C1000,205 800,65 600,135 C400,205 200,65 0,135 Z"
            fill="url(#welcome-wave-caustic-back)"
          />
        </svg>

        {/* Front Seamless White Curtain Wave + Luminous Iridescent Rim */}
        <svg
          viewBox="0 0 2400 220"
          preserveAspectRatio="none"
          className={`absolute inset-0 h-full w-[160%] ${
            isExiting ? 'wave-crest-front' : ''
          }`}
        >
          <defs>
            <linearGradient
              id="welcome-wave-caustic-rim"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#7cd7ed" />
              <stop offset="28%" stopColor="#97f0e7" />
              <stop offset="55%" stopColor="#dde6fb" />
              <stop offset="80%" stopColor="#ceacdb" />
              <stop offset="100%" stopColor="#73a2d1" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L2400,0 L2400,92 C2200,170 2000,24 1800,98 C1600,172 1400,24 1200,98 C1000,172 800,24 600,98 C400,172 200,24 0,98 Z"
            fill="#ffffff"
          />
          <path
            d="M0,98 C200,24 400,172 600,98 C800,24 1000,172 1200,98 C1400,24 1600,172 1800,98 C2000,24 2200,170 2400,92"
            fill="none"
            stroke="url(#welcome-wave-caustic-rim)"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.92"
          />
        </svg>
      </div>
    </div>
  );
}

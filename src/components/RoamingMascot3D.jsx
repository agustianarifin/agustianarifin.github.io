import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createWispyMascotScene } from '../lib/wispyMascot3D';

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Picks a playful random destination inside the #home stage while nudging
 * away from camping directly on top of the dead-center AGUSTIAN ARIFIN wordmark.
 */
function pickPlayfulWaypoint(stageW, stageH, boxW, boxH, curX, curY) {
  const padX = Math.max(18, Math.min(44, stageW * 0.04));
  const minX = padX;
  const maxX = Math.max(minX + 10, stageW - boxW - padX);
  const minY = Math.min(stageH - boxH - 28, stageW < 640 ? 84 : 96);
  const maxY = Math.max(minY + 10, stageH - boxH - 28);

  const centerX = (stageW - boxW) * 0.5;
  const centerY = (stageH - boxH) * 0.5;
  const titleHalfW = Math.min(stageW * 0.38, 360);
  const titleHalfH = stageW < 768 ? 108 : 72;

  for (let attempt = 0; attempt < 10; attempt += 1) {
    let tx = randRange(minX, maxX);
    let ty = randRange(minY, maxY);

    // Avoid resting directly over the center title band
    if (
      Math.abs(tx - centerX) < titleHalfW &&
      Math.abs(ty - centerY) < titleHalfH
    ) {
      const goLower =
        ty >= centerY
          ? centerY + titleHalfH + randRange(12, 56) <= maxY
          : centerY - titleHalfH - randRange(12, 56) < minY;
      ty = goLower
        ? Math.min(maxY, centerY + titleHalfH + randRange(12, 64))
        : Math.max(minY, centerY - titleHalfH - randRange(12, 54));
    }

    const dist = Math.hypot(tx - curX, ty - curY);
    if (dist > Math.min(180, stageW * 0.24) || attempt === 9) {
      return { x: tx, y: ty };
    }
  }

  return { x: minX + (maxX - minX) * 0.72, y: Math.min(maxY, centerY + 115) };
}

/**
 * Playful 3D Wispy Silk companion roaming randomly across #home using
 * tiny buoyant parabolic hops, ground-anchored shadow scaling, 360° eye
 * tracking, and hover bubble enveloping.
 */
export default function RoamingMascot3D({
  stageRef,
  theme = 'light',
  isActive = true,
  reducedMotion = false,
}) {
  const walkerRef = useRef(null);
  const canvasMountRef = useRef(null);
  const isActiveRef = useRef(isActive);
  const reducedRef = useRef(reducedMotion);
  const themeRef = useRef(theme);
  const moodRef = useRef('tsundere');
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const shadowMatRef = useRef(null);
  const [moodUi, setMoodUi] = useState('tsundere');

  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    themeRef.current = theme;
    if (shadowMatRef.current) {
      shadowMatRef.current.color.set(theme === 'dark' ? '#040812' : '#9eb3d6');
      shadowMatRef.current.opacity = theme === 'dark' ? 0.36 : 0.24;
    }
  }, [theme]);

  useEffect(() => {
    const stageEl = stageRef?.current;
    const walkerEl = walkerRef.current;
    const container = canvasMountRef.current;
    if (!stageEl || !walkerEl || !container) return undefined;

    const sceneRig = createWispyMascotScene({
      container,
      width: 184,
      height: 176,
      shells: 40,
      cameraPos: [0, 0.24, 6.2],
      cameraLookAt: [0, 0.16, 0],
      shadowY: -1.32,
      shadowColor: themeRef.current === 'dark' ? '#040812' : '#9eb3d6',
      shadowOpacity: themeRef.current === 'dark' ? 0.36 : 0.24,
    });
    if (!sceneRig) return undefined;

    shadowMatRef.current = sceneRig.shadowMat;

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

    const setMood = (next) => {
      if (moodRef.current !== next) {
        moodRef.current = next;
        setMoodUi(next);
      }
    };

    const getMetrics = () => {
      const sRect = stageEl.getBoundingClientRect();
      const wRect = walkerEl.getBoundingClientRect();
      return {
        stageW: Math.max(320, sRect.width),
        stageH: Math.max(460, sRect.height),
        boxW: wRect.width || 156,
        boxH: wRect.height || 148,
      };
    };

    const initMetrics = getMetrics();
    const initialX = Math.max(
      20,
      Math.min(
        initMetrics.stageW - initMetrics.boxW - 24,
        initMetrics.stageW * 0.72 - initMetrics.boxW * 0.5
      )
    );
    const initialY = Math.max(
      96,
      Math.min(
        initMetrics.stageH - initMetrics.boxH - 32,
        initMetrics.stageH * 0.68 - initMetrics.boxH * 0.5
      )
    );

    const pos = { x: initialX, y: initialY };
    walkerEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;

    const cursorClient = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5,
    };

    // Locomotion state: 'idle' | 'hop' | 'land'
    const walk = {
      phase: 'idle',
      timer: 0.45,
      targetX: initialX,
      targetY: initialY,
      hopStartX: initialX,
      hopStartY: initialY,
      hopEndX: initialX,
      hopEndY: initialY,
      hopElapsed: 0,
      hopDuration: 0.38,
      hopHeight: 0.52,
      dirX: 1,
      happyHopActive: false,
      idleHappyCooldown: randRange(2.8, 5.4),
    };

    const startNextMiniHop = () => {
      const dx = walk.targetX - pos.x;
      const dy = walk.targetY - pos.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 14) {
        walk.phase = 'idle';
        walk.timer = randRange(0.75, 1.75);
        walk.happyHopActive = false;
        if (!isHoveredRef.current) setMood('tsundere');
        return;
      }

      const stepSize = Math.min(dist, randRange(44, 72));
      const nx = dx / dist;
      const ny = dy / dist;

      walk.phase = 'hop';
      walk.hopStartX = pos.x;
      walk.hopStartY = pos.y;
      walk.hopEndX = pos.x + nx * stepSize;
      walk.hopEndY = pos.y + ny * stepSize;
      walk.hopElapsed = 0;
      walk.hopDuration = randRange(0.32, 0.42);
      walk.hopHeight = randRange(0.38, 0.62);
      walk.dirX = nx >= 0 ? 1 : -1;
    };

    const handlePointerMove = (event) => {
      cursorClient.x = event.clientX;
      cursorClient.y = event.clientY;

      if (!isVisibleRef.current || !isActiveRef.current) return;
      const rect = walkerEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5 + 6;
      const localDx = (event.clientX - cx) / (rect.width * 0.44);
      const localDy = (event.clientY - cy) / (rect.height * 0.44);
      const threshold = isHoveredRef.current ? 0.92 : 0.84;
      const over = Math.hypot(localDx, localDy) < threshold;

      if (over !== isHoveredRef.current) {
        isHoveredRef.current = over;
        if (over) {
          setMood('shy');
        } else {
          setMood('tsundere');
          walk.phase = 'idle';
          walk.timer = 0.32;
        }
      }
    };

    const handleResize = () => {
      const m = getMetrics();
      const minY = m.stageW < 640 ? 84 : 96;
      pos.x = THREE.MathUtils.clamp(pos.x, 18, Math.max(20, m.stageW - m.boxW - 18));
      pos.y = THREE.MathUtils.clamp(pos.y, minY, Math.max(minY + 10, m.stageH - m.boxH - 24));
      walkerEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(stageEl);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    let elapsed = 0;
    let shyBlend = 0;
    let happyBlend = 0;
    let currentHopY = 0;
    let squashPulse = 0;
    let last = performance.now();
    let rafId = 0;

    renderer.render(scene, camera);

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Pause GPU rendering completely while Welcome Curtain is open or #home is scrolled out of view
      if (!isActiveRef.current || !isVisibleRef.current) return;

      if (reducedRef.current) {
        mascotRoot.position.set(0, 0, 0);
        mascotRoot.rotation.set(0, 0, 0);
        mascotRoot.scale.set(1, 1, 1);
        shadowDisc.scale.setScalar(1);
        tsundereEyesGroup.visible = moodRef.current === 'tsundere';
        shyEyesGroup.visible = moodRef.current === 'shy';
        happyEyesGroup.visible = moodRef.current === 'happy';
        renderer.render(scene, camera);
        return;
      }

      elapsed += dt;
      sharedTimeUniform.value = elapsed;

      let targetHopY = 0;
      let hopTiltZ = 0;
      let hopFaceYaw = 0;
      let stretchY = 0;

      if (isHoveredRef.current) {
        // Freeze position softly on ground while enveloped by the soap bubble
        targetHopY = 0;
        squashPulse *= Math.max(0, 1 - dt * 10);
      } else if (walk.phase === 'idle') {
        walk.timer -= dt;
        walk.idleHappyCooldown -= dt;
        squashPulse *= Math.max(0, 1 - dt * 10);

        if (walk.timer <= 0) {
          const m = getMetrics();
          const nextWp = pickPlayfulWaypoint(
            m.stageW,
            m.stageH,
            m.boxW,
            m.boxH,
            pos.x,
            pos.y
          );
          walk.targetX = nextWp.x;
          walk.targetY = nextWp.y;
          // Occasionally burst into cheerful "^ ^" eyes while hopping!
          if (walk.idleHappyCooldown <= 0) {
            walk.happyHopActive = true;
            walk.idleHappyCooldown = randRange(4.0, 7.5);
            setMood('happy');
          } else {
            walk.happyHopActive = false;
            setMood('tsundere');
          }
          startNextMiniHop();
        }
      } else if (walk.phase === 'hop') {
        walk.hopElapsed += dt;
        const p = Math.min(1, walk.hopElapsed / walk.hopDuration);
        // Smooth horizontal glide across the mini-hop arc
        const easeHoriz = p * p * (3 - 2 * p);
        pos.x = THREE.MathUtils.lerp(walk.hopStartX, walk.hopEndX, easeHoriz);
        pos.y = THREE.MathUtils.lerp(walk.hopStartY, walk.hopEndY, easeHoriz);
        walkerEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;

        // Clean parabolic bounce arc
        const arc = Math.sin(Math.PI * p);
        targetHopY = arc * walk.hopHeight;
        hopTiltZ = -walk.dirX * arc * 0.14;
        hopFaceYaw = walk.dirX * 0.24;

        // Playful cartoon launch/air/landing squash-and-stretch
        if (p < 0.16) {
          stretchY = -0.08 * (1 - p / 0.16);
        } else if (p > 0.84) {
          stretchY = -0.09 * ((p - 0.84) / 0.16);
        } else {
          stretchY = 0.065 * arc;
        }

        if (p >= 1) {
          walk.phase = 'land';
          walk.timer = randRange(0.06, 0.12);
          squashPulse = 1.0;
        }
      } else if (walk.phase === 'land') {
        walk.timer -= dt;
        squashPulse *= Math.max(0, 1 - dt * 14);
        stretchY = -0.075 * squashPulse;
        hopFaceYaw = walk.dirX * 0.18;
        if (walk.timer <= 0) {
          startNextMiniHop();
        }
      }

      const mood = moodRef.current;
      const targetShy = mood === 'shy' ? 1 : 0;
      const targetHappy = mood === 'happy' ? 1 : 0;
      shyBlend += (targetShy - shyBlend) * Math.min(1, dt * 11);
      happyBlend += (targetHappy - happyBlend) * Math.min(1, dt * 11);

      currentHopY += (targetHopY - currentHopY) * Math.min(1, dt * 20);
      const idleFloat =
        walk.phase === 'idle' && !isHoveredRef.current
          ? Math.sin(elapsed * 2.3) * 0.045
          : 0;
      const shyTuckY = -0.06 * shyBlend;

      mascotRoot.position.y = currentHopY + idleFloat + shyTuckY;
      mascotRoot.position.z += (-0.1 * shyBlend - mascotRoot.position.z) * 0.12;

      const breathe = Math.sin(elapsed * 2.3) * 0.014;
      const sx = 1 + breathe - stretchY * 0.65 - shyBlend * 0.025;
      const sy = 1 - breathe + stretchY - shyBlend * 0.04;
      const sz = 1 + breathe * 0.5 - stretchY * 0.45 - shyBlend * 0.02;
      mascotRoot.scale.set(sx, sy, sz);

      // Cursor tracking relative to mascot's live roaming position
      const wRect = walkerEl.getBoundingClientRect();
      const cx = wRect.left + wRect.width * 0.5;
      const cy = wRect.top + wRect.height * 0.5;
      const normX = THREE.MathUtils.clamp(
        (cursorClient.x - cx) / Math.max(200, window.innerWidth * 0.36),
        -1,
        1
      );
      const normY = THREE.MathUtils.clamp(
        -(cursorClient.y - cy) / Math.max(200, window.innerHeight * 0.36),
        -1,
        1
      );

      const bodyRotY = THREE.MathUtils.clamp(
        normX * 0.11 + hopFaceYaw * 0.42 * (1 - shyBlend),
        -0.15,
        0.15
      );
      const bodyRotX = THREE.MathUtils.clamp(-normY * 0.09, -0.11, 0.11);
      mascotRoot.rotation.y += (bodyRotY - mascotRoot.rotation.y) * 0.12;
      mascotRoot.rotation.x += (bodyRotX - mascotRoot.rotation.x) * 0.1;
      mascotRoot.rotation.z +=
        (hopTiltZ * (1 - shyBlend) - mascotRoot.rotation.z) * 0.18;

      // Grounded shadow dynamically contracts & softens as the mascot hops upward
      const heightRatio = Math.max(0, mascotRoot.position.y) / 0.72;
      shadowDisc.scale.setScalar(
        THREE.MathUtils.clamp(1 - heightRatio * 0.44 - shyBlend * 0.04, 0.48, 1.05)
      );

      // 360° orbital eye tracking kept front-facing enough so both eyes always read clearly
      const eyeTargetYaw = THREE.MathUtils.clamp(
        normX * 0.19 + hopFaceYaw * 0.25,
        -0.23,
        0.23
      );
      const eyeTargetPitch = THREE.MathUtils.clamp(-normY * 0.18, -0.2, 0.2);
      eyesOrbitalPivot.rotation.y +=
        (eyeTargetYaw - eyesOrbitalPivot.rotation.y) * 0.16;
      eyesOrbitalPivot.rotation.x +=
        (eyeTargetPitch - eyesOrbitalPivot.rotation.x) * 0.16;
      sharedEyeLookUniform.value.set(
        eyesOrbitalPivot.rotation.y,
        eyesOrbitalPivot.rotation.x
      );

      const showShy = shyBlend > 0.42;
      const showHappy = happyBlend > 0.42 && !showShy;
      tsundereEyesGroup.visible = !showShy && !showHappy;
      shyEyesGroup.visible = showShy;
      happyEyesGroup.visible = showHappy;

      if (tsundereEyesGroup.visible) {
        const blinkCycle = elapsed % 4.1;
        const isBlinking = blinkCycle > 3.96;
        const targetEyeScaleY = isBlinking ? 0.08 : 1.04;
        tsundereEyes.forEach(({ eyeMesh }) => {
          eyeMesh.scale.y += (targetEyeScaleY - eyeMesh.scale.y) * 0.32;
        });
      }

      if (shyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((shyBlend - 0.42) / 0.58, 0.25, 1);
        shyEyes.forEach((flatGroup) => flatGroup.scale.setScalar(pop));
      }

      if (happyEyesGroup.visible) {
        const pop = THREE.MathUtils.clamp((happyBlend - 0.42) / 0.58, 0.25, 1);
        happyEyes.forEach((hGroup) => hGroup.scale.setScalar(pop));
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      shadowMatRef.current = null;
      dispose();
    };
  }, [stageRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      <div
        ref={walkerRef}
        data-testid="home-roaming-mascot"
        data-bubble-envelop="mascot"
        data-bubble-scale="0.72"
        data-bubble-offset-y="8"
        data-mood={moodUi}
        className="pointer-events-auto absolute top-0 left-0 h-[136px] w-[144px] will-change-transform sm:h-[158px] sm:w-[166px]"
      >
        <div ref={canvasMountRef} className="h-full w-full" />
      </div>
    </div>
  );
}

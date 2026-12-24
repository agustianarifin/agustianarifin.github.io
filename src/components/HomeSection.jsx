import React, { useRef } from 'react';
import RoamingMascot3D from './RoamingMascot3D';

/**
 * Full-viewport #home Hero section:
 * - Monumental Inter display wordmark "AGUSTIAN ARIFIN" mathematically centered
 *   horizontally and vertically with zero clutter pushing it off center
 * - Playful 3D Wispy Silk mascot hopping randomly around the stage
 */
export default function HomeSection({
  theme = 'light',
  isMascotActive = true,
  reducedMotion = false,
}) {
  const stageRef = useRef(null);

  return (
    <section
      id="home"
      ref={stageRef}
      data-testid="home-section"
      aria-labelledby="heading-home"
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-6"
    >
      <h1
        id="heading-home"
        data-testid="home-hero-name"
        className="font-hero intro-step relative z-10 flex flex-col items-center gap-[0.14em] text-center text-[clamp(4.15rem,18.5vw,6.25rem)] leading-[0.88] font-bold tracking-[-0.015em] text-[var(--text-primary)] uppercase select-text md:flex-row md:gap-[0.24em] md:text-[clamp(4.5rem,10.5vw,9.25rem)] md:leading-[0.92]"
        style={{ '--intro-delay': '60ms' }}
      >
        <span className="block">AGUSTIAN</span>
        <span className="sr-only"> </span>
        <span className="block">ARIFIN</span>
      </h1>

      <RoamingMascot3D
        stageRef={stageRef}
        theme={theme}
        isActive={isMascotActive}
        reducedMotion={reducedMotion}
      />
    </section>
  );
}

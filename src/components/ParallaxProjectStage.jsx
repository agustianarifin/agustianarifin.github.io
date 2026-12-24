import React, { useRef } from 'react';

/**
 * Full-width layered showcase banner for featured projects.
 * Combines:
 * - Background studio architectural backdrop (GSAP vertical scroll parallax)
 * - Floating foreground project preview (counter-scroll parallax + smooth 3D pointer tilt)
 * - Subtle pointer-tracking specular sheen
 * Respects prefers-reduced-motion cleanly.
 */
export default function ParallaxProjectStage({
  project,
  index,
  reducedMotion,
  onSelect,
}) {
  const frameRef = useRef(null);
  const mockupRef = useRef(null);
  const backdropTiltRef = useRef(null);
  const glareRef = useRef(null);

  const handlePointerMove = (event) => {
    if (reducedMotion || !frameRef.current || !mockupRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const nx = (px - 0.5) * 2; // -1 to 1
    const ny = (py - 0.5) * 2; // -1 to 1

    const rotY = nx * 7.5;
    const rotX = -ny * 6.5;

    mockupRef.current.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${(nx * 8).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 14px) scale(1.02)`;

    if (backdropTiltRef.current) {
      backdropTiltRef.current.style.transform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0) scale(1.05)`;
    }

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.32), transparent 70%)`;
    }
  };

  const handlePointerLeave = () => {
    if (mockupRef.current) {
      mockupRef.current.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1)';
    }
    if (backdropTiltRef.current) {
      backdropTiltRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={(event) => onSelect(project, event)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Inspeksi arsitektur dan kode ${project.title}`}
      className="project-parallax-frame group/stage relative flex h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[var(--bg-stage)] p-5 text-left sm:h-64 sm:p-7"
    >
      {/* Layer 1: Architectural Studio Backdrop with deep vertical scroll parallax + opposite pointer shift */}
      {project.stageImage ? (
        <div
          ref={backdropTiltRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        >
          <img
            src={project.stageImage}
            alt=""
            width="960"
            height="540"
            fetchpriority={index === 0 ? 'high' : undefined}
            className="project-stage-parallax h-full w-full scale-115 object-cover opacity-85 will-change-transform"
          />
        </div>
      ) : null}

      {/* Soft depth vignette for crisp separation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-[#0f172a]/12"
      />

      {/* Pointer specular glare */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />

      {/* Top subtle metadata strip */}
      <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
        <span className="font-mono-code rounded-md bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#0f172a] uppercase shadow-2xs backdrop-blur-xs">
          {project.category}
        </span>
        <span className="font-mono-code rounded-md bg-[#0f172a]/82 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
          {project.year}
        </span>
      </div>

      {/* Layer 2: Floating Foreground Diagram with counter-scroll parallax + interactive 3D tilt */}
      <div className="project-diagram-parallax relative z-10 flex w-full max-w-[360px] items-center justify-center will-change-transform sm:max-w-[390px]">
        <div
          ref={mockupRef}
          className="w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width="800"
            height="520"
            fetchpriority={index === 0 ? 'high' : undefined}
            className="h-auto max-h-[178px] w-full rounded-xl border border-white/40 bg-[#0d0d11] object-cover shadow-[0_24px_48px_-14px_rgba(15,23,42,0.55)] sm:max-h-[195px]"
          />
        </div>
      </div>
    </button>
  );
}

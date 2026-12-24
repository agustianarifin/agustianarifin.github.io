import React, { useEffect, useRef } from 'react';

const DEFAULT_MOOD = {
  spotlightRgb: '29, 78, 216',
  washRgb: '29, 78, 216',
  washAlpha: 0.09,
  accentHex: '#1d4ed8',
};

export default function CursorSpotlight({
  reducedMotion,
  mood = DEFAULT_MOOD,
  isDark = false,
}) {
  const spotlightRef = useRef(null);
  const posRef = useRef({ x: 500, y: 300 });
  const rgbRef = useRef(mood.spotlightRgb);

  useEffect(() => {
    rgbRef.current = mood.spotlightRgb;
    if (spotlightRef.current && !reducedMotion) {
      spotlightRef.current.style.background = `radial-gradient(560px circle at ${posRef.current.x}px ${posRef.current.y}px, rgba(${rgbRef.current}, 0.12), transparent 76%)`;
    }
  }, [mood.spotlightRgb, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const updateSpotlight = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(${rgbRef.current}, 0.12), transparent 76%)`;
    };

    window.addEventListener('pointermove', updateSpotlight, { passive: true });
    return () => window.removeEventListener('pointermove', updateSpotlight);
  }, [reducedMotion]);

  return (
    <>
      {/* Layer 1: Clean Diffused Corner Ambient Light (crisp, airy, zero muddiness) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="bg-light-top absolute -top-[18%] -left-[12%] h-[72vh] w-[72vw] rounded-full transition-[background] duration-700 ease-out will-change-transform"
          style={{
            background: `radial-gradient(circle, rgba(${mood.washRgb}, ${(mood.washAlpha * 1.25).toFixed(3)}) 0%, rgba(${mood.washRgb}, 0.02) 45%, transparent 70%)`,
          }}
        />
        <div
          className="bg-light-bottom absolute -right-[14%] -bottom-[18%] h-[68vh] w-[68vw] rounded-full transition-[background] duration-700 ease-out will-change-transform"
          style={{
            background: `radial-gradient(circle, rgba(${mood.washRgb}, ${(mood.washAlpha * 1.05).toFixed(3)}) 0%, rgba(${mood.washRgb}, 0.015) 45%, transparent 70%)`,
          }}
        />
      </div>

      {/* Layer 2: Dual-Depth Crisp Vector GIS Topographic Contours (100% sharp at all DPIs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {/* Deep Elevation Contours (slow parallax) */}
        <svg
          viewBox="0 0 1440 1100"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="bg-topo-deep absolute -top-[8%] left-0 h-[122%] w-full transition-colors duration-700 will-change-transform"
          style={{ color: mood.accentHex }}
        >
          <g
            stroke="currentColor"
            strokeWidth="1.05"
            opacity={isDark ? '0.16' : '0.11'}
          >
            <path d="M-120 260 C 120 120, 340 80, 560 190 C 780 300, 940 240, 1180 120 C 1340 40, 1480 60, 1580 140" />
            <path d="M-120 330 C 140 190, 360 155, 580 265 C 800 375, 970 315, 1210 195 C 1360 120, 1490 135, 1580 215" />
            <path d="M-120 405 C 165 270, 390 235, 610 345 C 825 450, 1005 395, 1240 275 C 1385 200, 1500 220, 1580 295" />
            <path d="M-120 790 C 150 670, 410 720, 660 830 C 900 935, 1160 860, 1580 670" />
            <path d="M-120 865 C 175 750, 435 800, 685 905 C 930 1010, 1190 935, 1580 755" />
            <path d="M-120 945 C 205 835, 465 885, 715 985 C 960 1085, 1220 1010, 1580 845" />
          </g>
        </svg>

        {/* Near Elevation Rings & Precision Coordinate Crosshairs (faster parallax) */}
        <svg
          viewBox="0 0 1440 1100"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="bg-topo-near absolute -top-[10%] left-0 h-[128%] w-full transition-colors duration-700 will-change-transform"
          style={{ color: mood.accentHex }}
        >
          <g
            stroke="currentColor"
            strokeWidth="1"
            opacity={isDark ? '0.2' : '0.14'}
          >
            {/* Upper-left topographic ridge loops */}
            <path d="M-40 120 C 90 30, 260 40, 320 135 C 380 230, 250 320, 110 300 C -20 280, -110 190, -40 120 Z" />
            <path d="M15 145 C 110 80, 225 90, 265 155 C 305 220, 215 275, 115 260 C 25 245, -35 185, 15 145 Z" />

            {/* Lower-right topographic ridge loops */}
            <path d="M1080 680 C 1220 570, 1410 595, 1480 715 C 1550 835, 1390 960, 1210 930 C 1030 900, 960 775, 1080 680 Z" />
            <path d="M1145 720 C 1245 645, 1375 660, 1425 745 C 1475 830, 1360 910, 1235 888 C 1110 866, 1065 782, 1145 720 Z" />
          </g>

          {/* Subtle GIS Coordinate Crosshair Markers */}
          <g
            stroke="currentColor"
            strokeWidth="1.2"
            opacity={isDark ? '0.32' : '0.22'}
          >
            <path d="M210 192 v12 M204 198 h12" />
            <path d="M1260 792 v12 M1254 798 h12" />
            <path d="M620 492 v10 M615 497 h10" />
            <circle cx="210" cy="198" r="2.2" fill="currentColor" stroke="none" />
            <circle cx="1260" cy="798" r="2.2" fill="currentColor" stroke="none" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Interactive Pointer Spotlight */}
      {!reducedMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
          style={{
            background: `radial-gradient(560px circle at 500px 300px, rgba(${mood.spotlightRgb}, 0.12), transparent 76%)`,
          }}
        />
      )}
    </>
  );
}

import React, { useEffect, useRef } from 'react';

export default function CursorSpotlight({ reducedMotion }) {
  const spotlightRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    // Mutate style directly on the DOM node to avoid React re-renders on pointermove.
    const updateSpotlight = (e) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    };

    window.addEventListener('pointermove', updateSpotlight, { passive: true });
    return () => window.removeEventListener('pointermove', updateSpotlight);
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition duration-300"
      style={{
        background:
          'radial-gradient(600px circle at 500px 300px, rgba(29, 78, 216, 0.15), transparent 80%)',
      }}
    />
  );
}

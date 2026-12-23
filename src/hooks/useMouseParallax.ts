import { useEffect, useState } from 'react';

interface ParallaxOffset {
  x: number;
  y: number;
}

/**
 * Tracks normalized desktop cursor coordinates (-1 to 1) for subtle parallax.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function useMouseParallax(): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setOffset({ x: targetX, y: targetY });
          rafId = 0;
        });
      }
    };

    const handleMouseLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return offset;
}

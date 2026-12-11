import { useEffect, useRef } from 'react';

export default function useCardFan() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      grid.style.setProperty('--fan', '0');
      return;
    }

    let frame = null;

    const update = () => {
      frame = null;
      const { top } = grid.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;
      const start = viewportHeight * 0.92;
      const end = viewportHeight * 0.34;
      const progress = Math.max(0, Math.min(1, (top - end) / (start - end)));
      const eased = progress * progress * (3 - 2 * progress);
      grid.style.setProperty('--fan', eased.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return gridRef;
}

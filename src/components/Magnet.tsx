import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface MagnetProps {
  children: ReactNode;
  className?: string;
  /** Extra distance (px) beyond the element's edge where the magnet engages. */
  padding?: number;
  /** Larger values mean a subtler pull toward the cursor. */
  strength?: number;
}

export default function Magnet({
  children,
  className = '',
  padding = 80,
  strength = 4,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let active = false;
    let lastEvent: PointerEvent | null = null;

    const settle = () => {
      if (!active) return;
      active = false;
      el.style.transition = 'transform 0.6s ease-in-out';
      el.style.transform = 'translate3d(0, 0, 0)';
    };

    const apply = () => {
      raf = 0;
      if (!lastEvent) {
        settle();
        return;
      }
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = lastEvent.clientX - cx;
      const dy = lastEvent.clientY - cy;
      const inside =
        Math.abs(dx) <= rect.width / 2 + padding &&
        Math.abs(dy) <= rect.height / 2 + padding;

      if (!inside) {
        settle();
        return;
      }

      if (!active) {
        active = true;
        el.style.transition = 'transform 0.3s ease-out';
      }
      el.style.transform = `translate3d(${dx / strength}px, ${dy / strength}px, 0)`;
    };

    const onMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!raf) raf = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      lastEvent = null;
      settle();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [padding, strength]);

  return (
    <div
      ref={ref}
      className={`inline-block will-change-transform ${className}`}
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      {children}
    </div>
  );
}

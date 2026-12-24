import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY, visible: true });
      });
    };
    const handleLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-0 hidden h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 md:block"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        opacity: pos.visible ? 1 : 0,
        background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)',
      }}
    />
  );
}

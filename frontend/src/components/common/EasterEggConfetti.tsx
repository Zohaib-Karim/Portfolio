import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useToast } from '@/components/common/Toast';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  shape: 'rect' | 'circle' | 'bar';
}

const CHART_COLORS = ['#22D3EE', '#8B5CF6', '#0891B2', '#D0BCFF', '#FFB13B'];
const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function EasterEggConfetti() {
  const prefersReducedMotion = useReducedMotion();
  const { showToast } = useToast();
  const [burstKey, setBurstKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wordBufferRef = useRef('');
  const konamiIndexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isEditable) return;

      // Check Konami code
      const expectedKonami = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (e.key === expectedKonami || e.key.toLowerCase() === expectedKonami) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0;
          setBurstKey((k) => k + 1);
          showToast('Konami unlocked! Telemetry confetti deployed.', 'info');
          return;
        }
      } else {
        konamiIndexRef.current = e.key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }

      // Check typing "data"
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        wordBufferRef.current = (wordBufferRef.current + e.key.toLowerCase()).slice(-4);
        if (wordBufferRef.current === 'data') {
          wordBufferRef.current = '';
          setBurstKey((k) => k + 1);
          showToast('Data mode activated! Easter egg unlocked.', 'info');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showToast]);

  useEffect(() => {
    if (burstKey === 0 || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = Array.from({ length: 48 }, (_, i) => {
      const originX = canvas.width * (0.25 + Math.random() * 0.5);
      const originY = canvas.height * 0.28;
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4 + Math.random() * 7;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 5 + Math.random() * 5,
        color: CHART_COLORS[i % CHART_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.18,
        shape: i % 3 === 0 ? 'circle' : i % 3 === 1 ? 'bar' : 'rect',
      };
    });

    let rafId = 0;
    const start = performance.now();
    const duration = 1900;

    const render = (now: number) => {
      const elapsed = now - start;
      if (elapsed > duration) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alpha = Math.max(0, 1 - elapsed / duration);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rotation += p.vr;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'bar') {
          ctx.fillRect(-p.size * 0.25, -p.size, p.size * 0.5, p.size * 1.6);
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [burstKey, prefersReducedMotion]);

  if (burstKey === 0 || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80]"
    />
  );
}

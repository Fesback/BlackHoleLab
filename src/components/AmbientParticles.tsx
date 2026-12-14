import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  parallaxFactor: number;
  rgb: string;
}

const PALETTE_RGB = [
  '240, 238, 233', // #F0EEE9 primary ivory
  '166, 175, 188', // #A6AFBC secondary slate
  '130, 159, 203', // #829FCB desaturated blue
  '118, 201, 197', // #76C9C5 muted cyan (rare)
  '213, 163, 108', // #D5A36C soft amber (rare)
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const AmbientParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles: Particle[] = [];
    let animId = 0;
    let isHidden = document.hidden;
    let scrollY = window.scrollY;

    const buildParticles = (w: number) => {
      const isMobile = w < 768;
      const count = isMobile ? 28 : w >= 1440 ? 68 : 48;
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const u1 = seededRandom(i * 3 + 1);
        const u2 = seededRandom(i * 3 + 2);
        const u3 = seededRandom(i * 3 + 3);
        const u4 = seededRandom(i * 5 + 7);
        const u5 = seededRandom(i * 7 + 11);

        // Assign 3 quiet depth layers
        const layer = i % 3; // 0: far, 1: mid, 2: near
        const radius =
          layer === 0
            ? 0.55 + u3 * 0.35
            : layer === 1
              ? 0.8 + u3 * 0.45
              : 1.05 + u3 * 0.55;

        const baseAlpha =
          layer === 0
            ? 0.06 + u4 * 0.07
            : layer === 1
              ? 0.09 + u4 * 0.11
              : 0.11 + u4 * 0.13;

        const parallaxFactor =
          layer === 0 ? 0.04 : layer === 1 ? 0.09 : 0.15;

        const speedScale = layer === 0 ? 3.5 : layer === 1 ? 6 : 9;
        const angle = u5 * Math.PI * 2;

        // Keep 82% neutral/cool slate, 18% restrained cyan/amber
        let rgb = PALETTE_RGB[0];
        if (u4 < 0.38) rgb = PALETTE_RGB[1];
        else if (u4 < 0.78) rgb = PALETTE_RGB[2];
        else if (u4 < 0.9) rgb = PALETTE_RGB[3];
        else rgb = PALETTE_RGB[4];

        list.push({
          x: u1 * width,
          y: u2 * height,
          vx: Math.cos(angle) * speedScale,
          vy: Math.sin(angle) * speedScale * 0.7 - 1.2,
          radius,
          baseAlpha,
          twinklePhase: u5 * Math.PI * 2,
          twinkleSpeed: 0.35 + u3 * 0.55,
          parallaxFactor,
          rgb,
        });
      }

      return list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      particles = buildParticles(width);
    };

    const renderFrame = (dt: number, elapsedSec: number) => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.x < -8) p.x = width + 8;
          else if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height + 8;
          else if (p.y > height + 8) p.y = -8;
        }

        // Apply subtle vertical parallax wrapped cleanly within viewport
        const parallaxOffset = (scrollY * p.parallaxFactor) % (height + 16);
        let drawY = p.y - parallaxOffset;
        if (drawY < -8) drawY += height + 16;
        if (drawY > height + 8) drawY -= height + 16;

        const modulation = prefersReducedMotion
          ? 1
          : 0.8 + 0.2 * Math.sin(elapsedSec * p.twinkleSpeed + p.twinklePhase);
        const alpha = p.baseAlpha * modulation;

        ctx.fillStyle = `rgba(${p.rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, drawY, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    resize();

    if (prefersReducedMotion) {
      renderFrame(0, 0);
      window.addEventListener('resize', resize);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let lastTs = performance.now();
    const startTs = lastTs;

    const tick = (now: number) => {
      if (!isHidden) {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        const elapsed = (now - startTs) / 1000;
        renderFrame(dt, elapsed);
      }
      lastTs = now;
      animId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden) lastTs = performance.now();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-0"
    />
  );
};

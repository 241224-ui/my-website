import { useEffect, useRef } from 'react';
import { BurstKind, CelebrationBurstDetail } from '../types';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  warm: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'dot' | 'confetti' | 'heart' | 'petal' | 'star';
  rotation: number;
  vRot: number;
  gravity: number;
}

interface StarfieldCanvasProps {
  intenseFinale?: boolean;
}

export function triggerCelebrationBurst(kind: BurstKind, x?: number, y?: number) {
  window.dispatchEvent(
    new CustomEvent<CelebrationBurstDetail>('celebration-burst', {
      detail: { kind, x, y },
    })
  );
}

const GOLD_PALETTE = ['#F7E4B2', '#D4AF37', '#E6C982', '#FFF4D6'];
const ROSE_GOLD_PALETTE = ['#E2A8B4', '#F3C6CF', '#D4AF37', '#F7E4B2', '#C47D8E'];

export function StarfieldCanvas({ intenseFinale = false }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const finaleRef = useRef(intenseFinale);
  finaleRef.current = intenseFinale;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = () => width < 768;

    let stars: Star[] = [];
    const particles: Particle[] = [];
    const MAX_PARTICLES = isMobile() ? 160 : 280;

    const initStars = () => {
      const count = isMobile() ? 65 : 130;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.55 + 0.4,
        baseAlpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.018 + 0.006,
        warm: Math.random() > 0.25,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    resize();
    window.addEventListener('resize', resize);

    const pushParticle = (p: Particle) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      particles.push(p);
    };

    const spawnBurst = (kind: BurstKind, originX?: number, originY?: number) => {
      if (prefersReducedMotion) return;
      const cx = originX ?? width * 0.5;
      const cy = originY ?? height * 0.42;

      if (kind === 'golden-explosion') {
        const count = isMobile() ? 60 : 105;
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 6.5 + 1.5;
          pushParticle({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.2,
            size: Math.random() * 3.5 + 1.8,
            alpha: 1,
            decay: Math.random() * 0.012 + 0.008,
            color: GOLD_PALETTE[i % GOLD_PALETTE.length],
            shape: i % 5 === 0 ? 'star' : 'dot',
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.08,
            gravity: 0.045,
          });
        }
      } else if (kind === 'fireworks' || kind === 'finale') {
        const bursts = kind === 'finale' ? (isMobile() ? 3 : 5) : 3;
        for (let b = 0; b < bursts; b += 1) {
          const bx = width * (0.2 + Math.random() * 0.6);
          const by = height * (0.18 + Math.random() * 0.35);
          const perBurst = isMobile() ? 28 : 42;
          for (let i = 0; i < perBurst; i += 1) {
            const angle = (Math.PI * 2 * i) / perBurst + (Math.random() - 0.5) * 0.2;
            const speed = Math.random() * 4.8 + 1.4;
            pushParticle({
              x: bx,
              y: by,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              size: Math.random() * 3.2 + 1.5,
              alpha: 1,
              decay: Math.random() * 0.012 + 0.01,
              color: ROSE_GOLD_PALETTE[i % ROSE_GOLD_PALETTE.length],
              shape: i % 4 === 0 ? 'star' : 'dot',
              rotation: 0,
              vRot: 0.04,
              gravity: 0.055,
            });
          }
        }
        // Plus gentle falling confetti & hearts
        const confettiCount = isMobile() ? 28 : 55;
        for (let i = 0; i < confettiCount; i += 1) {
          pushParticle({
            x: Math.random() * width,
            y: -20 - Math.random() * 120,
            vx: (Math.random() - 0.5) * 2.2,
            vy: Math.random() * 2.4 + 1.4,
            size: Math.random() * 6 + 4,
            alpha: 0.92,
            decay: 0.0038,
            color: ROSE_GOLD_PALETTE[i % ROSE_GOLD_PALETTE.length],
            shape: i % 4 === 0 ? 'heart' : i % 3 === 0 ? 'petal' : 'confetti',
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.09,
            gravity: 0.015,
          });
        }
      } else if (kind === 'hearts-petals' || kind === 'confetti') {
        const count = isMobile() ? 24 : 42;
        for (let i = 0; i < count; i += 1) {
          pushParticle({
            x: cx + (Math.random() - 0.5) * 160,
            y: cy + (Math.random() - 0.5) * 40,
            vx: (Math.random() - 0.5) * 3.2,
            vy: -Math.random() * 3.8 - 1.2,
            size: Math.random() * 7 + 5,
            alpha: 0.95,
            decay: 0.0065,
            color: ROSE_GOLD_PALETTE[i % ROSE_GOLD_PALETTE.length],
            shape: kind === 'hearts-petals' ? (i % 2 === 0 ? 'heart' : 'petal') : 'confetti',
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.07,
            gravity: 0.032,
          });
        }
      }
    };

    const handleBurstEvent = (e: Event) => {
      const custom = e as CustomEvent<CelebrationBurstDetail>;
      if (custom.detail) {
        spawnBurst(custom.detail.kind, custom.detail.x, custom.detail.y);
      }
    };

    window.addEventListener('celebration-burst', handleBurstEvent);

    const drawHeart = (x: number, y: number, size: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      const s = size * 0.45;
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.4, s * 0.6, 0, s * 1.5);
      ctx.bezierCurveTo(s * 1.4, s * 0.6, s, -s * 0.6, 0, s * 0.4);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x: number, y: number, size: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const angle = (Math.PI / 2) * i;
        ctx.lineTo(Math.cos(angle) * size * 1.3, Math.sin(angle) * size * 1.3);
        ctx.lineTo(Math.cos(angle + Math.PI / 4) * size * 0.45, Math.sin(angle + Math.PI / 4) * size * 0.45);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw twinkling starfield
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.phase += prefersReducedMotion ? 0 : s.speed;
        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.25;
        ctx.fillStyle = s.warm
          ? `rgba(245, 223, 157, ${Math.max(0.08, alpha)})`
          : `rgba(235, 224, 232, ${Math.max(0.08, alpha * 0.7)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle ambient floating golden dust or finale petals
      if (!prefersReducedMotion && tick % (finaleRef.current ? 10 : 28) === 0) {
        pushParticle({
          x: Math.random() * width,
          y: finaleRef.current ? -12 : height + 10,
          vx: (Math.random() - 0.5) * 0.6,
          vy: finaleRef.current ? Math.random() * 1.4 + 0.7 : -(Math.random() * 0.7 + 0.3),
          size: finaleRef.current ? Math.random() * 5 + 4 : Math.random() * 2 + 1,
          alpha: finaleRef.current ? 0.72 : 0.45,
          decay: finaleRef.current ? 0.0022 : 0.0018,
          color: finaleRef.current
            ? ROSE_GOLD_PALETTE[tick % ROSE_GOLD_PALETTE.length]
            : '#E6C982',
          shape: finaleRef.current ? (tick % 3 === 0 ? 'heart' : 'petal') : 'dot',
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.03,
          gravity: 0,
        });
      }

      // Periodic ambient firework in finale mode
      if (!prefersReducedMotion && finaleRef.current && tick % 140 === 0) {
        spawnBurst('fireworks');
      }

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.y > height + 60 || p.y < -180) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.fillStyle = p.color;

        if (p.shape === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'confetti') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.size * 0.6, -p.size * 0.3, p.size * 1.2, p.size * 0.6);
        } else if (p.shape === 'petal') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.4, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'heart') {
          drawHeart(p.x, p.y, p.size, p.rotation);
        } else if (p.shape === 'star') {
          drawStar(p.x, p.y, p.size, p.rotation);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('celebration-burst', handleBurstEvent);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}

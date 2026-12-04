"use client";

import { useEffect, useRef } from 'react';
import styles from './WaterBackground.module.css';

export default function WaterBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId;
    let lastAmbientTime = 0;
    let lastMoveTime = 0;
    const ripples = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnRipple = (x, y, maxRadius = 150, speed = 1.15, alpha = 0.28) => {
      if (ripples.length > 28) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius,
        speed,
        alpha,
      });
    };

    const handlePointerMove = (e) => {
      const now = performance.now();
      if (now - lastMoveTime < 90) return;
      lastMoveTime = now;
      spawnRipple(e.clientX, e.clientY, 115, 1.35, 0.22);
    };

    const handlePointerDown = (e) => {
      spawnRipple(e.clientX, e.clientY, 190, 1.6, 0.34);
    };

    resize();
    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });

      // Seed initial ambient ripples
      spawnRipple(width * 0.25, height * 0.35, 160, 1.0, 0.22);
      spawnRipple(width * 0.72, height * 0.55, 180, 0.95, 0.2);
    }

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion && now - lastAmbientTime > 1100) {
        lastAmbientTime = now;
        spawnRipple(
          Math.random() * width,
          Math.random() * height,
          130 + Math.random() * 90,
          0.85 + Math.random() * 0.4,
          0.18 + Math.random() * 0.1
        );
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed;
        const progress = r.radius / r.maxRadius;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        const currentAlpha = r.alpha * (1 - progress);

        // Outer teal water ring
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(20, 184, 166, ${currentAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner soft highlight ring
        if (r.radius > 18) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(15, 118, 110, ${(currentAlpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div className={styles.waterLayer} aria-hidden="true">
      <div className={styles.causticGlow} />
      <canvas ref={canvasRef} className={styles.waterCanvas} />
    </div>
  );
}

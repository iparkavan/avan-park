"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  size: number;
  phase: number;
  speed: number;
  color: string;
}

const COLORS = [
  "#4285F4", // Blue
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#F97316", // Orange
  "#F59E0B", // Amber
];

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let animationFrame = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let time = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const spacing = 22;

    function resize() {
      const rect = canvas!.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = width * dpr;
      canvas!.height = height * dpr;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
      draw(0);
    }

    function createParticles() {
      particles = [];

      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          const jitterX = (Math.random() - 0.5) * 8;
          const jitterY = (Math.random() - 0.5) * 8;

          particles.push({
            x: x + jitterX,
            y: y + jitterY,
            originX: x + jitterX,
            originY: y + jitterY,
            size: Math.random() * 1.5 + 0.7,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.5 + 0.3,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
          });
        }
      }
    }

    function draw(elapsed: number) {
      ctx!.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      particles.forEach((particle) => {
        const waveX = Math.sin(elapsed * particle.speed + particle.phase) * 9;

        const waveY =
          Math.cos(elapsed * particle.speed * 0.8 + particle.phase) * 12;

        particle.x = particle.originX + waveX;
        particle.y = particle.originY + waveY;

        const dx = (particle.x - centerX) / (width * 0.48);
        const dy = (particle.y - centerY) / (height * 0.48);

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Keep the central text area relatively clear.
        const opacity = Math.min(0.65, Math.max(0, (distance - 0.32) * 0.85));

        if (opacity <= 0.02) return;

        ctx!.beginPath();

        ctx!.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        ctx!.fillStyle = particle.color;

        ctx!.globalAlpha = opacity;

        ctx!.fill();

        ctx!.globalAlpha = 1;
      });
    }

    function animate() {
      time += 0.012;

      draw(time);

      animationFrame = requestAnimationFrame(animate);
    }

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    if (!reducedMotion) {
      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

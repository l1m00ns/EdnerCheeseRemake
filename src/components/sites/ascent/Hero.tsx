"use client";

/* eslint-disable @next/next/no-img-element */

import { Package, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { DISCORD, TRUSTPILOT_URL } from "./data";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 2.08 2.08 0 0 0-.65 1.335 22.58 22.58 0 0 0-6.68 0 2.08 2.08 0 0 0-.665-1.335.074.074 0 0 0-.08-.037 19.791 19.791 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.076.076 0 0 0-.04.106c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.085 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.085 2.157 2.418 0 1.334-.956 2.419-2.157 2.419z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];
    let dotColor = "149, 125, 255";
    let lineColor = "124, 92, 255";

    const readThemeColors = () => {
      const styles = window.getComputedStyle(document.documentElement);
      const dot = styles.getPropertyValue("--accent-400-rgb").trim().replace(/\s+/g, ", ");
      const line = styles.getPropertyValue("--accent-500-rgb").trim().replace(/\s+/g, ", ");
      if (dot) dotColor = dot;
      if (line) lineColor = line;
    };

    readThemeColors();
    window.addEventListener("ascent:theme", readThemeColors);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(95, Math.max(32, Math.round((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * 0.4 + 0.12,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        context.beginPath();
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(${dotColor}, ${p.a})`;
        context.fill();
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          if (dx * dx + dy * dy < 13000) {
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(q.x, q.y);
            context.strokeStyle = `rgba(${lineColor}, 0.055)`;
            context.lineWidth = 0.6;
            context.stroke();
          }
        }
      }
      if (!reduce) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("ascent:theme", readThemeColors);
    };
  }, []);

  return (
    <main id="home" className="relative z-10 flex items-center justify-center px-4 sm:px-6 pt-14 sm:pt-20 pb-0 min-h-[calc(100svh-5.5rem)] overflow-hidden">
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-primary-500/20 blur-[130px] rounded-full mix-blend-screen pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-primary-700/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-indigo-500/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <canvas ref={canvasRef} className="w-full h-full absolute top-0 left-0" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-900/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
          <div className="themed-art-wrap relative w-full h-full max-w-[1400px] animate-hero-entrance">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <img
              alt="Hero Background"
              className="w-full h-full object-contain filter drop-shadow-2xl translate-y-24 opacity-35"
              src="/sites/ascent/hero.webp"
              width={1536}
              height={1024}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto pt-10">
          <a
            href={TRUSTPILOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ascent-hero-item inline-flex items-center gap-2 bg-white/5 border border-accs rounded-full px-4 py-1.5 text-xs backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer"
            style={{ animationDelay: "120ms" }}
          >
            <Star className="w-3.5 h-3.5 text-[#00b67a] fill-[#00b67a]" />
            <span className="text-white/90 font-semibold">Excellent on Trustpilot</span>
          </a>

          <h1 className="ascent-hero-item text-4xl sm:text-5xl md:text-7xl leading-[0.95] font-display font-medium tracking-tight" style={{ animationDelay: "200ms" }}>
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-300">High Quality Gaming</span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-primary-400 to-primary-700">Enhancements for All Players</span>
          </h1>

          <p
            className="ascent-hero-item text-gray-400 text-lg sm:text-2xl leading-relaxed max-w-2xl font-semibold mx-auto"
            style={{ animationDelay: "300ms" }}
          >
            Delivering premium enhancement tools to elevate your gameplay experience, all at competitive prices.
          </p>

          <div
            className="ascent-hero-item flex w-full max-w-md flex-col items-stretch justify-center gap-3 pt-4 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: "400ms" }}
          >
            <a className="flex w-full sm:w-auto" href="#products">
              <span className="hero-button-gradient shadow-lg hover:shadow-xl py-2 text-white hover:opacity-90 h-12 px-8 rounded-lg flex w-full items-center justify-center gap-2 text-base font-semibold whitespace-nowrap transition-all active:scale-[0.98] sm:w-auto">
                <Package className="w-5 h-5" />
                <span>Shop Now</span>
              </span>
            </a>
            <a className="flex w-full sm:w-auto" href={DISCORD} target="_blank" rel="noopener noreferrer">
              <span className="bg-white/5 border border-white/10 hover:bg-white/5 text-white h-12 px-8 rounded-lg flex w-full items-center justify-center gap-2 text-base font-semibold whitespace-nowrap transition-all active:scale-[0.98] sm:w-auto">
                <DiscordIcon className="w-5 h-5" />
                <span>Join Community</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

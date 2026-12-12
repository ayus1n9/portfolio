"use client";

import React, { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface CyberpunkHeroProps {
  onOpenDos: () => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  isComet: boolean;
}

interface Drifter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export default function CyberpunkHero({ onOpenDos }: CyberpunkHeroProps) {
  const cosmosCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cosmosCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth || 960);
    let height = (canvas.height = canvas.offsetHeight || 420);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 960;
      height = canvas.height = canvas.offsetHeight || 420;
    };
    window.addEventListener("resize", handleResize);

    // Populate twinkling stars
    const stars: Star[] = Array.from({ length: 72 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      baseAlpha: Math.random() * 0.55 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.03 + 0.015,
      color: Math.random() > 0.7 ? "#00d4ff" : "#ffffff",
    }));

    // Subtle slow drifting stardust / distant cosmic particles
    const drifters: Drifter[] = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.14,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.35 + 0.12,
    }));

    const streaks: ShootingStar[] = [];

    const spawnStreak = (forceComet = false) => {
      const isComet = forceComet || Math.random() < 0.38;
      const fromRight = Math.random() > 0.35;
      const startX = fromRight
        ? width * (0.45 + Math.random() * 0.55)
        : width * (0.05 + Math.random() * 0.5);
      const startY = Math.random() * height * 0.48;
      const speedMult = isComet ? 4.8 + Math.random() * 2.2 : 9.5 + Math.random() * 4.5;
      const angle = fromRight ? Math.PI * (0.76 + Math.random() * 0.1) : Math.PI * (0.14 + Math.random() * 0.1);

      streaks.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speedMult,
        vy: Math.sin(angle) * speedMult,
        len: isComet ? 115 + Math.random() * 60 : 65 + Math.random() * 45,
        life: 0,
        maxLife: isComet ? 95 : 46,
        isComet,
      });
    };

    // Spawn an initial comet immediately so live cosmos feels alive on arrival
    if (!prefersReduced) {
      spawnStreak(true);
    }

    let frame = 0;
    let nextSpawnFrame = 90 + Math.floor(Math.random() * 120);

    const drawGalaxy = (
      gx: number,
      gy: number,
      rx: number,
      ry: number,
      angleRad: number,
      baseOpacity: number
    ) => {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(angleRad);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, rx);
      g.addColorStop(0, `rgba(255, 255, 255, ${baseOpacity})`);
      g.addColorStop(0.24, `rgba(191, 219, 254, ${baseOpacity * 0.65})`);
      g.addColorStop(0.58, `rgba(56, 189, 248, ${baseOpacity * 0.22})`);
      g.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Soft tilted distant galaxies pulsing gently in deep cosmos
      const gPulse = prefersReduced ? 1 : 0.88 + Math.sin(frame * 0.018) * 0.12;
      drawGalaxy(width * 0.18, height * 0.22, 48, 12, -0.42, 0.72 * gPulse);
      drawGalaxy(width * 0.86, height * 0.18, 62, 15, -0.52, 0.78 * gPulse);
      drawGalaxy(width * 0.56, height * 0.74, 38, 9, -0.34, 0.52 * gPulse);

      // Draw twinkling stars
      for (const s of stars) {
        s.phase += prefersReduced ? 0 : s.speed;
        const alpha = Math.max(0.1, Math.min(1, s.baseAlpha + Math.sin(s.phase) * 0.32));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      // Draw cosmic dust drifters
      for (const d of drifters) {
        if (!prefersReduced) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = width;
          if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height;
          if (d.y > height) d.y = 0;
        }
        ctx.globalAlpha = d.alpha;
        ctx.fillStyle = "#55eaff";
        ctx.fillRect(d.x, d.y, d.size, d.size);
      }

      if (!prefersReduced) {
        // Spawn new shooting star / comet randomly every few seconds
        if (frame >= nextSpawnFrame) {
          spawnStreak(Math.random() < 0.42);
          nextSpawnFrame = frame + 100 + Math.floor(Math.random() * 150);
        }

        // Render & advance shooting stars and comets with luminous trails
        for (let i = streaks.length - 1; i >= 0; i--) {
          const st = streaks[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life++;

          const progress = st.life / st.maxLife;
          const fade = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);

          const mag = Math.hypot(st.vx, st.vy) || 1;
          const tailX = st.x - (st.vx / mag) * st.len;
          const tailY = st.y - (st.vy / mag) * st.len;

          const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          grad.addColorStop(0, "rgba(0, 212, 255, 0)");
          grad.addColorStop(0.6, st.isComet ? "rgba(0, 212, 255, 0.55)" : "rgba(147, 197, 253, 0.45)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0.95)");

          ctx.save();
          ctx.globalAlpha = fade;
          ctx.strokeStyle = grad;
          ctx.lineWidth = st.isComet ? 3.2 : 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          // Comet glowing core head & halo
          if (st.isComet) {
            ctx.beginPath();
            ctx.arc(st.x, st.y, 6, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 212, 255, 0.35)";
            ctx.fill();

            ctx.beginPath();
            ctx.arc(st.x, st.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
          }
          ctx.restore();

          if (st.life >= st.maxLife || st.x < -150 || st.x > width + 150 || st.y > height + 150) {
            streaks.splice(i, 1);
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      aria-label="Operator Showcase"
      className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 px-3 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Ambient Atmospheric Planets outside frame */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,#1a3578_0%,#060d33_55%,#02011f_100%)] opacity-55 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-12 -right-20 w-80 h-80 rounded-full bg-[radial-gradient(circle_at_30%_30%,#142a68_0%,#05092b_60%,#02011f_100%)] opacity-45 pointer-events-none"
      />

      {/* PATR Cosmic Framed Container */}
      <div className="max-w-6xl mx-auto relative rounded-xl border-[1.5px] border-[#2a3bff]/85 shadow-[0_0_32px_rgba(42,59,255,0.45),inset_0_0_40px_rgba(12,26,95,0.45)] overflow-hidden bg-[linear-gradient(180deg,#030322_0%,#070c38_58%,#0e1b68_100%)]">
        {/* Live Cosmic Canvas (twinkling stars, drifting stardust, shooting stars & comets) */}
        <canvas
          ref={cosmosCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          aria-hidden="true"
        />

        {/* Subtle Atmospheric Cosmic Planets inside Frame */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-8 right-12 md:right-24 w-44 h-44 md:w-56 md:h-56 rounded-full bg-[radial-gradient(circle_at_32%_28%,#1c4294_0%,#0b1a52_48%,#030626_85%)] opacity-60 pointer-events-none shadow-[inset_-14px_-14px_30px_rgba(2,1,31,0.9)]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-14 left-12 w-20 h-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,#1a3578_0%,#05092e_75%)] opacity-55 pointer-events-none"
        />

        {/* Centerpiece Cosmic Hero Copy & Sci-Fi Silhouettes (Clean without top nav links) */}
        <div className="relative z-10 px-4 sm:px-10 pt-14 pb-20 sm:pt-20 sm:pb-24 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Sci-Fi Hovercraft & Tower SVG Illustration */}
          <div className="hidden md:flex items-end justify-center w-[280px] lg:w-[320px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 300 210" className="w-full h-auto drop-shadow-[0_0_24px_rgba(0,212,255,0.28)]" fill="none">
              {/* Observation Spire */}
              <polygon points="56,195 66,75 74,75 84,195" fill="#182b78" />
              <ellipse cx="70" cy="68" rx="28" ry="8" fill="#2a3bff" />
              <ellipse cx="70" cy="65" rx="20" ry="5" fill="#70b5ff" opacity="0.65" />
              <rect x="68" y="34" width="4" height="30" fill="#2a3bff" />
              <circle cx="70" cy="34" r="2.5" fill="#00d4ff" className="animate-pulse" />
              {/* Gently Floating Hovercraft Silhouette with Cyan Underglow */}
              <g className="patr-hover-float">
                <ellipse cx="195" cy="140" rx="52" ry="12" fill="#00d4ff" opacity="0.22" />
                <path d="M135 124 L172 95 L235 88 L268 106 L250 128 L160 132 Z" fill="#1b3a96" stroke="#00d4ff" strokeWidth="1.5" />
                <path d="M168 104 L218 99 L232 108 L175 113 Z" fill="#00d4ff" opacity="0.85" />
                <polygon points="142,126 172,124 156,138" fill="#00d4ff" />
                <polygon points="212,128 242,124 226,138" fill="#00d4ff" />
                <path d="M138 124 L60 142 L134 130 Z" fill="url(#patrTrail)" opacity="0.65" />
              </g>
              <defs>
                <linearGradient id="patrTrail" x1="138" y1="126" x2="60" y2="142" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Center-Right Brand Wordmark & Intro */}
          <div className="flex-1 text-center md:text-left space-y-4 max-w-xl">
            <div className="text-[11px] font-patr uppercase tracking-[0.28em] text-[#00d4ff] font-semibold">
              // CYBER SECURITY RESEARCHER &amp; TOOLMAKER
            </div>

            <h1 className="font-patr font-bold text-4xl sm:text-5xl md:text-6xl tracking-[0.16em] text-white uppercase drop-shadow-[0_0_24px_rgba(0,212,255,0.28)]">
              AYUSH SINGH
            </h1>

            <p className="text-base sm:text-lg text-[#d8e6ff] font-medium">
              {PORTFOLIO_DATA.personal.headline}
            </p>

            <p className="text-sm text-[#9eb2d8] leading-relaxed">
              Specializing in Red Teaming, Network Forensics, SOC Automation, and Application Security.
              Explore the interactive command workbench or review today&apos;s live security wire below.
            </p>

            <p className="text-xs sm:text-sm font-patr tracking-wider text-[#00d4ff]">
              INVESTIGATING THREATS • BUILDING TOOLS • ENGINEERING SECURITY
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={onOpenDos}
                className="patr-chamfer-sm bg-[#00d4ff] hover:bg-[#55eaff] text-[#030522] font-patr font-bold text-xs tracking-[0.16em] uppercase px-5 py-2.5 transition-colors shadow-[0_0_20px_rgba(0,212,255,0.45)] cursor-pointer"
              >
                LAUNCH TERMINAL &gt;
              </button>
            </div>
          </div>

          {/* Right Crystalline Sci-Fi Spire SVG */}
          <div className="hidden lg:flex items-end justify-end w-[110px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 120 220" className="w-full h-auto" fill="none">
              <polygon points="75,12 96,210 38,210 62,48" fill="#132674" stroke="#2a3bff" strokeWidth="1.2" />
              <polygon points="75,12 96,210 74,210" fill="#233fc7" opacity="0.6" />
              <rect x="64" y="102" width="12" height="3" fill="#00d4ff" className="animate-pulse" />
              <rect x="61" y="128" width="8" height="2" fill="#00d4ff" />
              <rect x="67" y="152" width="10" height="3" fill="#00d4ff" />
            </svg>
          </div>
        </div>

        {/* Glowing Electric Royal Blue Horizon Floor */}
        <div
          aria-hidden="true"
          className="h-5 w-full bg-[linear-gradient(180deg,rgba(42,59,255,0.18)_0%,#2a3bff_85%,#00d4ff_100%)] shadow-[0_-6px_30px_rgba(42,59,255,0.65)]"
        />
      </div>
    </section>
  );
}

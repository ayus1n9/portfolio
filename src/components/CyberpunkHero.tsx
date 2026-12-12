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

interface UfoGeometry {
  rings: { d: string; bright: boolean }[];
  ribs: { d: string; front: boolean }[];
  rimLights: { x: number; y: number; front: boolean }[];
}

function buildGridUfo(): UfoGeometry {
  const cx = 160;
  const cy = 92;
  const tilt = (24 * Math.PI) / 180;
  const sinT = Math.sin(tilt);
  const cosT = Math.cos(tilt);

  // Parametric saucer profile: (radial r, vertical yOffset up negative)
  // From top dome zenith -> dome base -> outer wide rim -> lower belly emitter
  const profile: { r: number; y: number; bright?: boolean }[] = [
    { r: 12, y: -36 },
    { r: 28, y: -31 },
    { r: 42, y: -22 },
    { r: 50, y: -11, bright: true }, // dome seam
    { r: 74, y: -7 },
    { r: 96, y: -3 },
    { r: 114, y: 0, bright: true }, // primary saucer equator rim
    { r: 92, y: 8 },
    { r: 64, y: 15 },
    { r: 36, y: 20, bright: true }, // emitter ring
  ];

  const proj = (r: number, yLocal: number, thetaDeg: number) => {
    const th = (thetaDeg * Math.PI) / 180;
    const x3 = r * Math.cos(th);
    const z3 = r * Math.sin(th);
    const yRot = yLocal * cosT + z3 * sinT;
    const zRot = -yLocal * sinT + z3 * cosT;
    return { x: cx + x3, y: cy + yRot, z: zRot };
  };

  const rings = profile.map((ring) => {
    const cmds: string[] = [];
    for (let th = 0; th <= 360; th += 8) {
      const p = proj(ring.r, ring.y, th);
      cmds.push(`${th === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
    }
    return { d: `${cmds.join(" ")} Z`, bright: Boolean(ring.bright) };
  });

  const ribs: { d: string; front: boolean }[] = [];
  for (let th = 0; th < 360; th += 20) {
    const pts = [{ x: cx, y: cy - 38 * cosT }, ...profile.map((ring) => proj(ring.r, ring.y, th))];
    const d = pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const front = Math.sin((th * Math.PI) / 180) >= 0;
    ribs.push({ d, front });
  }

  const rimLights: { x: number; y: number; front: boolean }[] = [];
  for (let th = 0; th < 360; th += 30) {
    const p = proj(106, -1, th);
    rimLights.push({ x: p.x, y: p.y, front: p.z >= 0 });
  }

  return { rings, ribs, rimLights };
}

const GRID_UFO = buildGridUfo();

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

    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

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

        {/* Centerpiece Cosmic Hero Copy & Sci-Fi Silhouettes (Clean without pyramid spire or top nav) */}
        <div className="relative z-10 px-4 sm:px-10 pt-14 pb-20 sm:pt-20 sm:pb-24 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 lg:gap-20">
          {/* Left 3D Wireframe Grid UFO & Alien Tractor Beam Illustration */}
          <div className="hidden md:flex items-center justify-center w-[280px] lg:w-[320px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 320 260" className="w-full h-auto drop-shadow-[0_0_26px_rgba(0,212,255,0.34)]" fill="none">
              <defs>
                <linearGradient id="ufoBeamGrad" x1="160" y1="112" x2="160" y2="246" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.44" />
                  <stop offset="48%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="ufoDomeGlow" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                  <stop offset="65%" stopColor="#1d4ed8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#040b38" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="ufoRimShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#07134d" stopOpacity="0.92" />
                  <stop offset="85%" stopColor="#050d3a" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#030724" stopOpacity="0.35" />
                </radialGradient>
              </defs>

              {/* Ground Beam Scan Halo */}
              <ellipse cx="160" cy="242" rx="88" ry="14" stroke="#00d4ff" strokeWidth="1" strokeDasharray="4 4" opacity="0.42" />
              <ellipse cx="160" cy="242" rx="58" ry="9" fill="#00d4ff" opacity="0.14" />

              {/* Translucent Grid Tractor Beam Cone */}
              <polygon points="124,112 196,112 246,242 74,242" fill="url(#ufoBeamGrad)" />
              {[-1, -0.66, -0.33, 0, 0.33, 0.66, 1].map((t, i) => (
                <line
                  key={`beam-ray-${i}`}
                  x1={160 + t * 36}
                  y1="112"
                  x2={160 + t * 86}
                  y2="242"
                  stroke="#38bdf8"
                  strokeWidth={Math.abs(t) === 1 ? "1.1" : "0.75"}
                  opacity={Math.abs(t) === 1 ? "0.52" : "0.3"}
                />
              ))}
              {[
                { y: 136, rx: 46, ry: 9, op: 0.5 },
                { y: 162, rx: 56, ry: 10.5, op: 0.42 },
                { y: 188, rx: 66, ry: 12, op: 0.34 },
                { y: 215, rx: 76, ry: 13, op: 0.24 },
              ].map((ring, idx) => (
                <ellipse
                  key={`beam-ring-${idx}`}
                  cx="160"
                  cy={ring.y}
                  rx={ring.rx}
                  ry={ring.ry}
                  stroke="#7dd3fc"
                  strokeWidth="0.9"
                  strokeDasharray={idx % 2 === 0 ? undefined : "5 4"}
                  opacity={ring.op}
                />
              ))}

              {/* Floating Tilted 3D Wireframe Flying Saucer */}
              <g className="patr-hover-float" transform="rotate(-7 160 92)">
                {/* Dark translucent hull fill so saucer reads cleanly over background stars */}
                <ellipse cx="160" cy="94" rx="114" ry="44" fill="url(#ufoRimShadow)" opacity="0.72" />
                <ellipse cx="160" cy="78" rx="52" ry="30" fill="url(#ufoDomeGlow)" />

                {/* Back hemisphere ribs (subtle depth) */}
                {GRID_UFO.ribs
                  .filter((r) => !r.front)
                  .map((r, i) => (
                    <path key={`ufo-rib-back-${i}`} d={r.d} stroke="#3b82f6" strokeWidth="0.7" opacity="0.34" />
                  ))}

                {/* Concentric saucer hull & dome latitude grid rings */}
                {GRID_UFO.rings.map((ring, i) => (
                  <path
                    key={`ufo-ring-${i}`}
                    d={ring.d}
                    stroke={ring.bright ? "#00d4ff" : "#7dd3fc"}
                    strokeWidth={ring.bright ? "1.35" : "0.85"}
                    opacity={ring.bright ? "0.95" : "0.58"}
                  />
                ))}

                {/* Front hemisphere meridian wireframe struts */}
                {GRID_UFO.ribs
                  .filter((r) => r.front)
                  .map((r, i) => (
                    <path key={`ufo-rib-front-${i}`} d={r.d} stroke="#bae6fd" strokeWidth="0.95" opacity="0.78" />
                  ))}

                {/* Glowing alien energy rim lights */}
                {GRID_UFO.rimLights.map((light, i) => (
                  <circle
                    key={`ufo-light-${i}`}
                    cx={light.x.toFixed(1)}
                    cy={light.y.toFixed(1)}
                    r={light.front ? "2.6" : "1.8"}
                    fill={light.front ? "#ffffff" : "#38bdf8"}
                    opacity={light.front ? "0.96" : "0.45"}
                  />
                ))}

                {/* Central Dome Beacon & Bottom Emitter Core */}
                <circle cx="160" cy="56" r="3" fill="#00d4ff" className="animate-pulse" />
                <ellipse cx="160" cy="111" rx="22" ry="6" fill="#00d4ff" opacity="0.48" />
              </g>
            </svg>
          </div>

          {/* Center-Right Brand Wordmark & Intro */}
          <div className="flex-1 text-center md:text-left space-y-4 max-w-xl">
            <div className="text-[11px] font-patr uppercase tracking-[0.28em] text-[#00d4ff] font-semibold">
              // CYBER SECURITY RESEARCHER &amp; TOOLMAKER
            </div>

            <h1 className="font-patr-display font-normal text-3xl sm:text-4xl md:text-5xl tracking-[0.14em] leading-tight text-white uppercase drop-shadow-[0_0_24px_rgba(255,255,255,0.28)]">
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

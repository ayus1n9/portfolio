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
}

function buildGridUfo(): UfoGeometry {
  const cx = 160;
  const cy = 104;
  const tilt = (22 * Math.PI) / 180;
  const sinT = Math.sin(tilt);
  const cosT = Math.cos(tilt);

  // Bulging high dome cupola + wide sleek disc saucer + crisp emitter underbelly (clean reduced wireframe density)
  const profile: { r: number; y: number; bright?: boolean }[] = [
    { r: 24, y: -60 },
    { r: 46, y: -45 },
    { r: 56, y: -24 },
    { r: 58, y: -11, bright: true }, // dome collar
    { r: 92, y: -5 },
    { r: 114, y: 0, bright: true }, // saucer outer rim (wide disc)
    { r: 78, y: 12 },
    { r: 36, y: 18, bright: true }, // emitter ring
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
  for (let th = 0; th < 360; th += 36) {
    const pts = [{ x: cx, y: cy - 66 * cosT }, ...profile.map((ring) => proj(ring.r, ring.y, th))];
    const d = pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const front = Math.sin((th * Math.PI) / 180) >= 0;
    ribs.push({ d, front });
  }

  return { rings, ribs };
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
          {/* Left 3D Wireframe Grid UFO (11° tilted saucer, upright grid beam beneath) */}
          <div className="hidden md:flex items-center justify-center w-[280px] lg:w-[320px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 320 270" className="w-full h-auto drop-shadow-[0_0_26px_rgba(0,212,255,0.34)]" fill="none">
              <defs>
                <linearGradient id="ufoBeamGrad" x1="160" y1="120" x2="160" y2="252" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="ufoDomeGlow" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.52" />
                  <stop offset="68%" stopColor="#1d4ed8" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#040b38" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="ufoRimShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#07134d" stopOpacity="0.92" />
                  <stop offset="85%" stopColor="#050d3a" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#030724" stopOpacity="0.35" />
                </radialGradient>
              </defs>

              {/* Vertical Upright Grid Tractor Beam (untilt, fixed vertical) */}
              <ellipse cx="160" cy="248" rx="84" ry="13" stroke="#00d4ff" strokeWidth="1" opacity="0.38" />
              <ellipse cx="160" cy="248" rx="54" ry="8" fill="#00d4ff" opacity="0.14" />
              <polygon points="126,120 194,120 242,248 78,248" fill="url(#ufoBeamGrad)" />
              {[-1, -0.5, 0, 0.5, 1].map((t, i) => (
                <line
                  key={`beam-ray-${i}`}
                  x1={160 + t * 34}
                  y1="120"
                  x2={160 + t * 82}
                  y2="248"
                  stroke="#38bdf8"
                  strokeWidth={Math.abs(t) === 1 ? "1.1" : "0.75"}
                  opacity={Math.abs(t) === 1 ? "0.48" : "0.28"}
                />
              ))}
              {[
                { y: 152, rx: 48, ry: 8.5, op: 0.44 },
                { y: 184, rx: 60, ry: 10, op: 0.34 },
                { y: 216, rx: 72, ry: 11.5, op: 0.24 },
              ].map((ring, idx) => (
                <ellipse
                  key={`beam-ring-${idx}`}
                  cx="160"
                  cy={ring.y}
                  rx={ring.rx}
                  ry={ring.ry}
                  stroke="#7dd3fc"
                  strokeWidth="0.9"
                  opacity={ring.op}
                />
              ))}

              {/* Floating Grid UFO Saucer Only (11° tilted, outer float preserved cleanly) */}
              <g className="patr-hover-float">
                <g transform="rotate(-11 160 104)">
                  {/* Dark hull fill & inflated cupola dome aura */}
                  <ellipse cx="160" cy="104" rx="114" ry="44" fill="url(#ufoRimShadow)" opacity="0.72" />
                  <ellipse cx="160" cy="70" rx="58" ry="44" fill="url(#ufoDomeGlow)" />

                  {/* Back hemisphere wireframe ribs */}
                  {GRID_UFO.ribs
                    .filter((r) => !r.front)
                    .map((r, i) => (
                      <path key={`ufo-rib-back-${i}`} d={r.d} stroke="#3b82f6" strokeWidth="0.75" opacity="0.32" />
                    ))}

                  {/* Clean saucer hull & bulging dome concentric grid rings */}
                  {GRID_UFO.rings.map((ring, i) => (
                    <path
                      key={`ufo-ring-${i}`}
                      d={ring.d}
                      stroke={ring.bright ? "#00d4ff" : "#7dd3fc"}
                      strokeWidth={ring.bright ? "1.4" : "0.9"}
                      opacity={ring.bright ? "0.95" : "0.62"}
                    />
                  ))}

                  {/* Front hemisphere meridian wireframe struts */}
                  {GRID_UFO.ribs
                    .filter((r) => r.front)
                    .map((r, i) => (
                      <path key={`ufo-rib-front-${i}`} d={r.d} stroke="#bae6fd" strokeWidth="1" opacity="0.82" />
                    ))}

                  {/* Bottom emitter glow pad */}
                  <ellipse cx="160" cy="121" rx="22" ry="6" fill="#00d4ff" opacity="0.46" />
                </g>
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

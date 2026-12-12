"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import DecryptText from "./DecryptText";
import VisitorTelemetry from "./VisitorTelemetry";

const VERSES = [
  "der anfang ist das ende. und das ende ist der anfang.",
  "अंतः अस्ति प्रारंभः",
  "the end is the beginning. and the beginning is the end.",
];

const HORIZON_Y = 284;
const SCENE_WIDTH = 1440;

function gaussian(x: number, mu: number, sigma: number) {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

// Sculpted 3D mountain heightfield with dramatic highs, carved deep valleys, and undulating foreground knolls
function mountainTerrainY(x: number, depthT: number): number {
  const u = x / SCENE_WIDTH;

  const skylinePeaks =
    38 * gaussian(u, 0.02, 0.055) +
    88 * gaussian(u, 0.115, 0.058) +
    178 * gaussian(u, 0.295, 0.058) + // towering left mountain peak
    98 * gaussian(u, 0.545, 0.062) + // sharp-crested middle peak
    126 * gaussian(u, 0.73, 0.068) + // prominent summit cradling the rising globe
    88 * gaussian(u, 0.935, 0.064);

  // Carved skyline valleys for stronger peak-to-trough contrast
  const skylineValleys =
    34 * gaussian(u, 0.435, 0.052) + // deep central pass
    22 * gaussian(u, 0.63, 0.042) + // mid saddle dip
    26 * gaussian(u, 0.845, 0.048); // right canyon trough

  const skylineHeight = Math.max(18, skylinePeaks - skylineValleys);

  // Bold foreground highs & lows across the descending slopes
  const midWaveEnvelope = Math.sin(depthT * Math.PI);
  const foothillWaves =
    midWaveEnvelope *
      (48 * gaussian(u, 0.08, 0.048) +
        56 * gaussian(u, 0.20, 0.052) -
        28 * gaussian(u, 0.31, 0.046) +
        58 * gaussian(u, 0.41, 0.052) +
        48 * gaussian(u, 0.51, 0.048) -
        26 * gaussian(u, 0.59, 0.045) +
        54 * gaussian(u, 0.68, 0.054) +
        46 * gaussian(u, 0.81, 0.052) -
        22 * gaussian(u, 0.88, 0.042) +
        40 * gaussian(u, 0.95, 0.05)) +
    Math.sin(depthT * Math.PI * 1.15) * 14 * Math.sin(u * 29 + depthT * 5.2);

  const lowerSlopeRoll =
    Math.sin(Math.pow(depthT, 1.35) * Math.PI) *
    (32 * gaussian(u, 0.26, 0.05) +
      34 * gaussian(u, 0.56, 0.055) +
      28 * gaussian(u, 0.74, 0.05) -
      16 * gaussian(u, 0.44, 0.045));

  const slopeEnvelope = Math.pow(1 - depthT, 1.15);
  const y = HORIZON_Y - skylineHeight * slopeEnvelope - foothillWaves - lowerSlopeRoll;
  return Math.min(HORIZON_Y, Math.max(68, y));
}

interface MountainBand {
  fillPath: string;
  ridgePath: string;
  ribPaths: string[];
  depthT: number;
}

function projectTerrainX(x: number, depthT: number): number {
  const u = x / SCENE_WIDTH;
  const curvedDrift = 14 * Math.sin(depthT * Math.PI) * Math.sin(u * 11 + depthT * 2.4);
  return 720 + (x - 720) * (1 + depthT * 0.16) + curvedDrift;
}

function buildMountainBands(): MountainBand[] {
  const zSteps = [
    0, 0.05, 0.10, 0.16, 0.22, 0.28, 0.35, 0.42, 0.49,
    0.56, 0.63, 0.70, 0.77, 0.84, 0.90, 0.95, 0.985,
  ];
  const xStep = 14;
  const xs: number[] = [];
  for (let x = -140; x <= SCENE_WIDTH + 140; x += xStep) {
    xs.push(x);
  }

  return zSteps.map((z, idx) => {
    const pts = xs.map((x) => ({
      x: projectTerrainX(x, z),
      y: mountainTerrainY(x, z),
    }));
    const ridgeCmds = pts.map(
      (p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    );
    const ridgePath = ridgeCmds.join(" ");
    const fillPath = `${ridgePath} L${SCENE_WIDTH + 280} ${HORIZON_Y} L-280 ${HORIZON_Y} Z`;

    const ribPaths: string[] = [];
    if (idx < zSteps.length - 1) {
      const nextZ = zSteps[idx + 1];
      for (let i = 0; i < xs.length; i += 2) {
        const baseX = xs[i];
        const x0 = pts[i].x;
        const y0 = pts[i].y;
        const x1 = projectTerrainX(baseX, nextZ);
        const y1 = mountainTerrainY(baseX, nextZ);
        ribPaths.push(
          `M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}`
        );
      }
    }

    return { fillPath, ridgePath, ribPaths, depthT: z };
  });
}

function buildHorizonGlobeGrid(): string[] {
  const cx = 1005;
  const cy = 166;
  const r = 136;
  const deg = Math.PI / 180;
  const pitch = 22 * deg;
  const roll = 11 * deg;

  const proj = (latDeg: number, lonDeg: number) => {
    const lat = latDeg * deg;
    const lon = lonDeg * deg;
    const cosL = Math.cos(lat);
    const x0 = r * cosL * Math.cos(lon);
    const y0 = -r * Math.sin(lat);
    const z0 = r * cosL * Math.sin(lon);

    const y1 = y0 * Math.cos(pitch) - z0 * Math.sin(pitch);
    const z1 = y0 * Math.sin(pitch) + z0 * Math.cos(pitch);

    const x2 = x0 * Math.cos(roll) - y1 * Math.sin(roll);
    const y2 = x0 * Math.sin(roll) + y1 * Math.cos(roll);
    return { x: cx + x2, y: cy + y2, z: z1 };
  };

  const paths: string[] = [];
  // Latitude parallels
  for (const lat of [-60, -35, -12, 12, 35, 60]) {
    const seg: string[] = [];
    let drawing = false;
    for (let lon = 0; lon <= 360; lon += 5) {
      const p = proj(lat, lon);
      if (p.z >= -8) {
        seg.push(`${drawing ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
        drawing = true;
      } else {
        drawing = false;
      }
    }
    if (seg.length > 1) paths.push(seg.join(" "));
  }

  // Longitude meridians converging toward upper pole cap
  for (let lon = 0; lon < 360; lon += 30) {
    const seg: string[] = [];
    let drawing = false;
    for (let lat = -88; lat <= 88; lat += 4) {
      const p = proj(lat, lon);
      if (p.z >= -8) {
        seg.push(`${drawing ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
        drawing = true;
      } else {
        drawing = false;
      }
    }
    if (seg.length > 1) paths.push(seg.join(" "));
  }

  return paths;
}

const MOUNTAIN_BANDS = buildMountainBands();
const HORIZON_GLOBE_PATHS = buildHorizonGlobeGrid();

export default function Footer() {
  const [verseIndex, setVerseIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!isHovered) {
      setIsFading(false);
      setVerseIndex(0);
      return;
    }

    let isMounted = true;
    let timerId: NodeJS.Timeout;
    const displayDurations = [300, 1800, 2200];

    const triggerNext = (currentIdx: number) => {
      if (!isMounted) return;
      setIsFading(true);
      timerId = setTimeout(() => {
        if (!isMounted) return;
        const nextIdx = (currentIdx + 1) % VERSES.length;
        setVerseIndex(nextIdx);
        setIsFading(false);

        const nextDuration = nextIdx === 0 ? 1800 : displayDurations[nextIdx];
        timerId = setTimeout(() => {
          triggerNext(nextIdx);
        }, nextDuration);
      }, 200);
    };

    timerId = setTimeout(() => {
      triggerNext(0);
    }, displayDurations[0]);

    return () => {
      isMounted = false;
      clearTimeout(timerId);
    };
  }, [isHovered]);

  return (
    <footer className="relative z-10 font-mono text-xs overflow-hidden bg-transparent">
      {/* IMAGE 5: Starry Sky + Rising Glowing Wireframe Globe + Dense 3D Wireframe Mountains -> Horizon Beam -> Blend to Pure Starry Black */}
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden select-none pointer-events-none pt-6 bg-[linear-gradient(180deg,transparent_0%,rgba(6,13,62,0.55)_30%,rgba(2,5,28,0.92)_76%,#000000_100%)]"
      >
        {/* Starry sky layer behind mountains */}
        <div className="absolute inset-0 patr-starfield opacity-55 pointer-events-none" />

        {/* Wireframe Horizon Scene SVG (Sculpted 3D terrain mesh + horizon globe matching Image 2) */}
        <svg
          viewBox="0 0 1440 340"
          className="w-full h-[200px] sm:h-[280px] md:h-[330px] block relative z-10"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
        >
          <defs>
            <linearGradient id="risingGlobeFill" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#0a1f63" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#0e4ea8" stopOpacity="0.52" />
              <stop offset="85%" stopColor="#0284c7" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.92" />
            </linearGradient>
            <radialGradient id="galaxyNebula" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="22%" stopColor="#dbeafe" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#60a5fa" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </radialGradient>
            <filter id="galaxySoftBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.2" />
            </filter>
            <linearGradient id="horizonBeamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.35" />
              <stop offset="22%" stopColor="#60a5fa" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#e0f2fe" stopOpacity="1" />
              <stop offset="78%" stopColor="#60a5fa" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.35" />
            </linearGradient>
            <filter id="horizonMistBlur" x="-5%" y="-150%" width="110%" height="400%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <clipPath id="aboveHorizonClip">
              <rect x="0" y="0" width="1440" height={HORIZON_Y} />
            </clipPath>
          </defs>

          {/* Tilted Glowing Distant Galaxies matching Image 1 */}
          <g clipPath="url(#aboveHorizonClip)">
            {/* Left luminous tilted galaxy */}
            <g transform="translate(132, 148) rotate(-24)">
              <ellipse cx="0" cy="0" rx="44" ry="11" fill="url(#galaxyNebula)" filter="url(#galaxySoftBlur)" opacity="0.88" />
              <ellipse cx="0" cy="0" rx="22" ry="4.5" fill="url(#galaxyNebula)" opacity="0.95" />
              <circle cx="0" cy="0" r="2.2" fill="#ffffff" opacity="0.95" />
            </g>

            {/* Right prominent tilted elliptical galaxy above ridge & right of globe */}
            <g transform="translate(1224, 96) rotate(-30)">
              <ellipse cx="0" cy="0" rx="74" ry="18" fill="url(#galaxyNebula)" filter="url(#galaxySoftBlur)" opacity="0.92" />
              <ellipse cx="0" cy="0" rx="38" ry="7.5" fill="url(#galaxyNebula)" opacity="0.98" />
              <circle cx="0" cy="0" r="3" fill="#ffffff" opacity="0.98" />
            </g>

            {/* High upper subtle background galaxy */}
            <g transform="translate(525, 52) rotate(-18)">
              <ellipse cx="0" cy="0" rx="32" ry="8" fill="url(#galaxyNebula)" filter="url(#galaxySoftBlur)" opacity="0.65" />
              <ellipse cx="0" cy="0" rx="14" ry="3.2" fill="url(#galaxyNebula)" opacity="0.8" />
            </g>
          </g>

          {/* Rising Blue Wireframe Globe clipped cleanly above the horizon line */}
          <g clipPath="url(#aboveHorizonClip)">
            <circle cx="1005" cy="166" r="136" fill="url(#risingGlobeFill)" />
            <circle cx="1005" cy="166" r="136" stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" />
            {HORIZON_GLOBE_PATHS.map((d, i) => (
              <path
                key={`hg-${i}`}
                d={d}
                stroke="#7dd3fc"
                strokeWidth="0.9"
                opacity="0.44"
              />
            ))}
          </g>

          {/* Painter's-algorithm Back-to-Front 3D Wireframe Mountain Terrain Mesh */}
          <g clipPath="url(#aboveHorizonClip)">
            {MOUNTAIN_BANDS.map((band, idx) => (
              <g key={`mband-${idx}`}>
                {/* Opaque fill occludes globe & lower rear valley lines behind foreground ridges */}
                <path d={band.fillPath} fill="#040826" />
                {band.ribPaths.map((rib, rIdx) => (
                  <path
                    key={`mrib-${idx}-${rIdx}`}
                    d={rib}
                    stroke="#3b82f6"
                    strokeWidth="0.65"
                    opacity={0.28 + (1 - band.depthT) * 0.14}
                  />
                ))}
                <path
                  d={band.ridgePath}
                  stroke={idx === 0 ? "#93c5fd" : "#60a5fa"}
                  strokeWidth={idx === 0 ? "1.15" : "0.75"}
                  opacity={idx === 0 ? 0.65 : 0.34 + (1 - band.depthT) * 0.18}
                />
              </g>
            ))}
          </g>

          {/* Diffused Horizon Mist & Glowing Floor Seam */}
          <rect
            x="0"
            y={HORIZON_Y - 4}
            width="1440"
            height="10"
            fill="url(#horizonBeamGrad)"
            filter="url(#horizonMistBlur)"
            opacity="0.85"
          />
          <rect x="0" y={HORIZON_Y - 1} width="1440" height="2.5" fill="url(#horizonBeamGrad)" opacity="0.9" />

          {/* Perspective Floor Grid Lines fading seamlessly into Pure Black #000000 */}
          {Array.from({ length: 19 }).map((_, i) => {
            const offset = (i - 9) * 95;
            return (
              <line
                key={`pgrid-${i}`}
                x1={720 + offset * 0.65}
                y1={HORIZON_Y + 2}
                x2={720 + offset * 1.45}
                y2="340"
                stroke="#2563eb"
                strokeWidth="0.9"
                opacity="0.28"
              />
            );
          })}
          <line x1="0" y1="302" x2="1440" y2="302" stroke="#1d4ed8" strokeWidth="0.8" opacity="0.24" />
          <line x1="0" y1="322" x2="1440" y2="322" stroke="#1d4ed8" strokeWidth="0.7" opacity="0.14" />
        </svg>
      </div>

      {/* IMAGE 2 SECTION ON PURE BLACK STARRY CANVAS (#000000) */}
      <div className="bg-[#000000] pt-4 pb-12 relative">
        {/* Faint stars blended onto pure black night */}
        <div className="absolute inset-0 patr-starfield opacity-15 pointer-events-none" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Row matching Image 2: ayush singh (left) + live IP / DNS / ISP (right) */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 pb-8 border-b border-white/10 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="font-patr-display text-white tracking-[0.14em] text-sm sm:text-base lowercase drop-shadow-[0_0_12px_rgba(255,255,255,0.24)]">
                <DecryptText text="ayush singh" />
              </div>
            </div>

            <VisitorTelemetry />
          </div>

          {/* Bottom Credits, ASCII Sculpture & Interactive Motto */}
          <div className="pt-8 relative flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 text-[#64748b] text-[11px] min-h-[120px] lg:min-h-[440px]">
            {/* Left: Copyright */}
            <div className="order-2 lg:order-1 text-center lg:text-left whitespace-nowrap lg:pb-3 select-none relative z-10 flex-1">
              © {new Date().getFullYear()} Ayush Singh. All rights reserved.
            </div>

            {/* Center: ASCII Sculpture (original colors on pure black #000000) */}
            <div className="order-1 lg:order-2 lg:absolute lg:inset-x-0 lg:bottom-0 flex items-center justify-center select-none pointer-events-none z-0">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] flex items-center justify-center">
                <img
                  src="/ascii-fate.gif"
                  alt="Cyber ASCII Sculpture"
                  className="w-full h-full object-contain pointer-events-none select-none"
                  draggable={false}
                />
              </div>
            </div>

            {/* Right: Interactive Multilingual Motto / Return to Top Button */}
            <div className="order-3 lg:order-3 relative z-10 flex-1 flex justify-center lg:justify-end lg:pb-3">
              <button
                type="button"
                onClick={scrollToTop}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={() => setIsHovered(true)}
                onTouchEnd={() => setTimeout(() => setIsHovered(false), 3000)}
                onFocus={() => setIsHovered(true)}
                onBlur={() => setIsHovered(false)}
                className="group cursor-pointer focus:outline-none transition-all duration-300 min-h-[2.5rem] w-full sm:w-[440px] lg:w-[440px] py-1 flex items-center justify-center lg:justify-end bg-transparent select-none"
                aria-label="Return to top"
              >
                <span
                  className={`inline-flex items-center gap-2 font-mono tracking-widest transition-all duration-300 pointer-events-none ${
                    isHovered
                      ? "footer-motto-active"
                      : "text-[#f87171]/80 hover:text-[#f87171]"
                  } ${
                    isFading
                      ? "opacity-0 blur-[2px] transform translate-y-0.5"
                      : "opacity-100 blur-0 transform translate-y-0"
                  }`}
                >
                  <span>{VERSES[verseIndex]}</span>
                  <ArrowUp
                    className={`w-3.5 h-3.5 transition-all duration-300 flex-shrink-0 ${
                      isHovered
                        ? "opacity-100 text-[#00d4ff] -translate-y-0.5"
                        : "opacity-0 text-[#f87171]/40 translate-y-0"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

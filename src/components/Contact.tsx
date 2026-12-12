"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface ProjectedSegment {
  d: string;
  front: boolean;
}

const GLOBE_RADIUS = 118.5;
const GLOBE_CENTER = 120;
const DEG = Math.PI / 180;

function projectPoint(
  latDeg: number,
  lonDeg: number,
  pitchDeg: number,
  rollDeg: number
) {
  const lat = latDeg * DEG;
  const lon = lonDeg * DEG;
  const pitch = pitchDeg * DEG;
  const roll = rollDeg * DEG;

  const cosLat = Math.cos(lat);
  const x0 = GLOBE_RADIUS * cosLat * Math.cos(lon);
  const y0 = -GLOBE_RADIUS * Math.sin(lat);
  const z0 = GLOBE_RADIUS * cosLat * Math.sin(lon);

  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y1 = y0 * cosP - z0 * sinP;
  const z1 = y0 * sinP + z0 * cosP;

  const cosR = Math.cos(roll);
  const sinR = Math.sin(roll);
  const x2 = x0 * cosR - y1 * sinR;
  const y2 = x0 * sinR + y1 * cosR;

  return {
    x: GLOBE_CENTER + x2,
    y: GLOBE_CENTER + y2,
    z: z1,
  };
}

function splitHemisphereSegments(
  points: { x: number; y: number; z: number }[]
): ProjectedSegment[] {
  const segments: ProjectedSegment[] = [];
  if (points.length === 0) return segments;

  let currentFront = points[0].z >= 0;
  let cmds: string[] = [`M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];

  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const nextFront = curr.z >= 0;

    if (nextFront !== currentFront) {
      const denom = curr.z - prev.z || 1e-6;
      const t = Math.max(0, Math.min(1, -prev.z / denom));
      const mx = prev.x + (curr.x - prev.x) * t;
      const my = prev.y + (curr.y - prev.y) * t;
      cmds.push(`L${mx.toFixed(1)} ${my.toFixed(1)}`);
      segments.push({ d: cmds.join(" "), front: currentFront });
      cmds = [`M${mx.toFixed(1)} ${my.toFixed(1)}`, `L${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`];
      currentFront = nextFront;
    } else {
      cmds.push(`L${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`);
    }
  }

  if (cmds.length > 1) {
    segments.push({ d: cmds.join(" "), front: currentFront });
  }
  return segments;
}

function buildTiltedEarthGrid(pitchDeg: number, rollDeg: number): ProjectedSegment[] {
  const result: ProjectedSegment[] = [];
  const step = 4;

  // Tilted latitude parallels (true shifted ellipses converging toward poles)
  for (const lat of [-70, -50, -30, -12, 6, 24, 44, 64]) {
    const pts: { x: number; y: number; z: number }[] = [];
    for (let lon = 0; lon <= 360; lon += step) {
      pts.push(projectPoint(lat, lon, pitchDeg, rollDeg));
    }
    result.push(...splitHemisphereSegments(pts));
  }

  // Converging longitude meridians passing through tilted North & South poles
  for (let lon = 0; lon < 360; lon += 20) {
    const pts: { x: number; y: number; z: number }[] = [];
    for (let lat = -90; lat <= 90; lat += step) {
      pts.push(projectPoint(lat, lon, pitchDeg, rollDeg));
    }
    result.push(...splitHemisphereSegments(pts));
  }

  return result;
}

const PRIMARY_GLOBE_SEGMENTS = buildTiltedEarthGrid(28, -36);
const SECONDARY_ORBITAL_SEGMENTS = buildTiltedEarthGrid(-22, 48).filter((s) => s.front);

export default function Contact() {
  const contactLinks = [
    {
      name: "GitHub",
      href: PORTFOLIO_DATA.personal.github,
      icon: GithubIcon,
      target: "_blank",
      rel: "noopener noreferrer",
      hoverIconColor: "group-hover:text-white group-hover:drop-shadow-[0_0_24px_rgba(255,255,255,0.95)]",
      glowBg: "bg-white/25",
      glowHalo: "bg-white/15",
    },
    {
      name: "Email",
      href: `mailto:${PORTFOLIO_DATA.personal.email}`,
      icon: Mail,
      target: undefined,
      rel: undefined,
      hoverIconColor: "group-hover:text-[#ff4466] group-hover:drop-shadow-[0_0_24px_rgba(255,68,102,0.95)]",
      glowBg: "bg-[#ff3366]/25",
      glowHalo: "bg-[#ff3366]/15",
    },
    {
      name: "LinkedIn",
      href: PORTFOLIO_DATA.personal.linkedin,
      icon: LinkedinIcon,
      target: "_blank",
      rel: "noopener noreferrer",
      hoverIconColor: "group-hover:text-[#00d4ff] group-hover:drop-shadow-[0_0_24px_rgba(0,212,255,0.95)]",
      glowBg: "bg-[#00d4ff]/30",
      glowHalo: "bg-[#00d4ff]/15",
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Subtle starry sky speckles matching PATR cosmic backdrop */}
      <div className="absolute inset-0 patr-starfield opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header Outside the Box (matching Image 3 / SecurityNews layout) */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="cartouche-badge mb-3 select-none">TRANSMISSION CHANNEL</div>
          <h2 className="patr-chamfer text-xl sm:text-4xl md:text-5xl font-bold font-patr text-[#030522] bg-[#00d4ff] px-4 sm:px-8 py-2 sm:py-3 tracking-tight inline-block uppercase select-none shadow-[0_0_26px_rgba(0,212,255,0.4)] max-w-full text-center">
            Initiate Contact &amp; Collaboration
          </h2>
        </div>

        {/* Tilted 3D Wireframe Earth Globe + Horizontal Translucent Blue Ribbon matching Globe Diameter */}
        <div className="max-w-5xl mx-auto relative flex flex-col md:flex-row items-center min-h-[210px] md:min-h-0 md:h-[224px]">
          {/* Horizontal Translucent Blue Ribbon exact-height matched to tilted globe diameter */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[112px] right-0 top-[1.5px] bottom-[1.5px] bg-[linear-gradient(90deg,rgba(24,78,158,0.52)_0%,rgba(20,58,132,0.34)_52%,rgba(16,44,110,0.08)_86%,transparent_100%)] pointer-events-none"
          />

          {/* True 3D-Projected Tilted Earth Wireframe SVG */}
          <div
            aria-hidden="true"
            className="w-44 h-44 sm:w-52 sm:h-52 md:w-[224px] md:h-[224px] shrink-0 relative z-10 select-none pointer-events-none drop-shadow-[0_0_18px_rgba(255,255,255,0.28)]"
          >
            <svg viewBox="0 0 240 240" className="w-full h-full" fill="none">
              <defs>
                <clipPath id="patr-earth-clip">
                  <circle cx="120" cy="120" r="119" />
                </clipPath>
              </defs>
              {/* Outer silhouette */}
              <circle cx="120" cy="120" r="118.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.96" />
              <g clipPath="url(#patr-earth-clip)">
                {/* Back hemisphere grid (subtle depth behind front lines) */}
                {PRIMARY_GLOBE_SEGMENTS.filter((s) => !s.front).map((seg, idx) => (
                  <path
                    key={`back-${idx}`}
                    d={seg.d}
                    stroke="#bae6fd"
                    strokeWidth="0.7"
                    opacity="0.32"
                  />
                ))}
                {/* Cross-tilted secondary orbital meridians for Image 1 depth */}
                {SECONDARY_ORBITAL_SEGMENTS.map((seg, idx) => (
                  <path
                    key={`orbit-${idx}`}
                    d={seg.d}
                    stroke="#e0f2fe"
                    strokeWidth="0.8"
                    opacity="0.48"
                  />
                ))}
                {/* Front hemisphere bright wireframe grid (clear tilted pole & latitude curvature) */}
                {PRIMARY_GLOBE_SEGMENTS.filter((s) => s.front).map((seg, idx) => (
                  <path
                    key={`front-${idx}`}
                    d={seg.d}
                    stroke="#ffffff"
                    strokeWidth="1.15"
                    opacity="0.92"
                  />
                ))}
              </g>
            </svg>
          </div>

          {/* Enlarged Pure Contact Icons Inside Horizontal Ribbon - No Boxes, Glowing Halo on Hover */}
          <div className="relative z-10 flex-1 w-full py-8 px-4 sm:px-6 md:pl-8 md:pr-16 flex items-center justify-center bg-[linear-gradient(180deg,rgba(24,78,158,0.4)_0%,rgba(16,44,110,0.12)_85%,transparent_100%)] md:bg-none">
            <div className="flex items-center justify-center gap-10 sm:gap-16 md:gap-20">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.target}
                    rel={item.rel}
                    aria-label={item.name}
                    className="group relative p-4 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-115 focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${item.glowBg}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${item.glowHalo}`}
                    />
                    <Icon
                      className={`w-14 h-14 sm:w-16 sm:h-16 md:w-[68px] md:h-[68px] text-[#c8d6f0] ${item.hoverIconColor} relative z-10 transition-all duration-300`}
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

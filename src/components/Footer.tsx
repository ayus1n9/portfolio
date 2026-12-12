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

        {/* Wireframe Horizon Scene SVG */}
        <svg
          viewBox="0 0 1440 340"
          className="w-full h-[180px] sm:h-[260px] md:h-[310px] block relative z-10"
          preserveAspectRatio="xMidYMax slice"
          fill="none"
        >
          <defs>
            <radialGradient id="risingGlobeGlow" cx="50%" cy="62%" r="52%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#1d4ed8" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#08164f" stopOpacity="0.25" />
            </radialGradient>
            <linearGradient id="meteorLeft" x1="0" y1="0" x2="1" y2="0.6">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="horizonBeamGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.3" />
              <stop offset="25%" stopColor="#60a5fa" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#bae6fd" stopOpacity="1" />
              <stop offset="75%" stopColor="#60a5fa" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Subtle shooting stars / meteors in starry sky (from Image 5) */}
          <line x1="120" y1="138" x2="178" y2="112" stroke="url(#meteorLeft)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="1150" y1="95" x2="1235" y2="56" stroke="url(#meteorLeft)" strokeWidth="2.8" strokeLinecap="round" />

          {/* Glowing Blue Wireframe Sphere rising behind Mountain Ridge */}
          <g>
            <circle cx="980" cy="185" r="118" fill="url(#risingGlobeGlow)" />
            <circle cx="980" cy="185" r="118" stroke="#60a5fa" strokeWidth="1.2" opacity="0.85" />
            <ellipse cx="980" cy="185" rx="38" ry="118" stroke="#93c5fd" strokeWidth="0.85" opacity="0.55" />
            <ellipse cx="980" cy="185" rx="76" ry="118" stroke="#93c5fd" strokeWidth="0.85" opacity="0.5" />
            <ellipse cx="980" cy="185" rx="102" ry="118" stroke="#93c5fd" strokeWidth="0.7" opacity="0.4" />
            <ellipse cx="980" cy="185" rx="118" ry="26" stroke="#bae6fd" strokeWidth="0.8" opacity="0.48" />
            <ellipse cx="980" cy="185" rx="118" ry="62" stroke="#bae6fd" strokeWidth="0.8" opacity="0.42" />
            <line x1="862" y1="185" x2="1098" y2="185" stroke="#bae6fd" strokeWidth="0.85" opacity="0.55" />
          </g>

          {/* Dark opaque mountain silhouette backing so globe sinks smoothly behind ridge */}
          <path
            d="M0 245 Q 140 218, 250 185 T 470 155 Q 610 175, 740 205 T 960 180 Q 1120 150, 1260 205 T 1440 232 L 1440 286 L 0 286 Z"
            fill="#030724"
          />

          {/* Dense Layered 3D Wireframe Mountain Contour Ridges */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((layer) => {
            const dy = layer * 10;
            const amp = 1 - layer * 0.08;
            return (
              <path
                key={`ridge-${layer}`}
                d={`M0 ${252 + dy * 0.4} Q 160 ${210 + dy * 0.6}, 340 ${178 + dy * 0.85 * amp} T 680 ${192 + dy * 0.7} T 1040 ${175 + dy * 0.85 * amp} T 1440 ${235 + dy * 0.45}`}
                stroke={layer < 3 ? "#60a5fa" : "#2a3bff"}
                strokeWidth={layer === 0 ? "1.3" : "0.85"}
                opacity={0.78 - layer * 0.07}
              />
            );
          })}

          {/* Wireframe Mountain Vertical/Diagonal Cross Ribs */}
          {Array.from({ length: 28 }).map((_, i) => {
            const x = i * 54 - 10;
            const peakOffset = Math.sin(i * 0.48) * 32;
            return (
              <path
                key={`rib-${i}`}
                d={`M${x} 285 Q ${x + 14} ${235 - peakOffset}, ${x + 28} ${190 - peakOffset * 0.8}`}
                stroke="#3b82f6"
                strokeWidth="0.7"
                opacity="0.4"
              />
            );
          })}

          {/* Glowing Horizontal Horizon Floor Divider Beam */}
          <rect x="0" y="282" width="1440" height="4" fill="url(#horizonBeamGrad)" />
          <rect x="0" y="276" width="1440" height="14" fill="#38bdf8" opacity="0.18" />

          {/* Perspective Grid Lines fading seamlessly into Pure Black #000000 */}
          {Array.from({ length: 19 }).map((_, i) => {
            const offset = (i - 9) * 95;
            return (
              <line
                key={`pgrid-${i}`}
                x1={720 + offset * 0.65}
                y1="286"
                x2={720 + offset * 1.45}
                y2="340"
                stroke="#2563eb"
                strokeWidth="0.9"
                opacity="0.32"
              />
            );
          })}
          <line x1="0" y1="302" x2="1440" y2="302" stroke="#1d4ed8" strokeWidth="0.8" opacity="0.28" />
          <line x1="0" y1="322" x2="1440" y2="322" stroke="#1d4ed8" strokeWidth="0.7" opacity="0.18" />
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
              <div className="font-bold text-white tracking-widest text-sm">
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

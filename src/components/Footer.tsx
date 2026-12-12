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
    <footer className="border-t border-[#2a3bff]/45 bg-[linear-gradient(180deg,rgba(4,7,40,0.8)_0%,#02011c_100%)] py-12 relative z-10 font-mono text-xs overflow-hidden">
      {/* PATR Wireframe Horizon Grid & Wireframe Globe Background SVG */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[320px] pointer-events-none opacity-45 overflow-hidden select-none"
      >
        <div className="absolute inset-x-0 bottom-0 h-[180px] patr-perspective-grid [mask-image:linear-gradient(to_top,black_20%,transparent_100%)]" />
        <svg viewBox="0 0 1200 320" className="w-full h-full" preserveAspectRatio="xMidYMax slice" fill="none">
          {/* Wireframe Globe Silhouette */}
          <circle cx="600" cy="240" r="145" stroke="#2a3bff" strokeWidth="1" opacity="0.55" />
          <ellipse cx="600" cy="240" rx="85" ry="145" stroke="#00d4ff" strokeWidth="0.9" opacity="0.38" />
          <ellipse cx="600" cy="240" rx="35" ry="145" stroke="#2a3bff" strokeWidth="0.8" opacity="0.4" />
          <ellipse cx="600" cy="240" rx="145" ry="55" stroke="#00d4ff" strokeWidth="0.9" opacity="0.38" />
          <line x1="455" y1="240" x2="745" y2="240" stroke="#00d4ff" strokeWidth="0.9" opacity="0.4" />
          {/* Wireframe Terrain Horizon */}
          <path d="M0 280 Q 240 210, 480 265 T 960 250 T 1200 285" stroke="#2a3bff" strokeWidth="1.2" opacity="0.65" />
          <path d="M0 300 Q 300 245, 600 280 T 1200 305" stroke="#00d4ff" strokeWidth="0.9" opacity="0.35" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Row: Identity + Live Visitor Telemetry HUD Bar */}
        <div className="patr-chamfer-sm bg-[#060f3d]/70 border border-[#2a3bff]/50 px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 mb-6 text-center md:text-left shadow-[0_0_24px_rgba(42,59,255,0.2)]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#00d4ff] rotate-45 shadow-[0_0_8px_#00d4ff]" aria-hidden="true" />
            <div className="font-patr font-bold text-white tracking-[0.22em] text-sm uppercase">
              <DecryptText text="ayush singh" />
            </div>
          </div>

          <VisitorTelemetry />
        </div>

        {/* Bottom Credits, ASCII Sculpture & Interactive Motto */}
        <div className="pt-4 relative flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6 text-[#8ca4d0] text-[11px] min-h-[120px] lg:min-h-[420px]">
          {/* Left: Copyright */}
          <div className="order-2 lg:order-1 text-center lg:text-left whitespace-nowrap lg:pb-3 select-none relative z-10 flex-1">
            © {new Date().getFullYear()} Ayush Singh. All rights reserved.
          </div>

          {/* Center: ASCII Sculpture (Original colors preserved) */}
          <div className="order-1 lg:order-2 lg:absolute lg:inset-x-0 lg:bottom-0 flex items-center justify-center select-none pointer-events-none z-0">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[400px] lg:h-[400px] flex items-center justify-center">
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
                    : "text-[#7dd3fc]/85 hover:text-[#00d4ff]"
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
                      : "opacity-0 text-[#00d4ff]/40 translate-y-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface CyberpunkHeroProps {
  onOpenDos: () => void;
}

export default function CyberpunkHero({ onOpenDos }: CyberpunkHeroProps) {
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
        {/* Starfield overlay */}
        <div className="absolute inset-0 patr-starfield opacity-55 pointer-events-none" aria-hidden="true" />

        {/* Atmospheric Cosmic Planet in Backdrop */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-8 right-12 md:right-24 w-44 h-44 md:w-56 md:h-56 rounded-full bg-[radial-gradient(circle_at_32%_28%,#1c4294_0%,#0b1a52_48%,#030626_85%)] opacity-60 pointer-events-none shadow-[inset_-14px_-14px_30px_rgba(2,1,31,0.9)]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-14 left-12 w-20 h-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,#1a3578_0%,#05092e_75%)] opacity-55 pointer-events-none"
        />

        {/* Top Mini Nav Strip inside Frame (matching PATR header bar) */}
        <div className="relative z-10 px-4 sm:px-8 pt-5 pb-4 flex items-center justify-between gap-3 border-b border-[#2a3bff]/25">
          <div className="flex items-center gap-3 text-[#9eb2d8] text-xs font-patr tracking-[0.2em]">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors"
            >
              GITHUB
            </a>
            <span className="text-[#2a3bff]" aria-hidden="true">/</span>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00d4ff] transition-colors"
            >
              LINKEDIN
            </a>
          </div>

          <span className="font-patr font-bold tracking-[0.28em] text-white text-xs sm:text-sm uppercase hidden sm:inline">
            AYUSH SINGH
          </span>

          <button
            type="button"
            onClick={onOpenDos}
            className="patr-chamfer-sm bg-[#00d4ff] hover:bg-[#55eaff] text-[#030522] font-patr font-bold text-[11px] tracking-[0.14em] uppercase px-3.5 py-1.5 transition-colors cursor-pointer"
          >
            AYUSH-DOS &gt;
          </button>
        </div>

        {/* Centerpiece Cosmic Hero Copy & Sci-Fi Silhouettes */}
        <div className="relative z-10 px-4 sm:px-10 pt-10 pb-20 sm:pt-14 sm:pb-24 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Sci-Fi Hovercraft & Tower SVG Illustration (PATR Visual Language) */}
          <div className="hidden md:flex items-end justify-center w-[280px] lg:w-[320px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 300 210" className="w-full h-auto drop-shadow-[0_0_24px_rgba(0,212,255,0.28)]" fill="none">
              {/* Observation Spire */}
              <polygon points="56,195 66,75 74,75 84,195" fill="#182b78" />
              <ellipse cx="70" cy="68" rx="28" ry="8" fill="#2a3bff" />
              <ellipse cx="70" cy="65" rx="20" ry="5" fill="#70b5ff" opacity="0.65" />
              <rect x="68" y="34" width="4" height="30" fill="#2a3bff" />
              {/* Hovercraft Silhouette with Cyan Underglow */}
              <ellipse cx="195" cy="140" rx="52" ry="12" fill="#00d4ff" opacity="0.22" />
              <path d="M135 124 L172 95 L235 88 L268 106 L250 128 L160 132 Z" fill="#1b3a96" stroke="#00d4ff" strokeWidth="1.5" />
              <path d="M168 104 L218 99 L232 108 L175 113 Z" fill="#00d4ff" opacity="0.85" />
              <polygon points="142,126 172,124 156,138" fill="#00d4ff" />
              <polygon points="212,128 242,124 226,138" fill="#00d4ff" />
              {/* Subtle thruster trail */}
              <path d="M138 124 L60 142 L134 130 Z" fill="url(#patrTrail)" opacity="0.65" />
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

              <a
                href="#news"
                className="patr-chamfer-sm border border-[#2a3bff] hover:border-[#00d4ff] bg-[#060e3b]/80 text-[#c8d6f0] hover:text-white font-patr font-semibold text-xs tracking-[0.16em] uppercase px-5 py-2.5 transition-colors"
              >
                LIVE THREAT WIRE &gt;
              </a>
            </div>
          </div>

          {/* Right Crystalline Sci-Fi Spire SVG */}
          <div className="hidden lg:flex items-end justify-end w-[110px] shrink-0 select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 120 220" className="w-full h-auto" fill="none">
              <polygon points="75,12 96,210 38,210 62,48" fill="#132674" stroke="#2a3bff" strokeWidth="1.2" />
              <polygon points="75,12 96,210 74,210" fill="#233fc7" opacity="0.6" />
              <rect x="64" y="102" width="12" height="3" fill="#00d4ff" />
              <rect x="61" y="128" width="8" height="2" fill="#00d4ff" />
              <rect x="67" y="152" width="10" height="3" fill="#00d4ff" />
            </svg>
          </div>
        </div>

        {/* Glowing Electric Royal Blue Horizon Floor (matching PATR Hero) */}
        <div
          aria-hidden="true"
          className="h-5 w-full bg-[linear-gradient(180deg,rgba(42,59,255,0.18)_0%,#2a3bff_85%,#00d4ff_100%)] shadow-[0_-6px_30px_rgba(42,59,255,0.65)]"
        />
      </div>
    </section>
  );
}

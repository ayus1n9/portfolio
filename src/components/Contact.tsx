"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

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
      {/* Subtle starry sky speckles matching PATR Image 3 backdrop */}
      <div className="absolute inset-0 patr-starfield opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Image 3 Exact Composition: White Wireframe Sphere on left overlapping Horizontal Translucent Blue Fade Strip */}
        <div className="relative flex flex-col md:flex-row items-center min-h-[210px] sm:min-h-[224px]">
          {/* Horizontal Translucent Blue Ribbon starting cleanly from behind the center of the globe */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[112px] right-0 inset-y-0 bg-[linear-gradient(90deg,rgba(24,78,158,0.52)_0%,rgba(20,58,132,0.34)_52%,rgba(16,44,110,0.08)_86%,transparent_100%)] pointer-events-none"
          />

          {/* Intricate Bright White Wireframe Sphere SVG (dense criss-cross geodesic weave matching Image 3) */}
          <div
            aria-hidden="true"
            className="w-44 h-44 sm:w-52 sm:h-52 md:w-[224px] md:h-[224px] shrink-0 relative z-10 select-none pointer-events-none drop-shadow-[0_0_18px_rgba(255,255,255,0.28)]"
          >
            <svg viewBox="0 0 240 240" className="w-full h-full" fill="none">
              <defs>
                <clipPath id="patr-globe-clip">
                  <circle cx="120" cy="120" r="109" />
                </clipPath>
              </defs>
              {/* Outer sphere silhouette */}
              <circle cx="120" cy="120" r="108" stroke="#ffffff" strokeWidth="1.35" opacity="0.96" />
              <circle cx="120" cy="120" r="105.5" stroke="#e0f2fe" strokeWidth="0.7" opacity="0.7" />
              <g clipPath="url(#patr-globe-clip)">
                {/* Primary dense 44° geodesic family (matching Image 3 diagonal weave) */}
                <ellipse cx="120" cy="120" rx="108" ry="12" stroke="#ffffff" strokeWidth="1.15" opacity="0.92" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="30" stroke="#ffffff" strokeWidth="1.05" opacity="0.88" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="50" stroke="#f8fafc" strokeWidth="1" opacity="0.82" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="70" stroke="#e2e8f0" strokeWidth="0.9" opacity="0.74" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="88" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.64" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="100" stroke="#bae6fd" strokeWidth="0.75" opacity="0.54" transform="rotate(44 120 120)" />

                {/* Orthogonal -44° meridian family for full diamond grid weave */}
                <ellipse cx="120" cy="120" rx="12" ry="108" stroke="#ffffff" strokeWidth="1.15" opacity="0.92" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="30" ry="108" stroke="#ffffff" strokeWidth="1.05" opacity="0.88" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="50" ry="108" stroke="#f8fafc" strokeWidth="1" opacity="0.82" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="70" ry="108" stroke="#e2e8f0" strokeWidth="0.9" opacity="0.74" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="88" ry="108" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.64" transform="rotate(44 120 120)" />
                <ellipse cx="120" cy="120" rx="100" ry="108" stroke="#bae6fd" strokeWidth="0.75" opacity="0.54" transform="rotate(44 120 120)" />

                {/* Secondary shifted orbital planes for Image 3 spherical complexity */}
                <ellipse cx="120" cy="120" rx="108" ry="22" stroke="#ffffff" strokeWidth="0.95" opacity="0.76" transform="rotate(-18 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="58" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.62" transform="rotate(-18 120 120)" />
                <ellipse cx="120" cy="120" rx="22" ry="108" stroke="#ffffff" strokeWidth="0.95" opacity="0.76" transform="rotate(-14 120 120)" />
                <ellipse cx="120" cy="120" rx="58" ry="108" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.62" transform="rotate(-14 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="40" stroke="#f1f5f9" strokeWidth="0.8" opacity="0.58" transform="rotate(14 120 120)" />
                <ellipse cx="120" cy="120" rx="40" ry="108" stroke="#f1f5f9" strokeWidth="0.8" opacity="0.58" transform="rotate(72 120 120)" />
                <ellipse cx="120" cy="120" rx="108" ry="78" stroke="#bae6fd" strokeWidth="0.75" opacity="0.48" transform="rotate(66 120 120)" />
              </g>
            </svg>
          </div>

          {/* Image 1 Banner Heading + Larger Contact Icons inside Image 3 Horizontal Ribbon */}
          <div className="relative z-10 flex-1 w-full py-6 px-4 sm:px-6 md:pl-10 md:pr-8 flex flex-col items-center md:items-start text-center md:text-left bg-[linear-gradient(180deg,rgba(24,78,158,0.4)_0%,rgba(16,44,110,0.12)_85%,transparent_100%)] md:bg-none">
            <div className="w-full flex flex-col items-center">
              <div className="cartouche-badge mb-3 select-none">TRANSMISSION CHANNEL</div>

              <h2 className="patr-chamfer text-base sm:text-xl md:text-2xl lg:text-[26px] font-bold font-patr text-[#030522] bg-[#00d4ff] px-4 sm:px-6 py-2 sm:py-2.5 tracking-tight inline-block uppercase select-none shadow-[0_0_26px_rgba(0,212,255,0.4)] mb-6 max-w-full text-center">
                Initiate Contact &amp; Collaboration
              </h2>

              {/* Larger Pure Contact Icons - No Boxes, Glowing Halo on Hover */}
              <div className="flex items-center justify-center gap-10 sm:gap-14">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target={item.target}
                      rel={item.rel}
                      aria-label={item.name}
                      className="group relative p-3.5 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-115 focus:outline-none"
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
                        className={`w-12 h-12 sm:w-14 sm:h-14 text-[#c8d6f0] ${item.hoverIconColor} relative z-10 transition-all duration-300`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

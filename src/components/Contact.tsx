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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Image 3 Exact Composition: White Wireframe Sphere on left overlapping Horizontal Translucent Blue Fade Strip */}
        <div className="relative flex flex-col md:flex-row items-center min-h-[210px] sm:min-h-[224px]">
          {/* Horizontal Translucent Blue Ribbon starting cleanly from behind the center of the globe */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[112px] right-0 inset-y-0 bg-[linear-gradient(90deg,rgba(24,78,158,0.52)_0%,rgba(20,58,132,0.34)_52%,rgba(16,44,110,0.08)_86%,transparent_100%)] pointer-events-none"
          />

          {/* Intricate Bright White Wireframe Sphere SVG (dense multi-ring pattern from Image 3) */}
          <div
            aria-hidden="true"
            className="w-44 h-44 sm:w-52 sm:h-52 md:w-[224px] md:h-[224px] shrink-0 relative z-10 select-none pointer-events-none drop-shadow-[0_0_16px_rgba(255,255,255,0.22)]"
          >
            <svg viewBox="0 0 240 240" className="w-full h-full" fill="none">
              <circle cx="120" cy="120" r="108" stroke="#ffffff" strokeWidth="1.25" opacity="0.92" />
              <circle cx="120" cy="120" r="106" stroke="#bae6fd" strokeWidth="0.6" opacity="0.55" />
              {/* Primary tilted orbital wireframe rings */}
              <ellipse cx="120" cy="120" rx="108" ry="24" stroke="#ffffff" strokeWidth="1.05" opacity="0.88" transform="rotate(-24 120 120)" />
              <ellipse cx="120" cy="120" rx="108" ry="52" stroke="#f1f5f9" strokeWidth="0.95" opacity="0.78" transform="rotate(-24 120 120)" />
              <ellipse cx="120" cy="120" rx="108" ry="78" stroke="#e2e8f0" strokeWidth="0.85" opacity="0.66" transform="rotate(-24 120 120)" />
              <ellipse cx="120" cy="120" rx="108" ry="96" stroke="#cbd5e1" strokeWidth="0.7" opacity="0.5" transform="rotate(-24 120 120)" />
              {/* Cross-axis meridian wireframe rings */}
              <ellipse cx="120" cy="120" rx="26" ry="108" stroke="#ffffff" strokeWidth="1.05" opacity="0.88" transform="rotate(22 120 120)" />
              <ellipse cx="120" cy="120" rx="54" ry="108" stroke="#f1f5f9" strokeWidth="0.95" opacity="0.78" transform="rotate(22 120 120)" />
              <ellipse cx="120" cy="120" rx="82" ry="108" stroke="#e2e8f0" strokeWidth="0.85" opacity="0.64" transform="rotate(22 120 120)" />
              {/* Secondary diagonal geodesic weave */}
              <ellipse cx="120" cy="120" rx="108" ry="38" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.68" transform="rotate(42 120 120)" />
              <ellipse cx="120" cy="120" rx="108" ry="66" stroke="#bae6fd" strokeWidth="0.75" opacity="0.52" transform="rotate(42 120 120)" />
              <ellipse cx="120" cy="120" rx="36" ry="108" stroke="#e0f2fe" strokeWidth="0.85" opacity="0.68" transform="rotate(-46 120 120)" />
            </svg>
          </div>

          {/* Sleek Content Inside Horizontal Ribbon (matching Image 3 refined white typography) */}
          <div className="relative z-10 flex-1 w-full py-5 px-4 sm:px-6 md:pl-10 md:pr-8 flex flex-col items-center md:items-start text-center md:text-left bg-[linear-gradient(180deg,rgba(24,78,158,0.4)_0%,rgba(16,44,110,0.12)_85%,transparent_100%)] md:bg-none">
            <div className="cartouche-badge mb-2 select-none">TRANSMISSION CHANNEL</div>

            <h2 className="font-patr font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-wide mb-2">
              Initiate Contact &amp; Collaboration
            </h2>

            <p className="text-xs sm:text-sm text-[#9eb2d8] leading-relaxed max-w-xl mb-5">
              Open for Cybersecurity Internships, Red Team &amp; SOC Analyst Roles. Connect directly below.
            </p>

            {/* Pure Contact Icons - No Boxes, Glowing Halo on Hover */}
            <div className="flex items-center justify-center md:justify-start gap-8 sm:gap-12">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.target}
                    rel={item.rel}
                    aria-label={item.name}
                    className="group relative p-3 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-115 focus:outline-none"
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
                      className={`w-9 h-9 sm:w-11 sm:h-11 text-[#c8d6f0] ${item.hoverIconColor} relative z-10 transition-all duration-300`}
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

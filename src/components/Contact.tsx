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
      {/* Subtle starry sky speckles matching PATR Image 4 backdrop */}
      <div className="absolute inset-0 patr-starfield opacity-35 pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Image 4 Motif: Wireframe Spherical Globe overlapping Translucent Horizontal Fade Banner */}
        <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-10 py-8 sm:py-12 px-4 sm:px-8 md:pl-36 rounded-xl overflow-visible bg-[linear-gradient(90deg,rgba(24,78,158,0.42)_0%,rgba(16,48,118,0.2)_68%,transparent_100%)]">
          {/* Wireframe Geodesic Sphere SVG (from Image 4) */}
          <div
            aria-hidden="true"
            className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 md:absolute md:-left-10 md:top-1/2 md:-translate-y-1/2 shrink-0 select-none pointer-events-none drop-shadow-[0_0_18px_rgba(120,210,255,0.3)]"
          >
            <svg viewBox="0 0 220 220" className="w-full h-full" fill="none">
              <circle cx="110" cy="110" r="98" stroke="#dbeafe" strokeWidth="1.2" opacity="0.9" />
              <circle cx="110" cy="110" r="96" stroke="#38bdf8" strokeWidth="0.6" opacity="0.45" />
              {/* Woven multi-angle wireframe ellipses matching Image 4 sphere */}
              <ellipse cx="110" cy="110" rx="98" ry="34" stroke="#e2e8f0" strokeWidth="1" opacity="0.82" transform="rotate(-18 110 110)" />
              <ellipse cx="110" cy="110" rx="98" ry="62" stroke="#e2e8f0" strokeWidth="0.95" opacity="0.72" transform="rotate(-18 110 110)" />
              <ellipse cx="110" cy="110" rx="98" ry="82" stroke="#93c5fd" strokeWidth="0.8" opacity="0.55" transform="rotate(-18 110 110)" />
              <ellipse cx="110" cy="110" rx="34" ry="98" stroke="#e2e8f0" strokeWidth="1" opacity="0.82" transform="rotate(24 110 110)" />
              <ellipse cx="110" cy="110" rx="64" ry="98" stroke="#e2e8f0" strokeWidth="0.95" opacity="0.72" transform="rotate(24 110 110)" />
              <ellipse cx="110" cy="110" rx="84" ry="98" stroke="#93c5fd" strokeWidth="0.8" opacity="0.55" transform="rotate(24 110 110)" />
              <ellipse cx="110" cy="110" rx="98" ry="48" stroke="#bae6fd" strokeWidth="0.9" opacity="0.6" transform="rotate(52 110 110)" />
              <ellipse cx="110" cy="110" rx="98" ry="20" stroke="#ffffff" strokeWidth="0.9" opacity="0.7" transform="rotate(-48 110 110)" />
              <ellipse cx="110" cy="110" rx="46" ry="98" stroke="#bae6fd" strokeWidth="0.85" opacity="0.6" transform="rotate(-42 110 110)" />
            </svg>
          </div>

          {/* Right Content inside Banner: Pattern without '6', Heading, and 3 Glowing Icons */}
          <div className="flex-1 flex flex-col items-center text-center w-full">
            <div className="cartouche-badge mb-3 select-none">TRANSMISSION CHANNEL</div>
            <h2 className="patr-chamfer text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-patr text-[#030522] bg-[#00d4ff] px-5 sm:px-9 py-2.5 sm:py-3.5 tracking-wide inline-block uppercase select-none shadow-[0_0_28px_rgba(0,212,255,0.45)] max-w-full text-center mb-8 sm:mb-10">
              Initiate Contact &amp; Collaboration
            </h2>

            {/* Pure Contact Icons - No Boxes, Glowing Halo on Hover */}
            <div className="flex items-center justify-center gap-8 sm:gap-16 md:gap-20 py-2">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.target}
                    rel={item.rel}
                    aria-label={item.name}
                    className="group relative p-4 sm:p-5 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-115 focus:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${item.glowBg}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${item.glowHalo}`}
                    />
                    <Icon
                      className={`w-14 h-14 sm:w-16 sm:h-16 text-[#c8d6f0]/85 ${item.hoverIconColor} relative z-10 transition-all duration-300`}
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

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
    <section id="contact" className="py-20 sm:py-24 border-t border-[#2a3bff]/35 relative overflow-hidden">
      {/* Electric Cobalt / Cyan ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[720px] h-[340px] bg-[#2a3bff]/15 blur-[150px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header in PATR Chamfered Cyberpunk HUD Style */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
          <div className="cartouche-badge mb-3 select-none">06 // TRANSMISSION CHANNEL</div>
          <h2 className="patr-chamfer text-xl sm:text-4xl md:text-5xl font-bold font-patr text-[#030522] bg-[#00d4ff] px-5 sm:px-9 py-2.5 sm:py-3.5 tracking-wide inline-block uppercase select-none shadow-[0_0_32px_rgba(0,212,255,0.45)] max-w-full text-center">
            Initiate Contact &amp; Collaboration
          </h2>
        </div>

        {/* Contact Icons Only - No Boxes, Glowing Background on Hover */}
        <div className="flex items-center justify-center gap-8 sm:gap-16 md:gap-20 py-6 sm:py-8">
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
                  className={`w-14 h-14 sm:w-16 sm:h-16 text-[#c8d6f0]/80 ${item.hoverIconColor} relative z-10 transition-all duration-300`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

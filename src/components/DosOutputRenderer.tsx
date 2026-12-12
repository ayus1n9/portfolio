"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { DosEntryData, DosLineTone } from "@/lib/dosEngine";

const ASCII_HERO_DESKTOP = `    ___   __  __  __  __   _____   __  __       _____   ____   _   __  ______   __  __
   /   |  \\ \\/ / / / / /  / ___/  / / / /      / ___/  /  _/  / | / / / ____/  / / / /
  / /| |   \\  / / / / /   \\__ \\  / /_/ /       \\__ \\   / /   /  |/ / / / __   / /_/ / 
 / ___ |   / / / /_/ /   ___/ / / __  /       ___/ / _/ /   / /|  / / /_/ /  / __  /  
/_/  |_|  /_/  \\____/   /____/ /_/ /_/       /____/ /___/  /_/ |_/  \\____/  /_/ /_/   `;

const ASCII_HERO_MOBILE = `    ___   __  __  __  __   _____   __  __
   /   |  \\ \\/ / / / / /  / ___/  / / / /
  / /| |   \\  / / / / /   \\__ \\  / /_/ / 
 / ___ |   / / / /_/ /   ___/ / / __  /  
/_/  |_|  /_/  \\____/   /____/ /_/ /_/   

   _____   ____   _   __  ______   __  __
  / ___/  /  _/  / | / / / ____/  / / / /
  \\__ \\   / /   /  |/ / / / __   / /_/ / 
 ___/ / _/ /   / /|  / / /_/ /  / __  /  
/____/ /___/  /_/ |_/  \\____/  /_/ /_/   `;

export interface ConsoleTheme {
  id: string;
  label: string;
  bg: string;
  text: string;
  accent: string;
  muted: string;
}

function toneClass(tone: DosLineTone | undefined, theme: ConsoleTheme): string {
  switch (tone) {
    case "bright":
      return "text-white font-bold";
    case "green":
      return "text-[#55FF55]";
    case "cyan":
      return "text-[#55FFFF]";
    case "amber":
      return "text-[#FFFF55]";
    case "red":
      return "text-[#FF5555] font-bold";
    case "dim":
      return "text-[#808080]";
    default:
      return "";
  }
}

interface DosOutputRendererProps {
  entry: DosEntryData;
  theme: ConsoleTheme;
  onRunCommand: (cmd: string) => void;
  onSyncMedia?: () => void;
  isSyncingMedia?: boolean;
  reducedMotion?: boolean;
}

export default function DosOutputRenderer({
  entry,
  theme,
  onRunCommand,
  onSyncMedia,
  isSyncingMedia = false,
  reducedMotion = false,
}: DosOutputRendererProps) {
  if (entry.kind === "welcome") {
    return (
      <div className="space-y-3 pb-2 border-b border-[#333333]">
        <div className="space-y-0.5">
          <div className="text-white font-bold">AYUSH-DOS [Version 2026.1]</div>
          <div>(C) Copyright 2026 Ayush Singh. All rights reserved.</div>
        </div>

        {/* Scaled ASCII Banner + Original Color ascii-fate.gif from Image 2 */}
        <div className="pt-1 flex flex-col items-start gap-2 max-w-full">
          <h1 className="m-0 p-0 max-w-full">
            <span className="sr-only">AYUSH SINGH — Cyber Security Researcher &amp; Toolmaker</span>
            <pre
              aria-hidden="true"
              className="hidden md:block font-dos text-[9px] lg:text-[10.5px] leading-[1.15] text-[#55FF55] whitespace-pre overflow-x-auto max-w-full select-none"
            >
              {ASCII_HERO_DESKTOP}
            </pre>
            <pre
              aria-hidden="true"
              className="block md:hidden font-dos text-[6.5px] xs:text-[8px] sm:text-[9px] leading-[1.15] text-[#55FF55] whitespace-pre overflow-x-auto max-w-full select-none"
            >
              {ASCII_HERO_MOBILE}
            </pre>
          </h1>

          <p className="text-[#55FFFF] tracking-wide font-bold">
            Investigating threats • Building tools • Engineering security
          </p>

          {/* Animated ASCII Sculpture from Image 2 in original colours */}
          <div className="my-1.5 sm:my-2 flex flex-col sm:flex-row items-center sm:items-end gap-3 sm:gap-4 border border-[#333333] bg-[#000000] p-2.5 sm:p-3 w-full">
            <div className="shrink-0 flex items-center justify-center bg-[#000000]">
              <img
                src="/ascii-fate.gif"
                alt="Cyber ASCII Sculpture"
                className="w-32 h-32 sm:w-44 sm:h-44 object-contain select-none"
                draggable={false}
              />
            </div>
            <div className="space-y-1.5 sm:space-y-2 text-[0.92em] min-w-0 flex-1">
              <div className="text-white font-bold">
                OPERATOR: {PORTFOLIO_DATA.personal.name} (@{PORTFOLIO_DATA.personal.handle})
              </div>
              <div className="text-[#C0C0C0]">{PORTFOLIO_DATA.personal.roleTitle} • {PORTFOLIO_DATA.personal.location}</div>
              <div className="text-[#FFFF55]">
                {PORTFOLIO_DATA.personal.quickStats.map((s) => `${s.label}: ${s.value}`).join(" | ")}
              </div>
              {reducedMotion && (
                <div className="text-[#808080] text-[0.85em]">
                  [Reduced motion preference active]
                </div>
              )}
              <div className="pt-1 hidden sm:flex flex-wrap gap-1.5">
                {["HELP", "DIR", "ABOUT", "EXPERIENCE", "PROJECTS", "ARSENAL", "MEDIA", "CONTACT", "RESUME"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => onRunCommand(cmd)}
                    className="px-2 py-0.5 bg-[#1a1a1a] hover:bg-[#55FF55] hover:text-black border border-[#555555] text-[#55FF55] font-dos text-[0.9em] cursor-pointer transition-none"
                  >
                    [{cmd}]
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[#C0C0C0]">
            Type <button type="button" onClick={() => onRunCommand("HELP")} className="underline text-[#55FF55] hover:text-white cursor-pointer">HELP</button>,{" "}
            <button type="button" onClick={() => onRunCommand("DIR")} className="underline text-[#55FF55] hover:text-white cursor-pointer">DIR</button>, or{" "}
            <button type="button" onClick={() => onRunCommand("whoami")} className="underline text-[#55FF55] hover:text-white cursor-pointer">whoami</button>, or use the desktop icons &amp; toolbar buttons.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {/* Echoed Command Line */}
      <div className="flex flex-wrap items-baseline gap-1.5 break-all">
        <span className="text-white font-bold">{entry.promptPath}&gt;</span>
        <span style={{ color: theme.accent }} className="font-bold">
          {entry.command}
        </span>
      </div>

      {/* Rendered Body */}
      <div className="pl-2 sm:pl-3 border-l-2 border-[#333333] space-y-2 break-words">
        {entry.textLines && (
          <div className="space-y-0.5 whitespace-pre-wrap [overflow-wrap:anywhere]">
            {entry.textLines.map((line, i) => (
              <div key={i} className={toneClass(line.tone, theme)}>
                {line.text || "\u00A0"}
              </div>
            ))}
          </div>
        )}

        {/* DIR Listing */}
        {entry.kind === "dir" && entry.dirEntries && (
          <div className="space-y-1 overflow-x-auto max-w-full">
            <div className="text-white"> Volume in drive C is AYUSH_PORTFOLIO</div>
            <div className="text-[#55FFFF] mb-1"> Directory of {entry.dirPath}</div>
            <div className="space-y-1">
              {entry.dirEntries.map((item) => {
                const badgeColor =
                  item.kind === "DIR"
                    ? "text-[#FFFF55]"
                    : item.kind === "EXE"
                    ? "text-[#55FF55]"
                    : item.kind === "PDF"
                    ? "text-[#FF5555]"
                    : item.kind === "URL"
                    ? "text-[#55FFFF]"
                    : "text-white";

                return (
                  <div
                    key={item.name}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-0.5 border-b border-[#1c1c1c] hover:bg-[#141414]"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className={`${badgeColor} font-bold underline hover:bg-[#000080] hover:text-white px-0.5 min-w-[175px] inline-block`}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => item.runCommand && onRunCommand(item.runCommand)}
                        className={`${badgeColor} font-bold underline hover:bg-[#000080] hover:text-white px-0.5 text-left min-w-[175px] cursor-pointer`}
                      >
                        {item.name}
                      </button>
                    )}
                    <span className="text-[#808080] w-[72px] shrink-0 text-right">{item.sizeDisplay}</span>
                    <span className="text-[#808080] hidden sm:inline shrink-0">{item.dateDisplay}</span>
                    <span className="text-[#C0C0C0] flex-1 min-w-[200px]">{item.description}</span>
                  </div>
                );
              })}
            </div>
            <div className="pt-1 text-[#808080]">
              Click any folder or .EXE/.TXT/.PDF/.URL entry above to open or execute it.
            </div>
          </div>
        )}

        {/* ABOUT / EXPERIENCE Dossier Cards */}
        {entry.dossierCards && entry.dossierCards.length > 0 && (
          <div className="space-y-3 pt-1">
            {entry.dossierCards.map((card) => (
              <div key={card.id} className="border border-[#555555] bg-[#080808] p-2.5 sm:p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#333333] pb-1.5">
                  <span className="text-[#55FF55] font-bold">{card.identifier}</span>
                  <span className="text-[#FFFF55] bg-[#1a1a1a] px-1.5 py-0.5 border border-[#444444]">
                    {card.period}
                  </span>
                </div>
                <div>
                  <div className="text-white font-bold text-[1.08em]">{card.title}</div>
                  <div className="text-[#55FFFF]">{card.subtitle}</div>
                </div>
                <p className="text-[#C0C0C0] leading-relaxed">{card.summary}</p>

                <div className="space-y-1">
                  <div className="text-[#FFFF55] font-bold">DETAILS &amp; SPECS // HIGHLIGHTS:</div>
                  <ul className="space-y-1 pl-2">
                    {card.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#55FF55] shrink-0">&gt;</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {card.extraDetails && (
                  <div className="space-y-1 pt-1 border-t border-[#262626]">
                    <div className="text-[#55FFFF] font-bold">{card.extraDetails.label}:</div>
                    <ul className="space-y-0.5 pl-2">
                      {card.extraDetails.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[#C0C0C0]">
                          <span className="text-[#55FFFF] shrink-0">*</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 bg-[#141414] border border-[#444444] text-[#55FFFF] text-[0.9em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PROJECTS List */}
        {entry.kind === "projects-list" && (
          <div className="space-y-2.5 pt-1">
            <div className="text-white font-bold">
              SECURITY TOOLING &amp; INVESTIGATIVE CODE ({PORTFOLIO_DATA.projects.length} EXECUTABLES)
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {PORTFOLIO_DATA.projects.map((p) => (
                <div key={p.id} className="border border-[#555555] bg-[#080808] p-2.5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#55FF55] font-bold">{p.identifier}</span>
                    <span className="text-[#FFFF55] text-[0.9em]">{p.status}</span>
                  </div>
                  <div className="text-white font-bold">
                    {p.title} <span className="text-[#55FFFF] font-normal">— {p.subtitle}</span>
                  </div>
                  <p className="text-[#C0C0C0]">{p.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {p.technologies.map((tech) => (
                      <span key={tech} className="px-1.5 py-0.5 bg-[#141414] border border-[#333333] text-[#C0C0C0] text-[0.88em]">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onRunCommand(`${p.id.toUpperCase()}.EXE`)}
                      className="px-2 py-0.5 bg-[#000080] text-white hover:bg-[#55FF55] hover:text-black border border-white font-bold cursor-pointer"
                    >
                      [RUN {p.id.toUpperCase()}.EXE / DETAILS &amp; SPECS]
                    </button>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#55FFFF] underline hover:bg-[#000080] hover:text-white px-1"
                    >
                      {p.githubUrl}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-1">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-2.5 py-1 bg-[#1a1a1a] border border-[#55FF55] text-[#55FF55] hover:bg-[#55FF55] hover:text-black font-bold underline"
              >
                VIEW ALL REPOSITORIES ON GITHUB ({PORTFOLIO_DATA.personal.github})
              </a>
            </div>
          </div>
        )}

        {/* Single Project Execution & Full Details/Specs */}
        {entry.kind === "project-run" && entry.project && (
          <div className="border border-[#55FF55] bg-[#060606] p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#333333] pb-1.5">
              <div>
                <div className="text-[#55FF55] font-bold">{entry.project.identifier}</div>
                <div className="text-white font-bold text-[1.1em]">{entry.project.title}</div>
                <div className="text-[#55FFFF]">{entry.project.subtitle}</div>
              </div>
              <div className="text-right space-y-0.5">
                <div className="text-[#FFFF55] border border-[#555555] px-1.5 py-0.5">STATUS: {entry.project.status}</div>
                <div className="text-[#808080]">CAT: {entry.project.category}</div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[#FFFF55] font-bold">DESCRIPTION:</div>
              <p className="text-[#C0C0C0]">{entry.project.description}</p>
            </div>

            <div className="space-y-1">
              <div className="text-[#FFFF55] font-bold">THE OPERATIONAL PROBLEM:</div>
              <p className="text-[#C0C0C0]">{entry.project.problem}</p>
            </div>

            <div className="space-y-1.5">
              <div className="text-[#55FF55] font-bold">SYSTEM ARCHITECTURE &amp; PIPELINE FLOW:</div>
              {entry.pipelineSteps && (
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-1.5">
                  {entry.pipelineSteps.map((s) => (
                    <div key={s.step} className="border border-[#444444] bg-[#101010] p-1.5">
                      <div className="text-[#55FF55] font-bold text-[0.9em]">{s.step}</div>
                      <div className="text-[#C0C0C0] text-[0.85em]">{s.detail}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="p-2 border border-[#333333] bg-[#000000] text-[#55FFFF] break-words">
                {entry.project.architecture}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-white font-bold">EVIDENCE &amp; TECHNICAL HIGHLIGHTS (DETAILS &amp; SPECS):</div>
              <ul className="space-y-1 pl-2">
                {entry.project.keyHighlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#55FF55] shrink-0">[+]</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1">
              <div className="text-[#808080] font-bold">CLI SYNTAX &amp; EXECUTION TRACE:</div>
              <div className="p-1.5 bg-[#000000] border border-[#333333] text-[#55FF55] break-all">
                $ {entry.project.cliCommand}
              </div>
              {(entry.simulationOutput || entry.project.sampleOutput) && (
                <pre className="p-2 bg-[#000000] border border-[#444444] text-[#C0C0C0] whitespace-pre-wrap [overflow-wrap:anywhere] font-dos">
                  {entry.simulationOutput || entry.project.sampleOutput}
                </pre>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#808080] font-bold mr-1">STACK:</span>
              {entry.project.technologies.map((t) => (
                <span key={t} className="px-1.5 py-0.5 bg-[#141414] border border-[#444444] text-[#55FFFF] text-[0.9em]">
                  {t}
                </span>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={entry.project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 bg-[#000080] text-white hover:bg-[#55FF55] hover:text-black border border-white font-bold underline"
              >
                OPEN GITHUB REPOSITORY ({entry.project.githubUrl})
              </a>
              {entry.project.id === "threatlens" && (
                <button
                  type="button"
                  onClick={() => onRunCommand("threatlens 192.168.1.1")}
                  className="px-2 py-1 bg-[#1a1a1a] border border-[#FFFF55] text-[#FFFF55] hover:bg-[#FFFF55] hover:text-black cursor-pointer"
                >
                  [TEST RFC 1918 BLOCK: threatlens 192.168.1.1]
                </button>
              )}
            </div>
          </div>
        )}

        {/* ARSENAL */}
        {entry.kind === "arsenal" && (
          <div className="space-y-3 pt-1">
            <div className="text-white font-bold">
              OFFENSIVE &amp; DEFENSIVE TOOLING MATRIX
            </div>
            {PORTFOLIO_DATA.skills.map((cat) => (
              <div key={cat.code} className="border border-[#555555] bg-[#080808] p-2.5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#333333] pb-1">
                  <span className="text-[#55FF55] font-bold">
                    [{cat.code}] {cat.title}
                  </span>
                  <span className="text-[#808080] text-[0.9em]">{cat.description}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cat.skills.map((sk) => (
                    <div key={sk.name} className="border border-[#333333] bg-[#000000] p-2 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white font-bold">{sk.name}</span>
                        <span
                          className={`text-[0.85em] px-1 border ${
                            sk.level === "Core Competency"
                              ? "text-[#55FF55] border-[#55FF55]"
                              : sk.level === "Practical Lab"
                              ? "text-[#55FFFF] border-[#55FFFF]"
                              : "text-[#C0C0C0] border-[#808080]"
                          }`}
                        >
                          {sk.level}
                        </span>
                      </div>
                      <div className="text-[#C0C0C0] text-[0.9em]">{sk.context}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* CTF Platforms */}
            <div className="border border-[#555555] bg-[#080808] p-2.5 space-y-2">
              <div className="text-[#FFFF55] font-bold border-b border-[#333333] pb-1">
                CTF PLATFORMS, WARGAMES &amp; HANDS-ON SECURITY LABS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {PORTFOLIO_DATA.ctfPlatforms.map((ctf) => (
                  <div key={ctf.platform} className="border border-[#333333] bg-[#000000] p-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#55FF55] font-bold">{ctf.platform}</span>
                      <span className="text-[#55FFFF] text-[0.85em]">[{ctf.type}]</span>
                    </div>
                    <div className="text-[#C0C0C0] text-[0.9em]">{ctf.scope}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MEDIA DISPATCH */}
        {entry.kind === "media" && entry.mediaCards && (
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#333333] pb-1">
              <div>
                <span className="text-white font-bold">05 // MEDIA — LIVE CYBER THREAT DISPATCH</span>
                {entry.mediaDate && <span className="text-[#55FFFF] ml-2">({entry.mediaDate})</span>}
              </div>
              {onSyncMedia && (
                <button
                  type="button"
                  onClick={onSyncMedia}
                  disabled={isSyncingMedia}
                  className="px-2 py-0.5 bg-[#1a1a1a] border border-[#55FF55] text-[#55FF55] hover:bg-[#55FF55] hover:text-black cursor-pointer"
                >
                  {isSyncingMedia ? "[SYNCING...]" : "[SYNC 24H DISPATCH]"}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {entry.mediaCards.map((card) => (
                <a
                  key={card.id}
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-[#555555] hover:border-[#55FF55] bg-[#080808] p-2.5 space-y-1 no-underline"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[#FFFF55] font-bold">[{card.badges.join(" / ")}]</span>
                    <span className="text-[#55FF55] font-bold">{card.actionText}</span>
                  </div>
                  <div className="text-white font-bold leading-snug">{card.title}</div>
                  <div className="text-[#C0C0C0] text-[0.9em]">{card.summary}</div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* CONTACT */}
        {entry.kind === "contact" && (
          <div className="border border-[#55FF55] bg-[#080808] p-3 space-y-2">
            <div className="text-white font-bold">06 // TRANSMISSION CHANNELS — INITIATE CONTACT</div>
            <div className="flex flex-wrap gap-2">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#1a1a1a] border border-white text-white hover:bg-white hover:text-black font-bold underline"
              >
                GITHUB ({PORTFOLIO_DATA.personal.github})
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="px-3 py-1.5 bg-[#1a1a1a] border border-[#FF5555] text-[#FF5555] hover:bg-[#FF5555] hover:text-black font-bold underline"
              >
                EMAIL ({PORTFOLIO_DATA.personal.email})
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#1a1a1a] border border-[#55FFFF] text-[#55FFFF] hover:bg-[#55FFFF] hover:text-black font-bold underline"
              >
                LINKEDIN ({PORTFOLIO_DATA.personal.linkedin})
              </a>
            </div>
            <div className="text-[#55FF55]">
              Status: Open for Cybersecurity Internships, Red Team &amp; SOC Analyst Roles
            </div>
          </div>
        )}

        {/* Generic Link Pills */}
        {entry.links && entry.links.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {entry.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.url}
                target={lnk.external ? "_blank" : undefined}
                rel={lnk.external ? "noopener noreferrer" : undefined}
                className="px-2.5 py-1 bg-[#000080] text-white hover:bg-[#55FF55] hover:text-black border border-white font-bold underline"
              >
                {lnk.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

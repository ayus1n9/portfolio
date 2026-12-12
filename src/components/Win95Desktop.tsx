"use client";

import React, { useState, useEffect, useRef, KeyboardEvent, useCallback } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { getDailyMediaNews, MediaCard } from "@/data/mediaNewsData";
import {
  DosDir,
  DosEntryData,
  DOS_PROMPT_PATHS,
  executeDosCommand,
  getAutocompleteSuggestions,
} from "@/lib/dosEngine";
import {
  playKeyBlip,
  playCommandSuccess,
  playAlertBuzzer,
  toggleSound,
  isSoundEnabled,
} from "@/utils/audio";
import DosOutputRenderer, { ConsoleTheme } from "./DosOutputRenderer";
import Win95VisitorBar from "./Win95VisitorBar";
import {
  DosPromptLogoIcon,
  DesktopTerminalIcon,
  FolderPixelIcon,
  FileDocPixelIcon,
  NetworkLinkPixelIcon,
  CopyToolbarIcon,
  FullscreenToolbarIcon,
  CrtToolbarIcon,
  ThemeToolbarIcon,
  AudioToolbarIcon,
} from "./Win95Icons";

const CONSOLE_THEMES: ConsoleTheme[] = [
  {
    id: "dos-classic",
    label: "DOS Grey",
    bg: "#000000",
    text: "#C0C0C0",
    accent: "#55FF55",
    muted: "#808080",
  },
  {
    id: "phosphor-green",
    label: "Phosphor",
    bg: "#000000",
    text: "#4DFF88",
    accent: "#FFFFFF",
    muted: "#237340",
  },
  {
    id: "amber-mda",
    label: "Amber",
    bg: "#000000",
    text: "#FFB000",
    accent: "#FFFF55",
    muted: "#996600",
  },
  {
    id: "dos-blue",
    label: "DOS Blue",
    bg: "#0000AA",
    text: "#FFFFFF",
    accent: "#FFFF55",
    muted: "#55FFFF",
  },
];

const FONT_SIZE_OPTIONS = [
  { value: "auto", label: "Auto" },
  { value: "12px", label: "12px" },
  { value: "14px", label: "14px" },
  { value: "16px", label: "16px" },
  { value: "18px", label: "18px" },
  { value: "20px", label: "20px" },
];

const MENU_COMMANDS = [
  { label: "HELP", cmd: "HELP" },
  { label: "DIR", cmd: "DIR" },
  { label: "WHOAMI", cmd: "whoami" },
  { label: "ABOUT", cmd: "ABOUT" },
  { label: "EXPERIENCE", cmd: "EXPERIENCE" },
  { label: "PROJECTS", cmd: "PROJECTS" },
  { label: "ARSENAL", cmd: "ARSENAL" },
  { label: "MEDIA", cmd: "MEDIA" },
  { label: "CONTACT", cmd: "CONTACT" },
  { label: "RESUME", cmd: "RESUME" },
  { label: "CLS", cmd: "CLS" },
];

const VERSES = [
  "der anfang ist das ende. und das ende ist der anfang.",
  "अंतः अस्ति प्रारंभः",
  "the end is the beginning. and the beginning is the end.",
];

const BOOT_SEQUENCE_LINES = [
  "AYUSH-BIOS v2026.1 // Security Workstation Initialization",
  "Memory Test: 65536K OK",
  "Mounting virtual filesystem C:\\AYUSH [EXPERIENCE, PROJECTS, ARSENAL, MEDIA, CONTACT] ... OK",
  "Loading AYUSH-DOS Command Interpreter & Portfolio Modules ... READY",
];

type WindowState = "normal" | "maximized" | "minimized" | "closed";

export default function Win95Desktop() {
  const [windowState, setWindowState] = useState<WindowState>("normal");
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // Boot & reduced motion
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bootStage, setBootStage] = useState<"booting" | "ready">("booting");
  const [bootLineCount, setBootLineCount] = useState(1);

  // Console state
  const [currentDir, setCurrentDir] = useState<DosDir>("ROOT");
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<DosEntryData[]>([
    {
      id: "welcome-0",
      promptPath: "C:\\AYUSH",
      command: "welcome",
      kind: "welcome",
      tone: "standard",
      plainText:
        "AYUSH-DOS [Version 2026.1]\n(C) Copyright 2026 Ayush Singh. All rights reserved.\nInvestigating threats • Building tools • Engineering security",
    },
  ]);

  // History & autocomplete state
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [tabCycle, setTabCycle] = useState<{ seed: string; matches: string[]; index: number } | null>(null);

  // Toolbar controls
  const [fontSizeOption, setFontSizeOption] = useState<string>("auto");
  const [themeIndex, setThemeIndex] = useState<number>(0);
  const [crtEnabled, setCrtEnabled] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Media dispatch state
  const [dailyMedia, setDailyMedia] = useState<{
    cards: MediaCard[];
    lastUpdatedFormatted: string;
  }>(() => {
    const initial = getDailyMediaNews();
    return { cards: initial.cards, lastUpdatedFormatted: initial.lastUpdatedFormatted };
  });
  const [isSyncingMedia, setIsSyncingMedia] = useState(false);

  // Footer motto & taskbar clock
  const [verseIndex, setVerseIndex] = useState(0);
  const [mottoHovered, setMottoHovered] = useState(false);
  const [clockText, setClockText] = useState<string>("");

  const desktopRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasScrolledBootRef = useRef(false);

  const activeTheme = CONSOLE_THEMES[themeIndex];

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      const reduced = mq.matches;
      setReducedMotion(reduced);
      if (reduced) {
        setBootStage("ready");
        setBootLineCount(BOOT_SEQUENCE_LINES.length);
      }
    };
    syncPreference();
    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  // Short skippable boot sequence
  useEffect(() => {
    if (bootStage === "ready" || reducedMotion) return;

    const timers: NodeJS.Timeout[] = [];
    BOOT_SEQUENCE_LINES.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        setTimeout(() => {
          setBootLineCount(idx + 1);
        }, idx * 240)
      );
    });

    timers.push(
      setTimeout(() => {
        setBootStage("ready");
      }, BOOT_SEQUENCE_LINES.length * 240 + 180)
    );

    return () => timers.forEach(clearTimeout);
  }, [bootStage, reducedMotion]);

  // Allow keypress to skip boot screen immediately, or Escape to close Start menu
  useEffect(() => {
    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (bootStage === "booting" && (e.key === "Enter" || e.key === " " || e.key === "Escape")) {
        e.preventDefault();
        setBootStage("ready");
        return;
      }
      if (e.key === "Escape" && startMenuOpen) {
        setStartMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [bootStage, startMenuOpen]);

  // Live taskbar clock (local HH:MM)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClockText(`${hh}:${mm}`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Sync motto rotation on hover/focus (preserved from Image 2 / Footer.tsx)
  useEffect(() => {
    if (!mottoHovered || reducedMotion) {
      setVerseIndex(0);
      return;
    }
    let mounted = true;
    let timerId: NodeJS.Timeout;
    const durations = [350, 1800, 2200];

    const cycle = (idx: number) => {
      if (!mounted) return;
      const next = (idx + 1) % VERSES.length;
      setVerseIndex(next);
      timerId = setTimeout(() => cycle(next), next === 0 ? 1800 : durations[next]);
    };

    timerId = setTimeout(() => cycle(0), durations[0]);
    return () => {
      mounted = false;
      clearTimeout(timerId);
    };
  }, [mottoHovered, reducedMotion]);

  // Keep console scrolled to bottom on new output
  useEffect(() => {
    if (bootStage !== "ready") return;
    if (!hasScrolledBootRef.current) {
      hasScrolledBootRef.current = true;
      return;
    }
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [entries, bootStage]);

  const focusPrompt = useCallback(() => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  }, []);

  const syncDailyMedia = useCallback(async () => {
    setIsSyncingMedia(true);
    try {
      const computed = getDailyMediaNews(new Date());
      setDailyMedia({
        cards: computed.cards,
        lastUpdatedFormatted: computed.lastUpdatedFormatted,
      });
    } finally {
      setTimeout(() => setIsSyncingMedia(false), 350);
    }
  }, []);

  const runCommand = useCallback(
    (rawCmd: string, fromUiClick = false) => {
      if (bootStage === "booting") {
        setBootStage("ready");
      }
      if (windowState === "minimized" || windowState === "closed") {
        setWindowState("normal");
      }
      setStartMenuOpen(false);

      const trimmed = rawCmd.trim();
      if (!trimmed) {
        // Pressing enter on blank line prints a blank prompt echo like real DOS
        setEntries((prev) => [
          ...prev,
          {
            id: `cmd-${Date.now()}-${Math.random()}`,
            promptPath: DOS_PROMPT_PATHS[currentDir],
            command: "",
            kind: "text",
            textLines: [],
            plainText: "",
          },
        ]);
        return;
      }

      if (!fromUiClick || trimmed !== cmdHistory[cmdHistory.length - 1]) {
        setCmdHistory((prev) => [...prev, trimmed]);
      }
      setHistoryIndex(-1);
      setTabCycle(null);

      const id = `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const result = executeDosCommand(trimmed, currentDir, id, dailyMedia);

      if (result.action === "clear") {
        setEntries([]);
        setInput("");
        playCommandSuccess();
        return;
      }

      if (result.nextDir) {
        setCurrentDir(result.nextDir);
      }

      if (result.openUrl) {
        window.open(result.openUrl, "_blank", "noopener,noreferrer");
      }

      if (result.tone === "alert") {
        playAlertBuzzer();
      } else {
        playCommandSuccess();
      }

      if (result.entry) {
        setEntries((prev) => [...prev, result.entry!]);
      }
      setInput("");
      setTimeout(() => inputRef.current?.focus(), 10);
    },
    [bootStage, windowState, currentDir, cmdHistory, dailyMedia]
  );

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx < cmdHistory.length) {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx]);
      }
      setTabCycle(null);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
      setTabCycle(null);
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (tabCycle && tabCycle.seed === input && tabCycle.matches.length > 1) {
        const nextIndex = (tabCycle.index + 1) % tabCycle.matches.length;
        const chosen = tabCycle.matches[nextIndex];
        setTabCycle({ ...tabCycle, seed: chosen, index: nextIndex });
        setInput(chosen);
        return;
      }

      const matches = getAutocompleteSuggestions(input, currentDir);
      if (matches.length === 1) {
        setInput(matches[0]);
        setTabCycle(null);
      } else if (matches.length > 1) {
        const chosen = matches[0];
        setTabCycle({ seed: chosen, matches, index: 0 });
        setInput(chosen);
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      runCommand("CLS", true);
    } else {
      setTabCycle(null);
    }
  };

  const handleCopyConsole = async () => {
    const transcript = entries
      .map((item) => {
        const header = `${item.promptPath}> ${item.command}`;
        return item.plainText ? `${header}\n${item.plainText}` : header;
      })
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(transcript);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && desktopRef.current?.requestFullscreen) {
        await desktopRef.current.requestFullscreen();
        setWindowState("maximized");
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else {
        setWindowState((prev) => (prev === "maximized" ? "normal" : "maximized"));
      }
    } catch {
      setWindowState((prev) => (prev === "maximized" ? "normal" : "maximized"));
    }
  };

  const handleReopenTerminal = () => {
    if (entries.length === 0) {
      setEntries([
        {
          id: `welcome-${Date.now()}`,
          promptPath: "C:\\AYUSH",
          command: "welcome",
          kind: "welcome",
          tone: "standard",
          plainText:
            "AYUSH-DOS [Version 2026.1]\n(C) Copyright 2026 Ayush Singh. All rights reserved.\nInvestigating threats • Building tools • Engineering security",
        },
      ]);
    }
    setWindowState("normal");
    setStartMenuOpen(false);
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  const consoleFontSizeStyle =
    fontSizeOption === "auto"
      ? undefined
      : { fontSize: fontSizeOption, lineHeight: "1.45" };

  const desktopShortcuts = [
    {
      id: "icon-dos",
      label: "AYUSH-DOS",
      icon: <DesktopTerminalIcon />,
      onClick: handleReopenTerminal,
    },
    {
      id: "icon-exp",
      label: "EXPERIENCE",
      icon: <FolderPixelIcon />,
      onClick: () => runCommand("EXPERIENCE", true),
    },
    {
      id: "icon-proj",
      label: "PROJECTS",
      icon: <FolderPixelIcon />,
      onClick: () => runCommand("PROJECTS", true),
    },
    {
      id: "icon-arsenal",
      label: "ARSENAL",
      icon: <FolderPixelIcon />,
      onClick: () => runCommand("ARSENAL", true),
    },
    {
      id: "icon-media",
      label: "MEDIA",
      icon: <FolderPixelIcon />,
      onClick: () => runCommand("MEDIA", true),
    },
    {
      id: "icon-resume",
      label: "RESUME.PDF",
      icon: <FileDocPixelIcon badge="PDF" />,
      href: PORTFOLIO_DATA.personal.resumeUrl,
      external: true,
    },
    {
      id: "icon-github",
      label: "GitHub",
      icon: <NetworkLinkPixelIcon accent="#111111" />,
      href: PORTFOLIO_DATA.personal.github,
      external: true,
    },
    {
      id: "icon-linkedin",
      label: "LinkedIn",
      icon: <NetworkLinkPixelIcon accent="#0A66C2" />,
      href: PORTFOLIO_DATA.personal.linkedin,
      external: true,
    },
    {
      id: "icon-email",
      label: "Email",
      icon: <NetworkLinkPixelIcon accent="#990000" />,
      href: `mailto:${PORTFOLIO_DATA.personal.email}`,
      external: false,
    },
  ];

  const isWindowVisible = windowState === "normal" || windowState === "maximized";

  return (
    <div
      ref={desktopRef}
      className="h-[100dvh] w-full max-w-full overflow-hidden bg-[#008080] flex flex-col justify-between select-none relative font-win95"
      onClick={() => {
        if (startMenuOpen) setStartMenuOpen(false);
      }}
    >
      {/* Main Desktop Area */}
      <div className="flex-1 relative flex items-start sm:items-center justify-center p-0 sm:p-4 md:p-6 min-h-0 overflow-hidden">
        {/* Desktop Icons Grid (Left rail on desktop; full grid when window minimized/closed) */}
        <nav
          aria-label="Desktop shortcuts"
          className={`${
            isWindowVisible
              ? "hidden lg:flex lg:flex-col lg:flex-wrap lg:max-h-[calc(100dvh-56px)] lg:absolute lg:top-3 lg:left-3 lg:z-10"
              : "flex flex-wrap sm:flex-col sm:flex-wrap sm:max-h-[calc(100dvh-56px)] p-4 z-10 w-full sm:w-auto overflow-y-auto"
          } gap-2 content-start`}
        >
          {desktopShortcuts.map((item) => {
            const commonClass =
              "w-[82px] p-1.5 flex flex-col items-center text-center gap-1 text-white hover:bg-[#000080]/70 focus:bg-[#000080] focus:outline-dotted focus:outline-1 focus:outline-white cursor-pointer";
            if (item.href) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={commonClass}
                >
                  {item.icon}
                  <span className="text-[11px] leading-tight bg-[#008080]/80 px-1 break-words drop-shadow-[1px_1px_0px_#000000]">
                    {item.label}
                  </span>
                </a>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={commonClass}
              >
                {item.icon}
                <span className="text-[11px] leading-tight bg-[#008080]/80 px-1 break-words drop-shadow-[1px_1px_0px_#000000]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Main AYUSH-DOS Prompt Window */}
        {isWindowVisible && (
          <section
            aria-label="AYUSH-DOS Prompt Window"
            className={`win95-outset bg-[#C0C0C0] flex flex-col z-20 ${
              windowState === "maximized"
                ? "fixed inset-0 bottom-[32px] w-full h-[calc(100dvh-32px)]"
                : "w-full h-[calc(100dvh-32px)] sm:h-[calc(100dvh-76px)] sm:max-h-[820px] sm:w-[calc(100%-24px)] lg:ml-[104px] lg:w-[calc(100%-128px)] max-w-[1040px]"
            }`}
          >
            {/* 1. Win95 Navy Title Bar */}
            <header
              onDoubleClick={() =>
                setWindowState((prev) => (prev === "maximized" ? "normal" : "maximized"))
              }
              className="bg-[#000080] text-white px-1.5 py-1 flex items-center justify-between gap-2 shrink-0 select-none"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <DosPromptLogoIcon size={16} />
                <span className="font-bold text-[12px] tracking-wide truncate">
                  AYUSH-DOS Prompt
                </span>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setWindowState("minimized")}
                  title="Minimize"
                  aria-label="Minimize AYUSH-DOS Prompt"
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[11px] leading-none"
                >
                  <span className="translate-y-[2px] block w-[8px] h-[2px] bg-black" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setWindowState((prev) => (prev === "maximized" ? "normal" : "maximized"))
                  }
                  title={windowState === "maximized" ? "Restore" : "Maximize"}
                  aria-label={windowState === "maximized" ? "Restore window" : "Maximize window"}
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[10px] leading-none"
                >
                  {windowState === "maximized" ? "❐" : "□"}
                </button>
                <button
                  type="button"
                  onClick={() => setWindowState("closed")}
                  title="Close"
                  aria-label="Close AYUSH-DOS Prompt"
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[11px] leading-none ml-0.5"
                >
                  ×
                </button>
              </div>
            </header>

            {/* 2. Win95 Toolbar (matching Image 1: dropdown + small square icon buttons) */}
            <div
              role="toolbar"
              aria-label="Console toolbar"
              className="bg-[#C0C0C0] px-1.5 py-1 border-b border-[#808080] flex flex-wrap items-center gap-1.5 shrink-0"
            >
              {/* Font Size Dropdown ("Auto") */}
              <div className="flex items-center gap-1">
                <label htmlFor="dos-font-size" className="sr-only">
                  Console font size
                </label>
                <select
                  id="dos-font-size"
                  value={fontSizeOption}
                  onChange={(e) => setFontSizeOption(e.target.value)}
                  className="win95-sunken bg-white text-black text-[11px] font-win95 h-[22px] px-1.5 pr-5 cursor-pointer"
                  title="Select console font size"
                >
                  {FONT_SIZE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-[2px] h-[20px] border-l border-[#808080] border-r border-white mx-0.5" aria-hidden="true" />

              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopyConsole}
                title="Copy console output"
                aria-label="Copy console output"
                className="win95-btn w-[24px] h-[22px] flex items-center justify-center cursor-pointer"
              >
                <CopyToolbarIcon />
              </button>

              {/* Fullscreen Button */}
              <button
                type="button"
                onClick={handleToggleFullscreen}
                title="Toggle fullscreen"
                aria-label="Toggle fullscreen mode"
                aria-pressed={isFullscreen}
                className={`${
                  isFullscreen ? "win95-sunken bg-[#DFDFDF]" : "win95-btn"
                } w-[24px] h-[22px] flex items-center justify-center cursor-pointer`}
              >
                <FullscreenToolbarIcon />
              </button>

              {/* CRT Effect On/Off Button */}
              <button
                type="button"
                onClick={() => setCrtEnabled((v) => !v)}
                title={`CRT Scanlines: ${crtEnabled ? "ON" : "OFF"}`}
                aria-label={`Toggle CRT effect (${crtEnabled ? "currently on" : "currently off"})`}
                aria-pressed={crtEnabled}
                className={`${
                  crtEnabled ? "win95-sunken bg-[#DFDFDF]" : "win95-btn"
                } w-[24px] h-[22px] flex items-center justify-center cursor-pointer`}
              >
                <CrtToolbarIcon />
              </button>

              {/* Theme Switcher Button */}
              <button
                type="button"
                onClick={() => setThemeIndex((i) => (i + 1) % CONSOLE_THEMES.length)}
                title={`Cycle console theme (${activeTheme.label})`}
                aria-label={`Switch console color theme (current: ${activeTheme.label})`}
                className="win95-btn w-[24px] h-[22px] flex items-center justify-center cursor-pointer"
              >
                <ThemeToolbarIcon />
              </button>

              {/* Sound Toggle Button */}
              <button
                type="button"
                onClick={() => {
                  toggleSound();
                  setSoundOn(isSoundEnabled());
                }}
                title={`Terminal Audio: ${soundOn ? "ON" : "MUTED"}`}
                aria-label={`Toggle terminal sound (${soundOn ? "enabled" : "muted"})`}
                aria-pressed={soundOn}
                className={`${
                  !soundOn ? "win95-sunken bg-[#DFDFDF]" : "win95-btn"
                } w-[24px] h-[22px] flex items-center justify-center cursor-pointer`}
              >
                <AudioToolbarIcon enabled={soundOn} />
              </button>

              <span className="ml-auto text-[11px] text-black hidden sm:inline px-1">
                {copiedNotice ? "Copied to clipboard!" : `Theme: ${activeTheme.label} | CRT: ${crtEnabled ? "ON" : "OFF"}`}
              </span>
            </div>

            {/* 3. No-Typing Clickable Menu Row */}
            <nav
              aria-label="Portfolio command buttons"
              className="bg-[#C0C0C0] px-1.5 py-1 border-b border-[#808080] flex flex-wrap items-center gap-1 shrink-0"
            >
              {MENU_COMMANDS.map((item) => (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => runCommand(item.cmd, true)}
                  className="win95-btn px-2 py-0.5 text-[11px] font-bold text-black hover:bg-[#DFDFDF] active:translate-y-[1px] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* 4. Preserved Image 2 Header & Live Telemetry Bar (Restyled as Win95 Status Bar) */}
            <Win95VisitorBar reducedMotion={reducedMotion} />

            {/* 5. Black DOS Console Screen */}
            <main
              className="win95-sunken flex-1 min-h-0 m-1 relative overflow-hidden flex flex-col"
              style={{ backgroundColor: activeTheme.bg, color: activeTheme.text }}
            >
              {/* Optional CRT Scanlines Overlay inside console */}
              {crtEnabled && !reducedMotion && (
                <div
                  aria-hidden="true"
                  className="dos-crt-overlay pointer-events-none absolute inset-0 z-10"
                />
              )}

              <div
                ref={consoleRef}
                onClick={focusPrompt}
                className="flex-1 overflow-y-auto overflow-x-hidden p-2.5 sm:p-4 font-dos text-[13px] sm:text-[15px] leading-[1.4] select-text space-y-4 relative z-0"
                style={consoleFontSizeStyle}
                role="log"
                aria-live="polite"
                aria-label="AYUSH-DOS Console Output"
              >
                {bootStage === "booting" ? (
                  <div
                    className="space-y-1.5 cursor-pointer"
                    onClick={() => setBootStage("ready")}
                  >
                    {BOOT_SEQUENCE_LINES.slice(0, bootLineCount).map((line, i) => (
                      <div key={i} className={i === 0 ? "text-white font-bold" : "text-[#55FF55]"}>
                        {line}
                      </div>
                    ))}
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() => setBootStage("ready")}
                        className="px-2 py-0.5 bg-[#1a1a1a] border border-[#C0C0C0] text-white hover:bg-[#55FF55] hover:text-black cursor-pointer"
                      >
                        [Skip Boot (Enter / Click)]
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {entries.map((entry) => (
                      <DosOutputRenderer
                        key={entry.id}
                        entry={entry}
                        theme={activeTheme}
                        onRunCommand={(cmd) => runCommand(cmd, true)}
                        onSyncMedia={syncDailyMedia}
                        isSyncingMedia={isSyncingMedia}
                        reducedMotion={reducedMotion}
                      />
                    ))}

                    {/* Live Command Input Prompt */}
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      <label htmlFor="dos-command-input" className="text-white font-bold shrink-0">
                        {DOS_PROMPT_PATHS[currentDir]}&gt;
                      </label>
                      <div className="flex items-center min-w-[120px] flex-1">
                        <input
                          id="dos-command-input"
                          ref={inputRef}
                          type="text"
                          value={input}
                          onChange={(e) => {
                            setInput(e.target.value);
                            playKeyBlip();
                          }}
                          onKeyDown={handleInputKeyDown}
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          aria-label="DOS Command Input"
                          placeholder={entries.length <= 1 ? "HELP" : ""}
                          className="bg-transparent border-0 p-0 m-0 font-dos text-inherit placeholder:text-[#555555] focus:outline-none focus:ring-0"
                          style={{
                            width: input.length > 0 ? `${input.length}ch` : "1px",
                            minWidth: input.length > 0 ? undefined : "1px",
                            maxWidth: "100%",
                            caretColor: "transparent",
                            color: activeTheme.accent,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className={`inline-block w-[8px] h-[15px] shrink-0 ${
                            reducedMotion ? "" : "dos-cursor-blink"
                          }`}
                          style={{ backgroundColor: activeTheme.text }}
                        />
                        {input.length === 0 && (
                          <span className="ml-2 text-[#666666] text-[0.85em] hidden sm:inline">
                            (type HELP, DIR, or Tab to autocomplete)
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </main>

            {/* 6. Win95 Bottom Status Bar (Preserves Image 2 Copyright + Motto) */}
            <footer className="bg-[#C0C0C0] px-1.5 py-1 flex flex-col md:flex-row md:items-center justify-between gap-1 text-[11px] font-dos text-black border-t border-[#FFFFFF] shrink-0">
              <div className="win95-sunken px-2 py-0.5 text-black truncate">
                © 2026 Ayush Singh. All rights reserved.
              </div>

              <div className="win95-sunken px-2 py-0.5 text-[#000080] hidden lg:block">
                {DOS_PROMPT_PATHS[currentDir]}&gt; | {activeTheme.label}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (consoleRef.current) consoleRef.current.scrollTop = 0;
                }}
                onMouseEnter={() => setMottoHovered(true)}
                onMouseLeave={() => setMottoHovered(false)}
                onFocus={() => setMottoHovered(true)}
                onBlur={() => setMottoHovered(false)}
                className="win95-sunken px-2 py-0.5 text-left md:text-right text-[#800000] hover:text-[#006400] cursor-pointer truncate max-w-full"
                aria-label="Scroll console to top"
              >
                {VERSES[verseIndex]}
              </button>
            </footer>
          </section>
        )}
      </div>

      {/* Start Menu Popup (when Start button clicked) */}
      {startMenuOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="win95-outset fixed bottom-[32px] left-1 bg-[#C0C0C0] w-[220px] z-40 flex"
          role="menu"
          aria-label="AYUSH-DOS Quick Menu"
        >
          <div className="w-[24px] bg-[#000080] text-[#C0C0C0] flex items-end justify-center pb-2 font-bold text-[11px] tracking-widest">
            <span className="[writing-mode:vertical-rl] rotate-180">AYUSH-DOS</span>
          </div>
          <div className="flex-1 py-1 text-[12px] text-black">
            <button
              type="button"
              onClick={handleReopenTerminal}
              className="w-full text-left px-3 py-1.5 hover:bg-[#000080] hover:text-white font-bold cursor-pointer"
            >
              Open AYUSH-DOS Prompt
            </button>
            <div className="border-t border-[#808080] border-b border-white my-1" />
            {["ABOUT", "EXPERIENCE", "PROJECTS", "ARSENAL", "MEDIA", "CONTACT"].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd, true)}
                className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
              >
                {cmd}
              </button>
            ))}
            <div className="border-t border-[#808080] border-b border-white my-1" />
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-1 hover:bg-[#000080] hover:text-white"
            >
              Resume (PDF)
            </a>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-1 hover:bg-[#000080] hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-1 hover:bg-[#000080] hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="block px-3 py-1 hover:bg-[#000080] hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      )}

      {/* Win95 Bottom Taskbar */}
      <div
        className="h-[32px] w-full bg-[#C0C0C0] border-t-2 border-white px-1 flex items-center justify-between gap-2 z-30 shrink-0"
        role="region"
        aria-label="Desktop taskbar"
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStartMenuOpen((prev) => !prev);
            }}
            className={`${
              startMenuOpen ? "win95-sunken font-bold" : "win95-btn font-bold"
            } h-[24px] px-2 flex items-center gap-1.5 text-[11px] text-black cursor-pointer shrink-0`}
            aria-expanded={startMenuOpen}
            aria-label="Open AYUSH menu"
          >
            <DosPromptLogoIcon size={14} />
            <span>Start</span>
          </button>

          <div className="w-[2px] h-[22px] border-l border-[#808080] border-r border-white" aria-hidden="true" />

          {windowState !== "closed" ? (
            <button
              type="button"
              onClick={() =>
                setWindowState((prev) => (prev === "minimized" ? "normal" : "minimized"))
              }
              className={`${
                isWindowVisible ? "win95-sunken bg-[#DFDFDF] font-bold" : "win95-btn"
              } h-[24px] px-2.5 flex items-center gap-1.5 text-[11px] text-black cursor-pointer truncate max-w-[190px]`}
            >
              <DosPromptLogoIcon size={14} />
              <span className="truncate">AYUSH-DOS Prompt</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReopenTerminal}
              className="win95-btn h-[24px] px-2.5 flex items-center gap-1.5 text-[11px] text-[#000080] font-bold cursor-pointer"
            >
              <DosPromptLogoIcon size={14} />
              <span>Reopen AYUSH-DOS Prompt</span>
            </button>
          )}
        </div>

        {/* System Clock Tray */}
        <div className="win95-sunken h-[24px] px-2.5 flex items-center gap-2 text-[11px] text-black shrink-0">
          <span className="inline-block w-2 h-2 bg-[#008000]" aria-hidden="true" />
          <span>{clockText || "--:--"}</span>
        </div>
      </div>
    </div>
  );
}

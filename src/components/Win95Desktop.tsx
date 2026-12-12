"use client";

import React, { useState, useEffect, useRef, KeyboardEvent, useCallback } from "react";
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
import Contact from "./Contact";
import Footer from "./Footer";
import {
  DosPromptLogoIcon,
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

const BOOT_SEQUENCE_LINES = [
  "AYUSH-BIOS v2026.1 // Security Workstation Initialization",
  "Memory Test: 65536K OK",
  "Mounting virtual filesystem C:\\AYUSH [EXPERIENCE, PROJECTS, ARSENAL, MEDIA, CONTACT] ... OK",
  "Loading AYUSH-DOS Command Interpreter & Portfolio Modules ... READY",
];

type WindowState = "normal" | "maximized" | "closed";

export default function Win95Desktop() {
  const [windowState, setWindowState] = useState<WindowState>("maximized");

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
        "AYUSH-DOS [Version 2026.1]\n(C) Copyright 2026 Ayush Singh.\nInvestigating threats • Building tools • Engineering security",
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

  const overlayRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasScrolledBootRef = useRef(false);

  const activeTheme = CONSOLE_THEMES[themeIndex];
  const isWindowVisible = windowState === "normal" || windowState === "maximized";

  // Lock background page scroll while MS-DOS window is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isWindowVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isWindowVisible]);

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

  // Allow keypress to skip boot screen immediately
  useEffect(() => {
    if (bootStage !== "booting") return;
    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        setBootStage("ready");
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [bootStage]);

  // Track Fullscreen API state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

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
      if (windowState === "closed") {
        setWindowState("maximized");
      }

      const trimmed = rawCmd.trim();
      if (!trimmed) {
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
      if (!document.fullscreenElement && overlayRef.current?.requestFullscreen) {
        await overlayRef.current.requestFullscreen();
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
            "AYUSH-DOS [Version 2026.1]\n(C) Copyright 2026 Ayush Singh.\nInvestigating threats • Building tools • Engineering security",
        },
      ]);
    }
    setWindowState("maximized");
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  const consoleFontSizeStyle =
    fontSizeOption === "auto"
      ? undefined
      : { fontSize: fontSizeOption, lineHeight: "1.45" };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-cyber-bg text-cyber-text relative">
      {/* Background Portfolio Sections (Images 2 & 3: Contact & Footer) - visible behind MS-DOS and full screen when closed */}
      <div aria-hidden={isWindowVisible} className="w-full max-w-full overflow-x-hidden">
        <Contact />
        <Footer />
      </div>

      {/* Reopen MS-DOS Button when Closed or Minimized */}
      {!isWindowVisible && (
        <button
          type="button"
          onClick={handleReopenTerminal}
          className="fixed top-3 left-3 z-40 win95-btn px-2.5 py-1 flex items-center gap-1.5 font-win95 text-[11px] font-bold text-black cursor-pointer"
          aria-label="Open AYUSH-DOS Prompt"
        >
          <DosPromptLogoIcon size={14} />
          <span>AYUSH-DOS Prompt</span>
        </button>
      )}

      {/* Floating MS-DOS Prompt Overlay (no desktop icons behind it) */}
      {isWindowVisible && (
        <div
          ref={overlayRef}
          className={`fixed inset-0 z-30 flex items-center justify-center bg-black/55 ${
            windowState === "maximized" ? "p-0" : "p-0 sm:p-6"
          }`}
        >
          <section
            aria-label="AYUSH-DOS Prompt Window"
            className={`win95-outset bg-[#C0C0C0] flex flex-col font-win95 p-0.5 ${
              windowState === "maximized"
                ? "w-full h-[100dvh]"
                : "w-full h-[100dvh] sm:w-[calc(100%-32px)] sm:max-w-[980px] sm:h-[84dvh] sm:max-h-[760px]"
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
                  disabled
                  aria-disabled="true"
                  title="Minimize (disabled)"
                  aria-label="Minimize AYUSH-DOS Prompt (disabled)"
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center leading-none opacity-80 pointer-events-none select-none"
                >
                  <span className="translate-y-[2px] block w-[8px] h-[2px] bg-[#808080] shadow-[1px_1px_0px_#ffffff]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setWindowState((prev) => (prev === "maximized" ? "normal" : "maximized"))
                  }
                  title={windowState === "maximized" ? "Restore" : "Maximize"}
                  aria-label={windowState === "maximized" ? "Restore window" : "Maximize window"}
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[10px] leading-none cursor-pointer"
                >
                  {windowState === "maximized" ? "❐" : "□"}
                </button>
                <button
                  type="button"
                  onClick={() => setWindowState("closed")}
                  title="Close"
                  aria-label="Close AYUSH-DOS Prompt"
                  className="win95-btn w-[18px] h-[16px] flex items-center justify-center text-black font-bold text-[11px] leading-none ml-0.5 cursor-pointer"
                >
                  ×
                </button>
              </div>
            </header>

            {/* 2. Win95 Toolbar (matching Image 1: dropdown + small square icon buttons) */}
            <div
              role="toolbar"
              aria-label="Console toolbar"
              className="bg-[#C0C0C0] px-1.5 py-1 border-b border-[#808080] flex flex-wrap items-center gap-1.5 shrink-0 select-none"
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
              className="bg-[#C0C0C0] px-1.5 py-1 border-b border-[#808080] flex flex-wrap items-center gap-1 shrink-0 select-none"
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

            {/* 4. Pure Black DOS Console Screen */}
            <div
              className="win95-sunken flex-1 min-h-0 m-0.5 relative overflow-hidden flex flex-col"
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
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

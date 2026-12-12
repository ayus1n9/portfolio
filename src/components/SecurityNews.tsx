"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { getDailyMediaNews, MediaCard } from "@/data/mediaNewsData";

const CARD_PALETTES = [
  {
    accentColor: "#00d4ff",
    color: "#38bdf8",
    glow: "0 0 24px rgba(0, 212, 255, 0.7), 0 0 48px rgba(0, 212, 255, 0.35)",
    bgGradient: "linear-gradient(135deg, #041226 0%, #09244a 50%, #020814 100%)",
  },
  {
    accentColor: "#f97316",
    color: "#fb923c",
    glow: "0 0 22px rgba(249, 115, 22, 0.65), 0 0 42px rgba(249, 115, 22, 0.3)",
    bgGradient: "linear-gradient(135deg, #180d04 0%, #2f1705 50%, #0d0602 100%)",
  },
  {
    accentColor: "#4dff88",
    color: "#4dff88",
    glow: "0 0 24px rgba(77, 255, 136, 0.7), 0 0 44px rgba(77, 255, 136, 0.35)",
    bgGradient: "linear-gradient(135deg, #041208 0%, #092410 50%, #030d06 100%)",
  },
  {
    accentColor: "#ef4444",
    color: "#ef4444",
    glow: "0 0 24px rgba(239, 68, 68, 0.65), 0 0 44px rgba(239, 68, 68, 0.35)",
    bgGradient: "linear-gradient(135deg, #180909 0%, #2b0d0d 50%, #0d0404 100%)",
  },
  {
    accentColor: "#a855f7",
    color: "#c084fc",
    glow: "0 0 24px rgba(168, 85, 247, 0.7), 0 0 44px rgba(168, 85, 247, 0.35)",
    bgGradient: "linear-gradient(135deg, #0f0a1c 0%, #1e1138 50%, #0a0714 100%)",
  },
  {
    accentColor: "#38bdf8",
    color: "#38bdf8",
    glow: "0 0 22px rgba(56, 189, 248, 0.65), 0 0 42px rgba(56, 189, 248, 0.3)",
    bgGradient: "linear-gradient(135deg, #05141e 0%, #0a2538 50%, #030d14 100%)",
  },
];

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export default function SecurityNews() {
  const [cards, setCards] = useState<MediaCard[]>(() => getDailyMediaNews().cards);
  const [lastUpdated, setLastUpdated] = useState<string>(() => getDailyMediaNews().lastUpdatedFormatted);
  const [feedSource, setFeedSource] = useState<string>("DAILY DISPATCH");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastFetchedDayRef = useRef<string>(new Date().toISOString().slice(0, 10));
  const lastFetchedTimeRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const fetchLiveSecurityNews = useCallback(async () => {
    setIsRefreshing(true);
    lastFetchedTimeRef.current = Date.now();
    lastFetchedDayRef.current = new Date().toISOString().slice(0, 10);

    // 1. Live daily cybersecurity feed: The Hacker News via rss2json (CORS-friendly JSON)
    try {
      const res = await fetch(
        "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ffeeds.feedburner.com%2FTheHackersNews",
        { signal: AbortSignal.timeout(4500) }
      );
      if (res.ok) {
        const json = await res.json();
        if (json?.status === "ok" && Array.isArray(json.items) && json.items.length > 0) {
          const liveCards: MediaCard[] = json.items.slice(0, 8).map((item: any, idx: number) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const datePart = (item.pubDate || "").split(" ")[0] || new Date().toISOString().slice(0, 10);
            const cleanedDesc = stripHtmlTags(item.description || item.content || "");
            const primaryCat =
              Array.isArray(item.categories) && item.categories.length > 0
                ? String(item.categories[0]).toUpperCase()
                : "ADVISORY";
            const thumb = item.thumbnail && String(item.thumbnail).startsWith("http") ? String(item.thumbnail) : "";

            return {
              id: `thn-live-${idx}-${datePart}`,
              outlet: "THE HACKER NEWS",
              accentColor: palette.accentColor,
              bannerType: thumb && idx % 3 === 0 ? "image" : "wordmark",
              bannerImage: thumb && idx % 3 === 0
                ? { src: thumb, alt: item.title || "Security briefing", overlayLabel: "THN" }
                : undefined,
              bannerWordmark: {
                text: idx % 2 === 0 ? "THE HACKER NEWS" : primaryCat,
                fontFamily: "font-patr font-bold tracking-widest text-xl sm:text-2xl",
                color: palette.color,
                glow: palette.glow,
                bgGradient: palette.bgGradient,
              },
              badges: ["THE HACKER NEWS", primaryCat],
              title: item.title || "Cybersecurity Intelligence Dispatch",
              actionText: "READ →",
              url: item.link || "https://thehackernews.com/",
              dateStr: datePart,
              summary: cleanedDesc || "Live daily cybersecurity briefing.",
            };
          });

          setCards(liveCards);
          setFeedSource("THE HACKER NEWS // LIVE");
          const now = new Date();
          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          setLastUpdated(`${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`);
          setIsRefreshing(false);
          return;
        }
      }
    } catch {
      // Fall back to HN Algolia cybersecurity stories
    }

    // 2. Secondary live daily cybersecurity feed: HN Algolia
    try {
      const hnRes = await fetch(
        "https://hn.algolia.com/api/v1/search_by_date?query=cybersecurity%20vulnerability&tags=story&hitsPerPage=8",
        { signal: AbortSignal.timeout(4000) }
      );
      if (hnRes.ok) {
        const hnJson = await hnRes.json();
        const hits = Array.isArray(hnJson?.hits) ? hnJson.hits.filter((h: any) => h.url && h.title) : [];
        if (hits.length > 0) {
          const hnCards: MediaCard[] = hits.slice(0, 8).map((h: any, idx: number) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            return {
              id: `hn-live-${h.objectID || idx}`,
              outlet: "CYBER WIRE",
              accentColor: palette.accentColor,
              bannerType: "wordmark",
              bannerWordmark: {
                text: "THREAT WIRE",
                fontFamily: "font-mono font-black tracking-widest text-2xl",
                color: palette.color,
                glow: palette.glow,
                bgGradient: palette.bgGradient,
              },
              badges: ["CYBER INTEL", "LIVE FEED"],
              title: h.title,
              actionText: "READ →",
              url: h.url,
              dateStr: (h.created_at || "").slice(0, 10),
              summary: "Live security community advisory.",
            };
          });
          setCards(hnCards);
          setFeedSource("LIVE SECURITY FEED");
          const now = new Date();
          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          setLastUpdated(`${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`);
          setIsRefreshing(false);
          return;
        }
      }
    } catch {
      // Fall back to deterministic daily pool
    }

    // 3. Deterministic 24h fallback from mediaNewsData
    const fallback = getDailyMediaNews(new Date());
    setCards(fallback.cards);
    setLastUpdated(fallback.lastUpdatedFormatted);
    setFeedSource("DAILY DISPATCH");
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    fetchLiveSecurityNews();

    // Auto-refresh live feed every 30 minutes and whenever the calendar date changes or tab regains focus
    const intervalId = setInterval(() => {
      fetchLiveSecurityNews();
    }, 30 * 60 * 1000);

    const handleVisibility = () => {
      if (document.visibilityState !== "visible") return;
      const todayKey = new Date().toISOString().slice(0, 10);
      const elapsed = Date.now() - lastFetchedTimeRef.current;
      if (todayKey !== lastFetchedDayRef.current || elapsed > 30 * 60 * 1000) {
        fetchLiveSecurityNews();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [fetchLiveSecurityNews]);

  // Smooth continuous auto-scrolling marquee (exact Image 3 behavior)
  useEffect(() => {
    if (reducedMotion) return;
    const container = scrollRef.current;
    if (!container) return;

    let animId: number;
    const speed = 0.65;

    const step = () => {
      if (!isPaused && container) {
        container.scrollLeft += speed;
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, reducedMotion, cards]);

  const infiniteCards = [...cards, ...cards];

  return (
    <section id="news" className="py-16 sm:py-20 relative overflow-hidden">
      <div id="media" className="absolute -top-12 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with restored Image 1 cartouche */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <div className="cartouche-badge mb-3 select-none">
            DAILY THREAT DISPATCH
          </div>
          <h2 className="patr-chamfer text-xl sm:text-4xl md:text-5xl font-bold font-patr text-[#030522] bg-[#00d4ff] px-4 sm:px-8 py-2 sm:py-3 tracking-tight inline-block uppercase select-none shadow-[0_0_26px_rgba(0,212,255,0.4)] mb-3 max-w-full text-center">
            Live Cyber Threat Dispatch
          </h2>

          {/* Daily Refresh Telemetry Subtitle */}
          <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-[#9eb2d8] select-none">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
            <span className="text-[#00d4ff]">{feedSource}</span>
            <span>•</span>
            <span>{lastUpdated}</span>
            <span>•</span>
            <button
              type="button"
              onClick={fetchLiveSecurityNews}
              title="Sync latest 24h dispatch"
              className="inline-flex items-center gap-1 text-[#9eb2d8] hover:text-[#00d4ff] transition-colors ml-1 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin text-[#00d4ff]" : ""}`} />
              <span className="text-[10px]">SYNC</span>
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Container with Seamless Edge Dissolve & Blur */}
        <div className="relative">
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="news-carousel-mask flex gap-5 overflow-x-auto pb-4 no-scrollbar focus:outline-none -mx-4 px-10 sm:mx-0 sm:px-14"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
          {infiniteCards.map((card, idx) => (
            <a
              key={`${card.id}-loop-${idx}`}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${card.outlet}: ${card.title}`}
              className="flex-none w-[285px] sm:w-[310px] md:w-[325px] bg-[#070b24] border border-[#1d2c7a]/90 hover:border-[#00d4ff]/70 rounded-xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-[#00d4ff]/15 cursor-pointer text-inherit no-underline select-none"
            >
              {/* Top Accent Rim */}
              <div
                className="h-[2px] w-full"
                style={{ backgroundColor: card.accentColor }}
              />

              {/* Banner Area */}
              <div className="relative h-[155px] w-full overflow-hidden select-none bg-black flex items-center justify-center">
                {card.bannerType === "image" && card.bannerImage ? (
                  <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-105">
                    <img
                      src={card.bannerImage.src}
                      alt={card.bannerImage.alt}
                      className="w-full h-full object-cover brightness-[0.7] contrast-[1.1]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070b24] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-3">
                      <span className="font-patr text-xl font-black tracking-wider text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        {card.bannerImage.overlayLabel}
                      </span>
                    </div>
                  </div>
                ) : card.bannerWordmark ? (
                  <div
                    className="w-full h-full flex items-center justify-center relative p-4 transition-transform duration-500 group-hover:scale-105"
                    style={{ background: card.bannerWordmark.bgGradient }}
                  >
                    <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                    <span
                      className={card.bannerWordmark.fontFamily}
                      style={{
                        color: card.bannerWordmark.color,
                        textShadow: card.bannerWordmark.glow,
                      }}
                    >
                      {card.bannerWordmark.text}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Content Area */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Badges Row */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3 font-mono">
                    {card.badges.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#04071a] text-[#00d4ff] border border-[#00d4ff]/35"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Headline */}
                  <h3 className="text-[15px] sm:text-base font-sans font-bold text-white group-hover:text-[#00d4ff] transition-colors leading-snug line-clamp-3">
                    {card.title}
                  </h3>
                </div>

                {/* Bottom Action Link */}
                <div className="pt-6">
                  <span className="inline-block font-mono text-xs font-bold tracking-widest text-[#00d4ff] group-hover:underline group-hover:text-white transition-colors">
                    {card.actionText}
                  </span>
                </div>
              </div>
            </a>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

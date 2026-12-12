"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw, ExternalLink } from "lucide-react";
import { getDailyMediaNews, MediaCard } from "@/data/mediaNewsData";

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
  const [cards, setCards] = useState<MediaCard[]>(() => getDailyMediaNews().cards.slice(0, 6));
  const [lastUpdated, setLastUpdated] = useState<string>(() => getDailyMediaNews().lastUpdatedFormatted);
  const [feedSource, setFeedSource] = useState<string>("LIVE WIRE");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchLiveSecurityNews = useCallback(async () => {
    setIsRefreshing(true);

    // 1. Primary live daily cybersecurity feed: The Hacker News via rss2json (CORS-friendly, JSON)
    try {
      const res = await fetch(
        "https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ffeeds.feedburner.com%2FTheHackersNews",
        { signal: AbortSignal.timeout(4500) }
      );
      if (res.ok) {
        const json = await res.json();
        if (json?.status === "ok" && Array.isArray(json.items) && json.items.length > 0) {
          const liveCards: MediaCard[] = json.items.slice(0, 6).map((item: any, idx: number) => {
            const cleanedDesc = stripHtmlTags(item.description || item.content || "");
            const snippet = cleanedDesc.length > 155 ? `${cleanedDesc.slice(0, 152)}...` : cleanedDesc;
            const datePart = (item.pubDate || "").split(" ")[0] || new Date().toISOString().slice(0, 10);
            const primaryCat =
              Array.isArray(item.categories) && item.categories.length > 0
                ? String(item.categories[0]).toUpperCase()
                : "ADVISORY";

            return {
              id: `thn-live-${idx}-${datePart}`,
              outlet: "THE HACKER NEWS",
              accentColor: "#00d4ff",
              bannerType: "wordmark",
              badges: ["THE HACKER NEWS", primaryCat],
              title: item.title || "Security Dispatch",
              actionText: "READ →",
              url: item.link || "https://thehackernews.com/",
              dateStr: datePart,
              summary: snippet || "Live daily cybersecurity intelligence briefing.",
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
      // Fall back to HN Algolia cybersecurity query
    }

    // 2. Secondary live daily cybersecurity feed: HN Algolia cybersecurity stories
    try {
      const hnRes = await fetch(
        "https://hn.algolia.com/api/v1/search_by_date?query=cybersecurity%20vulnerability&tags=story&hitsPerPage=6",
        { signal: AbortSignal.timeout(4000) }
      );
      if (hnRes.ok) {
        const hnJson = await hnRes.json();
        const hits = Array.isArray(hnJson?.hits) ? hnJson.hits.filter((h: any) => h.url && h.title) : [];
        if (hits.length > 0) {
          const hnCards: MediaCard[] = hits.slice(0, 6).map((h: any, idx: number) => ({
            id: `hn-live-${h.objectID || idx}`,
            outlet: "SEC WIRE",
            accentColor: "#00d4ff",
            bannerType: "wordmark",
            badges: ["CYBER INTEL", "LIVE FEED"],
            title: h.title,
            actionText: "READ →",
            url: h.url,
            dateStr: (h.created_at || "").slice(0, 10),
            summary: `Community threat & vulnerability signal (${h.points ?? 0} points • ${h.num_comments ?? 0} comments).`,
          }));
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

    // 3. Deterministic 24h fallback
    const fallback = getDailyMediaNews(new Date());
    setCards(fallback.cards.slice(0, 6));
    setLastUpdated(fallback.lastUpdatedFormatted);
    setFeedSource("DAILY BRIEFING");
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    fetchLiveSecurityNews();
  }, [fetchLiveSecurityNews]);

  return (
    <section id="news" className="py-16 sm:py-20 relative overflow-hidden">
      <div id="media" className="absolute -top-12 left-0" />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <div className="cartouche-badge mb-2.5 select-none">01 // DAILY THREAT DISPATCH</div>
          <h2 className="font-patr text-2xl sm:text-4xl font-bold text-white tracking-wide uppercase">
            Live Security News
          </h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-[#9eb2d8]">
            <span className="inline-block w-2 h-2 bg-[#00d4ff] rotate-45 shadow-[0_0_8px_#00d4ff]" />
            <span className="text-[#00d4ff] font-semibold tracking-wider">{feedSource}</span>
            <span className="text-[#2a3bff]">•</span>
            <span>{lastUpdated}</span>
            <button
              type="button"
              onClick={fetchLiveSecurityNews}
              disabled={isRefreshing}
              className="patr-chamfer-sm ml-1 inline-flex items-center gap-1.5 px-3 py-1 bg-[#08154a] border border-[#00d4ff]/60 hover:bg-[#00d4ff] hover:text-[#030522] text-[#00d4ff] font-patr text-[11px] font-bold tracking-wider transition-colors cursor-pointer"
              title="Refresh daily security news"
            >
              <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>{isRefreshing ? "SYNCING..." : "SYNC >"}</span>
            </button>
          </div>
        </div>

        {/* PATR HUD Double-Bordered Container with Corner Radar Reticles */}
        <div className="relative mx-auto">
          {/* Top-Left Circular HUD Dial Reticle (matching PATR Import your Code frame) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 90 90"
            className="hidden md:block absolute -top-9 -left-9 w-24 h-24 z-20 pointer-events-none"
          >
            <circle cx="45" cy="45" r="38" stroke="#2a3bff" strokeWidth="1.5" fill="none" strokeDasharray="36 12 18 10" />
            <circle cx="45" cy="45" r="27" stroke="#00d4ff" strokeWidth="1.5" fill="#04082b" fillOpacity="0.85" strokeDasharray="20 8" />
            <circle cx="45" cy="45" r="5" fill="#00d4ff" />
            <line x1="7" y1="45" x2="24" y2="45" stroke="#00d4ff" strokeWidth="1.2" />
            <line x1="66" y1="45" x2="83" y2="45" stroke="#00d4ff" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="2.5" fill="#00d4ff" />
          </svg>

          {/* Top-Right Circular HUD Dial Reticle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 90 90"
            className="hidden md:block absolute -top-8 -right-8 w-20 h-20 z-20 pointer-events-none"
          >
            <circle cx="45" cy="45" r="34" stroke="#00d4ff" strokeWidth="1.5" fill="none" strokeDasharray="48 16" />
            <circle cx="45" cy="45" r="20" stroke="#2a3bff" strokeWidth="1.5" fill="#04082b" fillOpacity="0.8" />
            <circle cx="67" cy="23" r="3" fill="#00d4ff" />
          </svg>

          {/* Main HUD Box */}
          <div className="patr-chamfer border-2 border-[#2a3bff] bg-[#060f3d]/85 shadow-[0_0_32px_rgba(42,59,255,0.3)] p-4 sm:p-6 md:p-8 relative">
            {/* Top Tick Rail */}
            <div className="hidden sm:flex items-center justify-between px-4 pb-3 mb-4 border-b border-[#00d4ff]/25 text-[10px] font-mono text-[#00d4ff]/70 tracking-widest select-none">
              <span>|||| ||| || |||| THREAT TELEMETRY FEED</span>
              <span>AUTO-ROTATE // 24H</span>
            </div>

            {/* Responsive News Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {cards.map((card) => (
                <article
                  key={card.id}
                  className="patr-chamfer-sm bg-[#03092b]/90 border border-[#2a3bff]/60 hover:border-[#00d4ff] p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all group shadow-[0_0_18px_rgba(0,212,255,0.06)] hover:shadow-[0_0_24px_rgba(0,212,255,0.22)]"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-patr uppercase tracking-wider">
                      <span className="px-2 py-0.5 bg-[#0b1b5e] border border-[#00d4ff]/40 text-[#00d4ff] font-bold">
                        {card.badges[0]}
                      </span>
                      <span className="text-[#8ca4d0] font-mono">{card.dateStr}</span>
                    </div>

                    <h3 className="font-patr font-semibold text-base text-white group-hover:text-[#00d4ff] transition-colors leading-snug line-clamp-3">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#9eb2d8] leading-relaxed line-clamp-3">
                      {card.summary}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#768dbb] uppercase">
                      {card.badges[1] || "BRIEF"}
                    </span>
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="patr-chamfer-sm inline-flex items-center gap-1.5 bg-[#00d4ff] hover:bg-[#55eaff] text-[#030522] font-patr font-bold text-[11px] tracking-[0.12em] uppercase px-3 py-1.5 transition-colors"
                    >
                      <span>{card.actionText.replace("→", ">")}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Tick Rail */}
            <div className="hidden sm:flex items-center justify-between px-4 pt-3 mt-5 border-t border-[#2a3bff]/30 text-[10px] font-mono text-[#768dbb] tracking-widest select-none">
              <span>SYS.STREAM: ACTIVE</span>
              <span>SOURCE // LIVE PUBLIC SECURITY DISPATCHES</span>
            </div>
          </div>

          {/* PATR Circuit Trace Lines & 3D Wireframe Terrain Mesh SVG */}
          <div className="w-full -mt-1 overflow-hidden select-none pointer-events-none" aria-hidden="true">
            <svg viewBox="0 0 900 130" className="w-full h-auto" fill="none">
              {/* Orthogonal Circuit Trace Leader Lines connecting HUD to Diamond Nodes */}
              <polyline points="210,0 210,48 165,86" stroke="#00d4ff" strokeWidth="1.2" opacity="0.75" />
              <polyline points="690,0 690,38 615,74" stroke="#00d4ff" strokeWidth="1.2" opacity="0.75" />
              {/* Perspective Wireframe Mountain Mesh */}
              <path
                d="M40 112 Q 160 55, 290 92 T 530 78 T 760 95 T 860 112"
                stroke="#2a3bff"
                strokeWidth="1.1"
                opacity="0.55"
              />
              <path
                d="M80 120 Q 210 68, 340 100 T 580 86 T 820 118"
                stroke="#00d4ff"
                strokeWidth="0.9"
                opacity="0.35"
              />
              <path
                d="M120 126 Q 260 82, 410 108 T 660 96 T 790 126"
                stroke="#2a3bff"
                strokeWidth="0.85"
                opacity="0.45"
              />
              {/* Wireframe cross ribs */}
              <line x1="165" y1="86" x2="210" y2="124" stroke="#2a3bff" strokeWidth="0.8" opacity="0.4" />
              <line x1="340" y1="100" x2="380" y2="68" stroke="#2a3bff" strokeWidth="0.8" opacity="0.4" />
              <line x1="530" y1="78" x2="575" y2="122" stroke="#2a3bff" strokeWidth="0.8" opacity="0.4" />
              <line x1="615" y1="74" x2="670" y2="120" stroke="#2a3bff" strokeWidth="0.8" opacity="0.4" />
              {/* Glowing Cyan Diamond Terrain Nodes */}
              <rect x="160" y="81" width="10" height="10" transform="rotate(45 165 86)" fill="#00d4ff" />
              <rect x="375" y="68" width="10" height="10" transform="rotate(45 380 73)" fill="#00d4ff" />
              <rect x="610" y="69" width="10" height="10" transform="rotate(45 615 74)" fill="#00d4ff" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

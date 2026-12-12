"use client";

import React, { useState, useEffect } from "react";
import DecryptText from "./DecryptText";

interface VisitorInfo {
  ip: string;
  dns: string;
  isp: string;
  loaded: boolean;
}

export default function Win95VisitorBar({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [info, setInfo] = useState<VisitorInfo>({
    ip: "fetching...",
    dns: "resolving...",
    isp: "detecting...",
    loaded: false,
  });

  useEffect(() => {
    let isMounted = true;

    async function fetchVisitorIntelligence() {
      try {
        const res = await fetch("https://ipwho.is/", {
          signal: AbortSignal.timeout(4000),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.success !== false && data.ip) {
            const detectedIp = data.ip || "unavailable";
            const detectedDns = data.connection?.domain || "unavailable";
            const detectedIsp = data.connection?.isp || data.connection?.org || "unavailable";

            if (isMounted) {
              setInfo({
                ip: detectedIp,
                dns: detectedDns,
                isp: detectedIsp,
                loaded: true,
              });
              return;
            }
          }
        }
      } catch {
        // Fallback to ipify
      }

      try {
        const ipRes = await fetch("https://api.ipify.org?format=json", {
          signal: AbortSignal.timeout(3000),
        });
        if (ipRes.ok) {
          const ipData = await ipRes.json();
          if (isMounted && ipData?.ip) {
            setInfo({
              ip: ipData.ip,
              dns: "unavailable",
              isp: "unavailable",
              loaded: true,
            });
            return;
          }
        }
      } catch {
        // Fallback when lookups fail
      }

      if (isMounted) {
        setInfo({
          ip: "unavailable",
          dns: "unavailable",
          isp: "unavailable",
          loaded: true,
        });
      }
    }

    fetchVisitorIntelligence();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div
      className="bg-[#C0C0C0] px-1.5 py-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-dos text-black select-none border-b border-[#808080]"
      role="region"
      aria-label="Operator header and live visitor telemetry"
    >
      {/* Left Win95 Sunken Cell: ayush singh (preserved from Image 2) */}
      <div className="win95-sunken bg-[#C0C0C0] px-2 py-0.5 flex items-center justify-between sm:justify-start gap-2 font-bold tracking-wider">
        <span className="text-[#000080]">
          {reducedMotion ? "ayush singh" : <DecryptText text="ayush singh" />}
        </span>
      </div>

      {/* Right Win95 Sunken Cell: Live IP / DNS / ISP (preserved from Image 2) */}
      <div className="win95-sunken bg-[#000000] text-[#C0C0C0] px-2 py-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] leading-tight overflow-hidden">
        <span className="inline-flex items-center gap-1">
          <span
            className={`inline-block w-1.5 h-1.5 ${
              info.ip === "unavailable"
                ? "bg-[#FF5555]"
                : info.loaded
                ? "bg-[#55FF55]"
                : "bg-[#FFFF55]"
            }`}
            aria-hidden="true"
          />
          <span className="text-[#55FF55] font-bold">IP:</span>
          <span className="text-white select-all break-all">{info.ip}</span>
        </span>

        <span className="text-[#808080]" aria-hidden="true">
          |
        </span>

        <span className="inline-flex items-center gap-1">
          <span className="text-[#55FFFF] font-bold">DNS:</span>
          <span className="text-white">{info.dns}</span>
        </span>

        <span className="text-[#808080]" aria-hidden="true">
          |
        </span>

        <span className="inline-flex items-center gap-1 min-w-0">
          <span className="text-[#FFFF55] font-bold">ISP:</span>
          <span className="text-white truncate max-w-[180px] sm:max-w-[220px]" title={info.isp}>
            {info.isp}
          </span>
        </span>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";

interface VisitorInfo {
  ip: string;
  dns: string;
  isp: string;
  loaded: boolean;
}

export default function VisitorTelemetry() {
  const [info, setInfo] = useState<VisitorInfo>({
    ip: "FETCHING...",
    dns: "RESOLVING...",
    isp: "DETECTING...",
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
        // Fallback if primary timed out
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
        // Fallback default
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
    <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 sm:gap-x-4 gap-y-1.5 font-mono text-[11px] text-[#8ca4d0] select-none max-w-full text-center md:text-right">
      <span className="flex items-center gap-1.5">
        <span
          className={`w-2 h-2 rotate-45 ${
            info.ip === "unavailable"
              ? "bg-[#ff4466]"
              : info.loaded
              ? "bg-[#00d4ff] shadow-[0_0_8px_#00d4ff]"
              : "bg-[#00d4ff] animate-ping"
          }`}
        />
        <span className="text-[#00d4ff] font-bold">IP:</span>
        <span className="text-white font-medium select-all">{info.ip}</span>
      </span>

      <span className="text-[#2a3bff]">•</span>

      <span className="flex items-center gap-1.5">
        <span className="text-[#7dd3fc] font-bold">DNS:</span>
        <span className="text-white font-medium">{info.dns}</span>
      </span>

      <span className="text-[#2a3bff]">•</span>

      <span className="flex items-center gap-1.5">
        <span className="text-[#55eaff] font-bold">ISP:</span>
        <span className="text-white font-medium truncate max-w-[220px]" title={info.isp}>
          {info.isp}
        </span>
      </span>
    </div>
  );
}

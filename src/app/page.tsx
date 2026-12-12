"use client";

import GlitchCursor from "@/components/GlitchCursor";
import Win95Desktop from "@/components/Win95Desktop";

export default function Home() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#008080]">
      {/* Preserved Custom Mouse Pointer */}
      <GlitchCursor />

      {/* Windows 95 AYUSH-DOS Interface */}
      <Win95Desktop />
    </div>
  );
}

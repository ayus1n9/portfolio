import React from "react";

export function DosPromptLogoIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="0" y="1" width="16" height="14" fill="#C0C0C0" />
      <rect x="0" y="1" width="16" height="1" fill="#FFFFFF" />
      <rect x="0" y="1" width="1" height="14" fill="#FFFFFF" />
      <rect x="15" y="1" width="1" height="14" fill="#000000" />
      <rect x="0" y="14" width="16" height="1" fill="#000000" />
      <rect x="2" y="2" width="12" height="2" fill="#000080" />
      <rect x="2" y="4" width="12" height="9" fill="#000000" />
      <rect x="3" y="6" width="2" height="1" fill="#4DFF88" />
      <rect x="3" y="7" width="1" height="2" fill="#4DFF88" />
      <rect x="3" y="9" width="2" height="1" fill="#4DFF88" />
      <rect x="6" y="7" width="1" height="1" fill="#C0C0C0" />
      <rect x="8" y="6" width="1" height="1" fill="#4DFF88" />
      <rect x="9" y="7" width="1" height="1" fill="#4DFF88" />
      <rect x="8" y="8" width="1" height="1" fill="#4DFF88" />
      <rect x="10" y="9" width="2" height="1" fill="#FFFFFF" />
    </svg>
  );
}

export function DesktopTerminalIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="4" width="28" height="24" fill="#C0C0C0" />
      <rect x="2" y="4" width="28" height="2" fill="#FFFFFF" />
      <rect x="2" y="4" width="2" height="24" fill="#FFFFFF" />
      <rect x="28" y="4" width="2" height="24" fill="#000000" />
      <rect x="2" y="26" width="28" height="2" fill="#000000" />
      <rect x="4" y="6" width="24" height="4" fill="#000080" />
      <rect x="25" y="7" width="2" height="2" fill="#C0C0C0" />
      <rect x="4" y="10" width="24" height="15" fill="#000000" />
      <path d="M7 14H10V15H8V18H10V19H7V14Z" fill="#55FF55" />
      <rect x="11" y="15" width="1" height="1" fill="#C0C0C0" />
      <rect x="11" y="17" width="1" height="1" fill="#C0C0C0" />
      <path d="M13 14H14V15H15V16H16V17H15V18H14V19H13V18H14V17H15V16H14V15H13V14Z" fill="#55FF55" />
      <rect x="17" y="18" width="4" height="1" fill="#FFFFFF" />
    </svg>
  );
}

export function FolderPixelIcon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3 7H12L14 9H28V25H3V7Z" fill="#FFCC00" />
      <rect x="3" y="7" width="9" height="1" fill="#FFFF99" />
      <rect x="3" y="7" width="1" height="18" fill="#FFFF99" />
      <rect x="14" y="9" width="14" height="1" fill="#FFFF99" />
      <rect x="2" y="11" width="27" height="14" fill="#FFE066" />
      <rect x="2" y="11" width="27" height="1" fill="#FFFFFF" />
      <rect x="2" y="25" width="27" height="1" fill="#000000" />
      <rect x="28" y="9" width="1" height="17" fill="#000000" />
      <rect x="3" y="24" width="25" height="1" fill="#808000" />
    </svg>
  );
}

export function FileDocPixelIcon({ size = 32, badge = "PDF" }: { size?: number; badge?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 3H20L26 9V29H6V3Z" fill="#FFFFFF" />
      <path d="M20 3V9H26L20 3Z" fill="#C0C0C0" />
      <rect x="6" y="3" width="14" height="1" fill="#000000" />
      <rect x="6" y="3" width="1" height="26" fill="#000000" />
      <rect x="25" y="9" width="1" height="20" fill="#000000" />
      <rect x="6" y="28" width="20" height="1" fill="#000000" />
      <rect x="20" y="3" width="1" height="6" fill="#000000" />
      <rect x="20" y="9" width="6" height="1" fill="#000000" />
      <rect x="9" y="12" width="13" height="2" fill="#808080" />
      <rect x="9" y="16" width="13" height="2" fill="#808080" />
      <rect x="9" y="20" width="14" height="6" fill={badge === "PDF" ? "#CC0000" : "#000080"} />
    </svg>
  );
}

export function NetworkLinkPixelIcon({ size = 32, accent = "#000080" }: { size?: number; accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4" width="24" height="18" fill="#C0C0C0" />
      <rect x="4" y="4" width="24" height="1" fill="#FFFFFF" />
      <rect x="4" y="4" width="1" height="18" fill="#FFFFFF" />
      <rect x="27" y="4" width="1" height="18" fill="#000000" />
      <rect x="4" y="21" width="24" height="1" fill="#000000" />
      <rect x="7" y="7" width="18" height="12" fill={accent} />
      <rect x="10" y="10" width="12" height="2" fill="#FFFFFF" />
      <rect x="10" y="14" width="8" height="2" fill="#55FFFF" />
      <rect x="14" y="22" width="4" height="3" fill="#808080" />
      <rect x="4" y="25" width="24" height="2" fill="#000000" />
      <rect x="8" y="24" width="16" height="2" fill="#C0C0C0" />
    </svg>
  );
}

export function CopyToolbarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="1" width="8" height="10" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
      <rect x="4" y="4" width="4" height="1" fill="#808080" />
      <rect x="4" y="6" width="4" height="1" fill="#808080" />
      <rect x="6" y="5" width="8" height="10" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
      <rect x="8" y="8" width="4" height="1" fill="#000080" />
      <rect x="8" y="10" width="4" height="1" fill="#000080" />
      <rect x="8" y="12" width="3" height="1" fill="#000080" />
    </svg>
  );
}

export function FullscreenToolbarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="1" width="14" height="14" fill="#FFFFFF" stroke="#000080" strokeWidth="1" />
      <path d="M8 2L10 4H6L8 2Z" fill="#CC0055" />
      <path d="M8 14L10 12H6L8 14Z" fill="#CC0055" />
      <path d="M2 8L4 6V10L2 8Z" fill="#CC0055" />
      <path d="M14 8L12 6V10L14 8Z" fill="#CC0055" />
      <rect x="7" y="4" width="2" height="8" fill="#000080" />
      <rect x="4" y="7" width="8" height="2" fill="#000080" />
    </svg>
  );
}

export function CrtToolbarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="2" width="14" height="10" fill="#000000" stroke="#000000" strokeWidth="1" />
      <rect x="2" y="3" width="12" height="8" fill="#003322" />
      <rect x="2" y="4" width="12" height="1" fill="#4DFF88" />
      <rect x="2" y="7" width="12" height="1" fill="#4DFF88" />
      <rect x="2" y="10" width="12" height="1" fill="#4DFF88" />
      <rect x="5" y="13" width="6" height="2" fill="#808080" />
    </svg>
  );
}

export function ThemeToolbarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" fill="#000000" stroke="#808080" strokeWidth="1" />
      <rect x="9" y="1" width="6" height="6" fill="#4DFF88" stroke="#000000" strokeWidth="1" />
      <rect x="1" y="9" width="6" height="6" fill="#FFB000" stroke="#000000" strokeWidth="1" />
      <rect x="9" y="9" width="6" height="6" fill="#0000AA" stroke="#000000" strokeWidth="1" />
    </svg>
  );
}

export function AudioToolbarIcon({ enabled }: { enabled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M2 6H5L9 3V13L5 10H2V6Z" fill="#000000" />
      {enabled ? (
        <>
          <rect x="11" y="6" width="1" height="4" fill="#000080" />
          <rect x="13" y="4" width="1" height="8" fill="#000080" />
        </>
      ) : (
        <>
          <path d="M11 5L14 11M14 5L11 11" stroke="#CC0000" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

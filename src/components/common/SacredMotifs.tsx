import React from "react";

export function LotusDividerIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 4C14 9 11 13 11 17C11 20.5 13.2 23 16 23C18.8 23 21 20.5 21 17C21 13 18 9 16 4Z"
        stroke="#B88A3B"
        strokeWidth="1.5"
        fill="rgba(200, 121, 38, 0.14)"
      />
      <path
        d="M11.5 21.5C7.5 20.5 5 17 5 13C8.5 13.5 11 16 11.5 19"
        stroke="#B88A3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M20.5 21.5C24.5 20.5 27 17 27 13C23.5 13.5 21 16 20.5 19"
        stroke="#B88A3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M7 25.5H25"
        stroke="#B88A3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KulguruEmblem({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kg-emblem-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9C27A" />
          <stop offset="0.5" stopColor="#B88A3B" />
          <stop offset="1" stopColor="#8A5A1E" />
        </linearGradient>
        <linearGradient id="kg-emblem-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6B24A" />
          <stop offset="1" stopColor="#C2621B" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30.5" fill="#FFFDF8" stroke="url(#kg-emblem-ring)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="25.5" stroke="#B88A3B" strokeWidth="0.9" strokeDasharray="1.6 2.2" />
      {/* flame */}
      <path
        d="M32 11 C28.5 17 26.5 20.5 26.5 24.5 C26.5 28 29 30.5 32 30.5 C35 30.5 37.5 28 37.5 24.5 C37.5 20.5 35.5 17 32 11 Z"
        fill="url(#kg-emblem-flame)"
      />
      <path
        d="M32 18.5 C30.4 21.4 29.6 23 29.6 25 C29.6 26.6 30.7 27.8 32 27.8 C33.3 27.8 34.4 26.6 34.4 25 C34.4 23 33.6 21.4 32 18.5 Z"
        fill="#FBE39E"
      />
      {/* lotus */}
      <path d="M32 50 C27 46 26 40 32 33 C38 40 37 46 32 50 Z" fill="#702D2D" />
      <path d="M31 50 C24 49.5 19.5 45 18.5 38.5 C24.5 39.5 29 43.5 31 50 Z" fill="#8E3B2B" />
      <path d="M33 50 C40 49.5 44.5 45 45.5 38.5 C39.5 39.5 35 43.5 33 50 Z" fill="#8E3B2B" />
      <path d="M30 50.5 C23 51.5 16.5 49 13 44 C19.5 43 26 45.5 30 50.5 Z" fill="#C87926" />
      <path d="M34 50.5 C41 51.5 47.5 49 51 44 C44.5 43 38 45.5 34 50.5 Z" fill="#C87926" />
      <path d="M20 52.5 H44" stroke="#B88A3B" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Filled gold lotus used as a heading / top-bar ornament. */
export function LotusOrnament({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 40 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 2 C24.5 8 25 15 20 22 C15 15 15.5 8 20 2 Z" fill="#D9A24A" />
      <path d="M19 22 C12.5 21 8.5 16 8 9.5 C13.5 11 17.5 15.5 19 22 Z" fill="#C88A35" />
      <path d="M21 22 C27.5 21 31.5 16 32 9.5 C26.5 11 22.5 15.5 21 22 Z" fill="#C88A35" />
      <path d="M18 23 C11 24 4.5 21.5 1.5 16.5 C8 15.5 14 18 18 23 Z" fill="#B0782C" />
      <path d="M22 23 C29 24 35.5 21.5 38.5 16.5 C32 15.5 26 18 22 23 Z" fill="#B0782C" />
      <path d="M9 25.5 H31" stroke="#B88A3B" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** WhatsApp glyph (Lucide does not ship brand icons). */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.5 2 2 6.48 2 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A10.04 10.04 0 0 0 12.04 22C17.58 22 22 17.52 22 12S17.58 2 12.04 2Zm0 18.3c-1.5 0-2.98-.4-4.26-1.16l-.31-.18-3.04.8.81-2.96-.2-.31A8.26 8.26 0 0 1 3.76 12c0-4.57 3.72-8.29 8.28-8.29 4.57 0 8.21 3.72 8.21 8.29 0 4.57-3.64 8.3-8.21 8.3Z" />
    </svg>
  );
}

export function MandalaWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="0.8" />
      <circle
        cx="120"
        cy="120"
        r="92"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 4"
      />
      <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="42" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="16" stroke="currentColor" strokeWidth="0.8" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 8 C128 32, 128 52, 120 68 C112 52, 112 32, 120 8 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <line
            x1="120"
            y1="78"
            x2="120"
            y2="104"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </g>
      ))}
    </svg>
  );
}

/** Hanging brass temple bell on a chain. */
export function TempleBell({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 130"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kg-bell" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9A5414" />
          <stop offset="0.45" stopColor="#F2C46D" />
          <stop offset="1" stopColor="#9A5414" />
        </linearGradient>
      </defs>
      {[0, 12, 24, 36, 48, 60, 72].map((y) => (
        <ellipse
          key={y}
          cx="20"
          cy={y + 5}
          rx="3"
          ry="5"
          stroke="#B88A3B"
          strokeWidth="1.6"
        />
      ))}
      <circle cx="20" cy="84" r="3.5" fill="url(#kg-bell)" />
      <path
        d="M20 86 C11 86 8 94 8 104 C8 110 6 113 3 116 H37 C34 113 32 110 32 104 C32 94 29 86 20 86 Z"
        fill="url(#kg-bell)"
      />
      <rect x="2" y="115" width="36" height="4" rx="2" fill="#B0782C" />
      <circle cx="20" cy="124" r="4" fill="#9A5414" />
    </svg>
  );
}

/** Faint shikhara temple skyline used as a background watermark. */
export function TempleSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 220"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M150 8 L156 22 C172 40 178 70 180 100 H120 C122 70 128 40 144 22 Z" />
      <rect x="146" y="0" width="8" height="10" rx="2" />
      <path d="M80 60 L85 70 C96 84 100 104 102 124 H58 C60 104 64 84 75 70 Z" />
      <path d="M220 60 L225 70 C236 84 240 104 242 124 H198 C200 104 204 84 215 70 Z" />
      <path d="M30 110 L34 118 C42 128 45 140 46 150 H14 C15 140 18 128 26 118 Z" />
      <path d="M270 110 L274 118 C282 128 285 140 286 150 H254 C255 140 258 128 266 118 Z" />
      <rect x="6" y="150" width="288" height="70" />
      <rect x="50" y="124" width="200" height="30" />
      <rect x="112" y="100" width="76" height="26" />
    </svg>
  );
}

/** Pink lotus bloom used as a corner flourish. */
export function LotusFlower({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 110" fill="none" aria-hidden="true">
      <path d="M80 92 C58 88 34 70 26 40 C50 44 70 62 80 92 Z" fill="#F0A6A6" />
      <path d="M80 92 C102 88 126 70 134 40 C110 44 90 62 80 92 Z" fill="#F0A6A6" />
      <path d="M80 94 C60 80 54 52 62 24 C76 38 84 64 80 94 Z" fill="#F6BDB6" />
      <path d="M80 94 C100 80 106 52 98 24 C84 38 76 64 80 94 Z" fill="#F6BDB6" />
      <path d="M80 6 C92 26 94 62 80 94 C66 62 68 26 80 6 Z" fill="#FAD3CB" stroke="#E08A8F" strokeWidth="1.2" />
      <path d="M80 96 C56 100 22 96 4 78 C30 72 60 80 80 96 Z" fill="#E98A8A" />
      <path d="M80 96 C104 100 138 96 156 78 C130 72 100 80 80 96 Z" fill="#E98A8A" />
      <path d="M30 104 C60 96 100 96 130 104" stroke="#7FA36A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

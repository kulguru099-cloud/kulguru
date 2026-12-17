import React from "react";
import { CategoryId } from "@/types";

/**
 * Hand-drawn devotional illustrations for each service category.
 * Gradient ids are namespaced per category so several icons can share a page.
 */

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F7D27C" />
        <stop offset="0.55" stopColor="#D9932F" />
        <stop offset="1" stopColor="#9A5414" />
      </linearGradient>
      <linearGradient id={`${id}-saffron`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F4A340" />
        <stop offset="1" stopColor="#C2621B" />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFE3A3" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFE3A3" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Ganpati({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="30" r="27" fill={`url(#${id}-glow)`} />
      {/* ears */}
      <ellipse cx="15" cy="30" rx="10" ry="12.5" fill={`url(#${id}-saffron)`} />
      <ellipse cx="49" cy="30" rx="10" ry="12.5" fill={`url(#${id}-saffron)`} />
      <ellipse cx="15.5" cy="30" rx="6" ry="8.5" fill="#F7C27A" opacity="0.7" />
      <ellipse cx="48.5" cy="30" rx="6" ry="8.5" fill="#F7C27A" opacity="0.7" />
      {/* crown */}
      <path d="M23 18 L26 8 L29 13 L32 4 L35 13 L38 8 L41 18 Z" fill={`url(#${id}-gold)`} />
      <circle cx="32" cy="12" r="1.8" fill="#B3261E" />
      {/* head */}
      <ellipse cx="32" cy="28" rx="12.5" ry="12" fill={`url(#${id}-saffron)`} />
      <path d="M21 19 H43" stroke={`url(#${id}-gold)`} strokeWidth="3" strokeLinecap="round" />
      {/* trunk */}
      <path
        d="M30 33 C29 42 30 49 36 52 C41 54 45 50 42 46"
        stroke={`url(#${id}-saffron)`}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* tusk */}
      <path d="M37 35 C40 37 41 39 40 41" stroke="#FFF6E2" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* eyes and tilak */}
      <circle cx="26.5" cy="27" r="1.6" fill="#4A2C20" />
      <circle cx="37.5" cy="27" r="1.6" fill="#4A2C20" />
      <path d="M32 21 V25" stroke="#B3261E" strokeWidth="1.8" strokeLinecap="round" />
      {/* modak */}
      <path d="M12 56 C12 50 16 46 19 44 C22 46 26 50 26 56 Z" fill={`url(#${id}-gold)`} />
      <path d="M19 44 V56 M15.5 47.5 C16 51 16.5 54 17 56 M22.5 47.5 C22 51 21.5 54 21 56" stroke="#9A5414" strokeWidth="0.8" fill="none" />
    </>
  );
}

function Lakshmi({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="28" r="26" fill={`url(#${id}-glow)`} />
      {/* back petals */}
      <path d="M32 40 C22 38 13 31 10 21 C20 21 28 28 32 40 Z" fill="#E98A8A" />
      <path d="M32 40 C42 38 51 31 54 21 C44 21 36 28 32 40 Z" fill="#E98A8A" />
      {/* mid petals */}
      <path d="M32 41 C24 35 20 25 22 14 C29 20 33 30 32 41 Z" fill="#F2A5A0" />
      <path d="M32 41 C40 35 44 25 42 14 C35 20 31 30 32 41 Z" fill="#F2A5A0" />
      {/* centre petal */}
      <path d="M32 8 C38 17 39 31 32 41 C25 31 26 17 32 8 Z" fill="#F7C6BE" stroke="#D9767A" strokeWidth="0.8" />
      <path d="M32 14 V36" stroke="#D9767A" strokeWidth="0.8" />
      {/* lotus base */}
      <path d="M14 42 C20 46 44 46 50 42 C46 48 18 48 14 42 Z" fill="#7FA36A" />
      {/* coins */}
      <ellipse cx="22" cy="53" rx="7.5" ry="3" fill="#9A5414" />
      <ellipse cx="22" cy="51" rx="7.5" ry="3" fill={`url(#${id}-gold)`} />
      <ellipse cx="42" cy="54" rx="7.5" ry="3" fill="#9A5414" />
      <ellipse cx="42" cy="52" rx="7.5" ry="3" fill={`url(#${id}-gold)`} />
      <ellipse cx="32" cy="57" rx="7.5" ry="3" fill="#9A5414" />
      <ellipse cx="32" cy="55" rx="7.5" ry="3" fill={`url(#${id}-gold)`} />
    </>
  );
}

function Marriage({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="34" r="26" fill={`url(#${id}-glow)`} />
      <ellipse cx="24" cy="38" rx="13" ry="11" stroke={`url(#${id}-gold)`} strokeWidth="5" fill="none" />
      <ellipse cx="40" cy="38" rx="13" ry="11" stroke={`url(#${id}-gold)`} strokeWidth="5" fill="none" />
      {/* re-draw the left ring's lower arc so the rings appear interlinked */}
      <path d="M35.5 44 C33 47.5 28.5 49 24 49" stroke={`url(#${id}-gold)`} strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="24" cy="38" rx="13" ry="11" stroke="#FFF2CF" strokeWidth="1" fill="none" opacity="0.6" />
      <ellipse cx="40" cy="38" rx="13" ry="11" stroke="#FFF2CF" strokeWidth="1" fill="none" opacity="0.6" />
      {/* gem */}
      <path d="M40 20 L44.5 24 L40 30 L35.5 24 Z" fill="#E7F3FF" stroke="#9A5414" strokeWidth="1" />
      <path d="M35.5 24 H44.5" stroke="#9A5414" strokeWidth="0.8" />
      <path d="M48 14 L49 16.5 L51.5 17.5 L49 18.5 L48 21 L47 18.5 L44.5 17.5 L47 16.5 Z" fill="#F7D27C" />
    </>
  );
}

function Shanti({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="24" r="22" fill={`url(#${id}-glow)`} />
      {/* flame */}
      <path d="M32 6 C26 15 24 20 24 25 C24 30 27.5 33 32 33 C36.5 33 40 30 40 25 C40 20 38 15 32 6 Z" fill={`url(#${id}-saffron)`} />
      <path d="M32 15 C29 20 28.5 23 28.5 26 C28.5 28.5 30 30 32 30 C34 30 35.5 28.5 35.5 26 C35.5 23 35 20 32 15 Z" fill="#FFE08A" />
      <path d="M32 30 V35" stroke="#4A2C20" strokeWidth="1.4" strokeLinecap="round" />
      {/* diya bowl */}
      <path d="M8 36 H56 C54 47 44 54 32 54 C20 54 10 47 8 36 Z" fill={`url(#${id}-gold)`} />
      <path d="M8 36 H56" stroke="#9A5414" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M50 36 L60 32 L55 38 Z" fill={`url(#${id}-gold)`} />
      <path d="M16 43 C24 46 40 46 48 43" stroke="#FFF2CF" strokeWidth="1.2" fill="none" opacity="0.7" />
      <circle cx="22" cy="47" r="1.4" fill="#702D2D" />
      <circle cx="32" cy="49" r="1.4" fill="#702D2D" />
      <circle cx="42" cy="47" r="1.4" fill="#702D2D" />
      <ellipse cx="32" cy="57" rx="12" ry="2" fill="#9A5414" opacity="0.35" />
    </>
  );
}

function Graha({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <ellipse cx="32" cy="32" rx="28" ry="12" stroke="#B88A3B" strokeWidth="1" strokeDasharray="2 3" fill="none" />
      <circle cx="32" cy="32" r="13" fill={`url(#${id}-saffron)`} />
      <path d="M21 28 C27 30 37 30 43 27" stroke="#FFD08A" strokeWidth="2" fill="none" opacity="0.8" />
      <path d="M20 36 C27 38 37 38 44 35" stroke="#9A4A12" strokeWidth="2" fill="none" opacity="0.6" />
      <ellipse cx="32" cy="32" rx="19" ry="5" stroke={`url(#${id}-gold)`} strokeWidth="2.4" fill="none" transform="rotate(-14 32 32)" />
      <circle cx="6" cy="34" r="3.5" fill="#8C6A52" />
      <circle cx="58" cy="30" r="4" fill="#3E6FB0" />
      <circle cx="14" cy="22" r="2.6" fill="#C9C2B8" />
      <circle cx="50" cy="43" r="3" fill="#B3261E" />
      <circle cx="46" cy="16" r="2.2" fill="#F7D27C" />
    </>
  );
}

function Vastu({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="32" r="27" fill={`url(#${id}-glow)`} />
      {/* kalash finial */}
      <circle cx="32" cy="8" r="2.4" fill={`url(#${id}-gold)`} />
      <path d="M32 10 V14" stroke="#9A5414" strokeWidth="1.4" />
      {/* roof */}
      <path d="M6 30 L32 14 L58 30 Z" fill="#8E3B2B" />
      <path d="M6 30 L32 14 L58 30" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinejoin="round" fill="none" />
      {/* walls */}
      <rect x="12" y="30" width="40" height="24" fill="#F3D9A8" />
      <rect x="12" y="30" width="40" height="3" fill="#D9A45A" />
      {/* door */}
      <path d="M27 54 V44 C27 40.5 29.2 38.5 32 38.5 C34.8 38.5 37 40.5 37 44 V54 Z" fill="#702D2D" />
      {/* windows */}
      <rect x="16" y="38" width="7" height="7" rx="1" fill="#C87926" />
      <rect x="41" y="38" width="7" height="7" rx="1" fill="#C87926" />
      {/* plinth */}
      <rect x="8" y="54" width="48" height="4" rx="1" fill={`url(#${id}-gold)`} />
    </>
  );
}

function Om({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="32" r="27" fill={`url(#${id}-glow)`} />
      <text
        x="32"
        y="48"
        textAnchor="middle"
        fontSize="46"
        fontWeight="700"
        fill={`url(#${id}-saffron)`}
        style={{ fontFamily: "var(--font-devanagari), 'Noto Sans Devanagari', sans-serif" }}
      >
        ॐ
      </text>
    </>
  );
}

/** North-Indian style Janma Kundli chart. */
function Kundli({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="32" r="28" fill={`url(#${id}-glow)`} />
      <rect x="10" y="10" width="44" height="44" rx="3" fill="#FFF6E2" stroke={`url(#${id}-gold)`} strokeWidth="3" />
      <path d="M10 10 L54 54 M54 10 L10 54" stroke="#C87926" strokeWidth="1.6" />
      <path d="M32 10 L54 32 L32 54 L10 32 Z" stroke="#702D2D" strokeWidth="1.8" fill="none" />
      <circle cx="32" cy="21" r="2.6" fill={`url(#${id}-saffron)`} />
      <circle cx="21" cy="32" r="1.8" fill="#702D2D" />
      <circle cx="43" cy="32" r="1.8" fill="#702D2D" />
      <circle cx="32" cy="43" r="1.8" fill="#702D2D" />
      <path d="M51 4 L52.2 7 L55 8.2 L52.2 9.4 L51 12.4 L49.8 9.4 L47 8.2 L49.8 7 Z" fill="#F7D27C" />
    </>
  );
}

/** Open palm with the principal lines, for palmistry. */
function Palm({ id }: { id: string }) {
  return (
    <>
      <GoldDefs id={id} />
      <circle cx="32" cy="34" r="28" fill={`url(#${id}-glow)`} />
      <rect x="17" y="12" width="7" height="24" rx="3.5" fill={`url(#${id}-saffron)`} />
      <rect x="24.5" y="7" width="7" height="28" rx="3.5" fill={`url(#${id}-saffron)`} />
      <rect x="32" y="8" width="7" height="27" rx="3.5" fill={`url(#${id}-saffron)`} />
      <rect x="39.5" y="13" width="6.5" height="22" rx="3.25" fill={`url(#${id}-saffron)`} />
      <rect x="9" y="29" width="7" height="20" rx="3.5" fill={`url(#${id}-saffron)`} transform="rotate(-38 12.5 39)" />
      <path d="M17 30 H46 V46 C46 53 40.5 58 33 58 H29 C22 58 17 53 17 46 Z" fill={`url(#${id}-saffron)`} />
      <path d="M21 36 C27 38 35 37 43 34" stroke="#702D2D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M20 42 C27 42 35 43 41 46" stroke="#702D2D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M24 37 C22 44 24 51 29 55" stroke="#702D2D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M33 56 C34 49 34 42 36 36" stroke="#FFF2CF" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.8" />
    </>
  );
}

const RENDERERS: Record<CategoryId, (props: { id: string }) => React.ReactElement> = {
  ganpati: Ganpati,
  "lakshmi-prosperity": Lakshmi,
  marriage: Marriage,
  "shanti-nivaran": Shanti,
  "graha-puja": Graha,
  vastu: Vastu,
  "other-rituals": Om,
  consultation: Kundli,
};

interface CategoryIconProps {
  category: CategoryId;
  size?: number;
  className?: string;
  /** Extra namespace for gradient ids when the same icon renders twice on a page. */
  idSuffix?: string;
}

export default function CategoryIcon({
  category,
  size = 64,
  className,
  idSuffix = "",
}: CategoryIconProps) {
  const Renderer = RENDERERS[category];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <Renderer id={`kg-${category}${idSuffix}`} />
    </svg>
  );
}

/** Palm illustration used for the palmistry consultation card. */
export function PalmIcon({
  size = 64,
  className,
  idSuffix = "",
}: {
  size?: number;
  className?: string;
  idSuffix?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <Palm id={`kg-palm${idSuffix}`} />
    </svg>
  );
}

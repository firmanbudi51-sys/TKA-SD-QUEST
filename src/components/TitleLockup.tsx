export function TitleLockup() {
  return (
    <div className="select-none">
      <svg
        viewBox="0 0 540 132"
        className="w-full max-w-[460px] h-auto"
        role="img"
        aria-label="TKA SD Quest 2026/2027"
      >
        <defs>
          <linearGradient id="questTitleBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="questRibbonGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <filter id="questTitleShadow" x="-5%" y="-10%" width="112%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="0" floodColor="#1E3A8A" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Decorative subtle compass star on left */}
        <g transform="translate(26, 46)">
          <path
            d="M0 -22 L5.5 -6 L22 0 L5.5 6 L0 22 L-5.5 6 L-22 0 L-5.5 -6 Z"
            fill="url(#questRibbonGold)"
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="0" r="4" fill="#FFFBEB" />
        </g>

        {/* Main display title */}
        <g filter="url(#questTitleShadow)">
          <text
            x="60"
            y="64"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="58"
            letterSpacing="-1"
            fill="url(#questTitleBlue)"
            stroke="#FFFFFF"
            strokeWidth="8"
            paintOrder="stroke fill"
          >
            TKA SD
          </text>
          <text
            x="278"
            y="64"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="58"
            letterSpacing="-1"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="8"
            paintOrder="stroke fill"
          >
            Quest
          </text>
        </g>

        {/* Year ribbon banner */}
        <g transform="translate(60, 82)">
          <rect
            x="0"
            y="0"
            width="162"
            height="36"
            rx="10"
            fill="url(#questRibbonGold)"
            stroke="#92400E"
            strokeWidth="2.2"
          />
          <text
            x="81"
            y="24"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fontSize="19"
            fill="#0F172A"
          >
            2026/2027
          </text>
        </g>

        {/* Crisp mini tagline beside ribbon */}
        <text
          x="238"
          y="106"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="17"
          fill="#1E3A8A"
        >
          Matematika &amp; Bahasa Indonesia
        </text>
      </svg>
    </div>
  );
}

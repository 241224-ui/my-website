import { motion } from 'motion/react';

interface BirthdayCake18Props {
  litCandles: number;
  wished?: boolean;
  variant?: 'hero' | 'finale';
}

// 18 candles arranged cleanly: 7 across top crown, 11 across middle tier ledge
const TOP_TIER_CANDLES = Array.from({ length: 7 }, (_, i) => ({
  index: i,
  x: 112 + i * 16,
  y: 88,
  height: 26 + (i % 2) * 3,
}));

const MID_TIER_CANDLES = Array.from({ length: 11 }, (_, i) => ({
  index: i + 7,
  x: 78 + i * 16.4,
  y: 138,
  height: 24 + ((i + 1) % 2) * 3,
}));

const ALL_CANDLES = [...TOP_TIER_CANDLES, ...MID_TIER_CANDLES];

export function BirthdayCake18({
  litCandles,
  wished = false,
  variant = 'hero',
}: BirthdayCake18Props) {
  const isFinale = variant === 'finale';

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[390px]">
      {/* Ambient candle halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 left-1/2 h-44 w-64 -translate-x-1/2 rounded-full transition-opacity duration-700 blur-3xl ${
          litCandles > 0 ? 'opacity-100' : 'opacity-20'
        } ${
          wished || isFinale
            ? 'bg-[radial-gradient(circle,rgba(247,228,178,0.34)_0%,rgba(226,168,180,0.16)_50%,transparent_75%)]'
            : 'bg-[radial-gradient(circle,rgba(230,201,130,0.22)_0%,transparent_70%)]'
        }`}
      />

      <svg
        viewBox="0 0 320 265"
        className="relative z-10 h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
        role="img"
        aria-label={`Luxury black and gold birthday cake with 18 candles, ${litCandles} lit`}
      >
        <defs>
          <linearGradient id="cakeObsidian" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#09080c" />
            <stop offset="35%" stopColor="#1b1721" />
            <stop offset="70%" stopColor="#121017" />
            <stop offset="100%" stopColor="#070609" />
          </linearGradient>

          <linearGradient id="cakeGoldTrim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9c7926" />
            <stop offset="35%" stopColor="#f5df9d" />
            <stop offset="65%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8d6a1f" />
          </linearGradient>

          <linearGradient id="cakePlatter" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6e541b" />
            <stop offset="50%" stopColor="#f5df9d" />
            <stop offset="100%" stopColor="#6e541b" />
          </linearGradient>

          <radialGradient id="flameGlow" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#ffe38c" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Pedestal stand */}
        <ellipse cx="160" cy="242" rx="95" ry="11" fill="url(#cakePlatter)" opacity="0.85" />
        <path d="M142 224 L178 224 L186 240 L134 240 Z" fill="url(#cakeGoldTrim)" opacity="0.9" />
        <ellipse cx="160" cy="222" rx="124" ry="14" fill="url(#cakePlatter)" />
        <ellipse cx="160" cy="220" rx="116" ry="11" fill="#120f17" stroke="url(#cakeGoldTrim)" strokeWidth="1" />

        {/* Bottom Tier */}
        <rect x="46" y="166" width="228" height="54" rx="10" fill="url(#cakeObsidian)" stroke="#E6C982" strokeOpacity="0.35" strokeWidth="1.2" />
        <path d="M46 174 Q74 186 102 174 T160 174 T218 174 T274 174" fill="none" stroke="url(#cakeGoldTrim)" strokeWidth="1.8" opacity="0.75" />
        <rect x="46" y="212" width="228" height="5" rx="2.5" fill="url(#cakeGoldTrim)" opacity="0.85" />

        {/* Blush Rose Accents on Bottom Tier */}
        <circle cx="84" cy="196" r="6" fill="#E2A8B4" opacity="0.85" />
        <circle cx="84" cy="196" r="2.5" fill="#F7E4B2" opacity="0.9" />
        <circle cx="236" cy="196" r="6" fill="#E2A8B4" opacity="0.85" />
        <circle cx="236" cy="196" r="2.5" fill="#F7E4B2" opacity="0.9" />

        {/* Middle Tier */}
        <rect x="68" y="120" width="184" height="48" rx="9" fill="url(#cakeObsidian)" stroke="#E6C982" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M68 128 Q94 139 120 128 T172 128 T224 128 T252 128" fill="none" stroke="url(#cakeGoldTrim)" strokeWidth="1.5" opacity="0.8" />
        <rect x="68" y="162" width="184" height="4.5" rx="2" fill="url(#cakeGoldTrim)" opacity="0.9" />

        {/* Top Tier */}
        <rect x="98" y="76" width="124" height="45" rx="8" fill="url(#cakeObsidian)" stroke="#E6C982" strokeOpacity="0.48" strokeWidth="1.2" />
        <rect x="98" y="116" width="124" height="4" rx="2" fill="url(#cakeGoldTrim)" opacity="0.92" />

        {/* "18" Gold Monogram on Front of Top Tier */}
        <text
          x="160"
          y="105"
          textAnchor="middle"
          fill="url(#cakeGoldTrim)"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="24"
          fontWeight="700"
          letterSpacing="1"
        >
          18
        </text>

        {/* 18 Individual Candles */}
        {ALL_CANDLES.map((c) => {
          const isLit = c.index < litCandles;
          const topY = c.y - c.height;
          return (
            <g key={c.index}>
              {/* Candle Stick */}
              <rect
                x={c.x - 2.3}
                y={topY}
                width="4.6"
                height={c.height}
                rx="1.8"
                fill={c.index % 2 === 0 ? '#F7E4B2' : '#E2A8B4'}
                stroke="#8D6A1F"
                strokeWidth="0.45"
              />
              {/* Gold spiral stripe */}
              <line
                x1={c.x - 2}
                y1={topY + 6}
                x2={c.x + 2}
                y2={topY + 11}
                stroke="#9C7926"
                strokeWidth="0.8"
                opacity="0.7"
              />
              {/* Wick */}
              <line
                x1={c.x}
                y1={topY}
                x2={c.x}
                y2={topY - 3.5}
                stroke="#5A4B3C"
                strokeWidth="0.9"
              />

              {/* Animated Flame */}
              {isLit && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: wished ? 1.2 : 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Soft Glow Halo */}
                  <circle
                    cx={c.x}
                    cy={topY - 8}
                    r={wished ? 10 : 7}
                    fill="url(#flameGlow)"
                    opacity={wished ? 0.65 : 0.42}
                  />
                  {/* Outer Flame */}
                  <path
                    d={`M ${c.x} ${topY - 15} C ${c.x + 3.4} ${topY - 9}, ${c.x + 2.8} ${topY - 4}, ${c.x} ${topY - 3.5} C ${c.x - 2.8} ${topY - 4}, ${c.x - 3.4} ${topY - 9}, ${c.x} ${topY - 15} Z`}
                    fill="#FFCA58"
                    className="candle-flame"
                    style={{ animationDelay: `${(c.index % 6) * 0.18}s` }}
                  />
                  {/* Inner Bright Core */}
                  <ellipse
                    cx={c.x}
                    cy={topY - 6.5}
                    rx="1.1"
                    ry="2.6"
                    fill="#FFFDF5"
                  />
                </motion.g>
              )}
            </g>
          );
        })}
      </svg>

      <p className="mt-2 text-xs tracking-[0.2em] text-[#E6C982]/75 uppercase tabular-nums">
        {litCandles} of 18 Candles Glowing
      </p>
    </div>
  );
}

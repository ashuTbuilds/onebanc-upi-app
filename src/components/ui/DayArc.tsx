import React from 'react';
import { TimeMode } from '../../types';

interface DayArcProps {
  mode: TimeMode;
}

/**
 * Full 5-stage OneBanc Day-to-Night Arc:
 * Uses SVG pathLength="100" so the elapsed arc ends at the exact center
 * of the sun/moon orb on every state, with soft radial atmospheric glows
 * (zero hard-edged ovals or clipping).
 */
export const DayArc: React.FC<DayArcProps> = ({ mode }) => {
  // Exact precomputed Bezier arc-length fraction + coordinates on M 34 114 Q 196 -14 358 114
  const orbMap: Record<TimeMode, { x: number; y: number; frac: number }> = {
    default: { x: 79.4, y: 83.2, frac: 0.1546 },
    '9am': { x: 66.4, y: 91.0, frac: 0.112 },
    '2pm': { x: 196.0, y: 50.0, frac: 0.5 },
    '5pm': { x: 283.5, y: 68.7, frac: 0.7536 },
    '8pm': { x: 332.1, y: 95.2, frac: 0.9097 },
  };

  const orb = orbMap[mode];
  const isNight = mode === '8pm';
  const isSunset = mode === '5pm';

  const arcTrack = isNight
    ? 'rgba(255, 255, 255, 0.22)'
    : isSunset
    ? 'rgba(255, 244, 224, 0.34)'
    : mode === '9am'
    ? 'rgba(130, 68, 22, 0.22)'
    : 'rgba(18, 42, 78, 0.18)';

  const arcActive = isNight
    ? 'rgba(226, 232, 240, 0.92)'
    : isSunset
    ? 'url(#sunsetArcGrad)'
    : mode === '9am'
    ? '#C2591A'
    : '#1D4ED8';

  const labelColor =
    isNight || isSunset ? 'rgba(255, 255, 255, 0.76)' : 'rgba(13, 17, 32, 0.52)';

  return (
    <div className="relative w-full h-[116px] -mb-[44px] pointer-events-none select-none overflow-visible">
      <svg viewBox="0 0 392 128" className="w-full h-full overflow-visible">
        <defs>
          {/* Active sunset arc fades gracefully from warm blush-gold to bright amber */}
          <linearGradient id="sunsetArcGrad" x1="34" y1="114" x2="320" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255, 210, 150, 0.35)" />
            <stop offset="55%" stopColor="rgba(255, 218, 138, 0.85)" />
            <stop offset="100%" stopColor="#FFE08A" />
          </linearGradient>

          {/* Morning Sun */}
          <radialGradient id="sunMorningCore" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#FFF6C4" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </radialGradient>
          <radialGradient id="sunMorningGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#FB923C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
          </radialGradient>

          {/* Midday Sun */}
          <radialGradient id="sunMiddayCore" cx="40%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
          <radialGradient id="sunMiddayGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#FACC15" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </radialGradient>

          {/* 5 PM Golden-Hour Sunset Sun — soft atmospheric radial halo, ZERO hard edge! */}
          <radialGradient id="sunSunsetCore" cx="42%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="40%" stopColor="#FFD26E" />
            <stop offset="78%" stopColor="#FF9240" />
            <stop offset="100%" stopColor="#E65C2E" />
          </radialGradient>
          <radialGradient id="sunSunsetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE19A" stopOpacity="0.72" />
            <stop offset="32%" stopColor="#FFA852" stopOpacity="0.38" />
            <stop offset="68%" stopColor="#F47A48" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F47A48" stopOpacity="0" />
          </radialGradient>

          {/* 8 PM Full Moon */}
          <radialGradient id="moonGrad" cx="35%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </radialGradient>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#CBD5E1" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle twinkling stars for 8 PM Night */}
        {isNight && (
          <g fill="#FFFFFF">
            <circle cx="58" cy="24" r="1.2" opacity="0.65" />
            <circle cx="110" cy="14" r="0.9" opacity="0.45" />
            <circle cx="272" cy="16" r="1.3" opacity="0.6" />
            <circle cx="326" cy="28" r="1.0" opacity="0.5" />
            <circle cx="82" cy="52" r="0.8" opacity="0.4" />
            <circle cx="342" cy="56" r="1.1" opacity="0.55" />
          </g>
        )}

        {/* Base dashed arc */}
        <path
          d="M 34 114 Q 196 -14 358 114"
          fill="none"
          stroke={arcTrack}
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />

        {/* Exact elapsed arc using pathLength="100" so it meets the orb center to 0.00px */}
        <path
          d="M 34 114 Q 196 -14 358 114"
          pathLength="100"
          fill="none"
          stroke={arcActive}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="100"
          strokeDashoffset={100 * (1 - orb.frac)}
        />

        {/* Endpoints */}
        <text x="20" y="122" fontSize="10.5" fontWeight="600" fill={labelColor}>
          9a
        </text>
        <text x="362" y="122" fontSize="10.5" fontWeight="600" fill={labelColor}>
          8p
        </text>

        {/* Locked-on Sun / Moon marker (native SVG transform so it NEVER flies from 0,0!) */}
        <g transform={`translate(${orb.x} ${orb.y})`}>
          {isNight ? (
            <>
              <circle r="32" fill="url(#moonGlow)" />
              <circle r="9.5" fill="url(#moonGrad)" />
              <circle cx="3" cy="-2" r="2" fill="rgba(148,163,184,0.32)" />
              <circle cx="-2.5" cy="3" r="1.4" fill="rgba(148,163,184,0.28)" />
            </>
          ) : isSunset ? (
            <>
              <circle r="44" fill="url(#sunSunsetGlow)" />
              <circle r="13.5" fill="rgba(255, 224, 150, 0.34)" />
              <circle r="10.5" fill="url(#sunSunsetCore)" />
              <circle r="10.5" fill="none" stroke="rgba(255, 245, 210, 0.55)" strokeWidth="0.9" />
            </>
          ) : mode === '9am' ? (
            <>
              <circle r="34" fill="url(#sunMorningGlow)" />
              <circle r="10" fill="url(#sunMorningCore)" />
            </>
          ) : (
            <>
              <circle r="34" fill="url(#sunMiddayGlow)" />
              <circle r="10" fill="url(#sunMiddayCore)" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};

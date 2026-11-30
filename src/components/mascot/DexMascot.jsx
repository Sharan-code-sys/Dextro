/*
 * Original DEXTRO Mascot: "Dex"
 * Round space-explorer creature with explorer vest, glossy play-button chest badge,
 * translucent bubble helmet, and compass-shaped antenna (no owl, fox, or tiger).
 */
function DexMascot({
  mood = 'happy',
  size = 116,
  stage = 1,
  speech,
  className = '',
  showBadge = true,
  hat = null,
  costume = null,
  goggles = null,
  backpack = null,
  upgrade = null,
  stageName = null,
}) {
  const normalizedMood =
    mood === 'cheer' || mood === 'wave'
      ? 'happy'
      : mood === 'celebrate'
        ? 'celebrating'
        : mood === 'think'
          ? 'thinking'
          : mood;

  const isCelebrating = normalizedMood === 'celebrating' || normalizedMood === 'excited';
  const isSleepy = normalizedMood === 'sleepy';
  const isThinking = normalizedMood === 'thinking';
  const isEncouraging = normalizedMood === 'encouraging';
  const isProud = normalizedMood === 'proud';

  const suitStart =
    costume === 'nebula'
      ? '#7C3AED'
      : costume === 'aqua-cape'
        ? '#0D9488'
        : stage >= 5
          ? '#4338CA'
          : '#4F46E5';
  const suitEnd =
    costume === 'nebula'
      ? '#EC4899'
      : costume === 'aqua-cape'
        ? '#06B6D4'
        : '#6D28D9';

  const stageLabels = [
    'Hatchling',
    'Explorer',
    'Challenger',
    'Adventurer',
    'Master',
    'Legend',
  ];
  const badgeText = stageName || stageLabels[Math.max(0, Math.min(5, stage - 1))];

  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      {speech && (
        <div className="relative max-w-xs rounded-2xl border-2 border-indigo-200 bg-white px-4 py-2.5 text-left text-xs font-semibold text-indigo-950 shadow-lg sm:text-sm">
          <span className="mb-0.5 inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-teal-700">
            <span className="inline-block h-2 w-2 rounded-full bg-teal-500" />
            Dex · {badgeText}
          </span>
          <p className="leading-snug text-slate-700">{speech}</p>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-8 h-3.5 w-3.5 rotate-45 border-b-2 border-r-2 border-indigo-200 bg-white"
          />
        </div>
      )}

      <div className="relative inline-flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox="0 0 150 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={`Dex, the round space-explorer mascot in ${normalizedMood} expression (Stage ${stage}: ${badgeText})`}
          className="drop-shadow-lg"
        >
          {/* Legend / Master Cosmic Aura */}
          {stage >= 5 && (
            <circle
              cx="75"
              cy="86"
              r="62"
              stroke={stage >= 6 ? '#FACC15' : '#22D3EE'}
              strokeWidth="2.5"
              strokeDasharray="6 5"
              opacity="0.7"
            />
          )}

          {/* Soft Pastel Backdrop Circle */}
          <circle cx="75" cy="86" r="54" fill="url(#dexBgGlow)" />

          {/* Explorer Backpack / Jetpack Layer */}
          {(backpack === 'jetpack' || stage >= 4 || upgrade === 'turbo-wings') && (
            <g>
              <rect x="24" y="76" width="16" height="36" rx="8" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
              <rect x="110" y="76" width="16" height="36" rx="8" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
              {upgrade === 'turbo-wings' && (
                <>
                  <path d="M24 84L8 68L22 98Z" fill="#22D3EE" />
                  <path d="M126 84L142 68L128 98Z" fill="#22D3EE" />
                </>
              )}
            </g>
          )}

          {/* Hero Cape */}
          {costume === 'aqua-cape' && (
            <path d="M40 84L22 136H128L110 84Z" fill="#14B8A6" opacity="0.88" />
          )}

          {/* Compass Antenna on Top */}
          <line x1="75" y1="24" x2="75" y2="38" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <circle cx="75" cy="18" r="10" fill="#1E2970" stroke="#FACC15" strokeWidth="2.5" />
          {/* 4-point Compass Star */}
          <path
            d="M75 11L77.4 16L82.4 18L77.4 20L75 25L72.6 20L67.6 18L72.6 16L75 11Z"
            fill="#FACC15"
          />

          {/* Translucent Space Bubble Helmet */}
          <circle
            cx="75"
            cy="68"
            r="36"
            fill="url(#dexHelmetGlass)"
            stroke="#67E8F9"
            strokeWidth="2.8"
          />

          {/* Round Explorer Creature Head */}
          <circle cx="75" cy="70" r="28" fill="#A5B4FC" />
          <ellipse cx="75" cy="74" rx="23" ry="19" fill="#EEF2FF" />

          {/* Cheek Blushes */}
          <circle cx="56" cy="78" r="4" fill="#FB7185" opacity="0.55" />
          <circle cx="94" cy="78" r="4" fill="#FB7185" opacity="0.55" />

          {/* Optional Goggles Accessory */}
          {goggles === 'cyber-goggles' && (
            <g>
              <rect x="52" y="59" width="21" height="14" rx="7" fill="#22D3EE" fillOpacity="0.35" stroke="#0F766E" strokeWidth="2.2" />
              <rect x="77" y="59" width="21" height="14" rx="7" fill="#22D3EE" fillOpacity="0.35" stroke="#0F766E" strokeWidth="2.2" />
              <line x1="73" y1="66" x2="77" y2="66" stroke="#0F766E" strokeWidth="2.2" />
            </g>
          )}

          {/* Expressive Eyes by Mood */}
          {isCelebrating ? (
            <>
              <path d="M58 67C60 61 68 61 70 67" stroke="#14194A" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M80 67C82 61 90 61 92 67" stroke="#14194A" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : isSleepy ? (
            <>
              <path d="M58 67H70" stroke="#14194A" strokeWidth="3" strokeLinecap="round" />
              <path d="M80 67H92" stroke="#14194A" strokeWidth="3" strokeLinecap="round" />
              <text x="106" y="48" fill="#FDE047" fontSize="11" fontWeight="800">zZ</text>
            </>
          ) : (
            <>
              <circle cx={isThinking ? 66 : 64} cy="66" r="5.5" fill="#14194A" />
              <circle cx={isThinking ? 88 : 86} cy="66" r="5.5" fill="#14194A" />
              <circle cx={isThinking ? 68 : 66} cy="64" r="2" fill="#FFFFFF" />
              <circle cx={isThinking ? 90 : 88} cy="64" r="2" fill="#FFFFFF" />
            </>
          )}

          {/* Mouth Expression */}
          {isCelebrating || isProud ? (
            <path d="M67 78C70 84 80 84 83 78Z" fill="#FB7185" stroke="#14194A" strokeWidth="1.8" />
          ) : isEncouraging ? (
            <path d="M67 79C71 82 79 82 83 79" stroke="#14194A" strokeWidth="2.6" strokeLinecap="round" />
          ) : isThinking ? (
            <circle cx="76" cy="80" r="2.8" fill="#14194A" />
          ) : isSleepy ? (
            <path d="M70 80H80" stroke="#14194A" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <path d="M67 77C71 82 79 82 83 77" stroke="#14194A" strokeWidth="2.6" strokeLinecap="round" />
          )}

          {/* Helmet Highlight Reflection */}
          <path d="M47 52C52 43 60 39 68 38" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

          {/* Explorer Suit & Vest Body */}
          <rect x="44" y="96" width="62" height="40" rx="20" fill="url(#dexSuitGrad)" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Vest Straps (Stage 2+) */}
          {stage >= 2 && (
            <>
              <rect x="51" y="96" width="10" height="36" rx="4" fill="#F59E0B" />
              <rect x="89" y="96" width="10" height="36" rx="4" fill="#F59E0B" />
            </>
          )}

          {/* Glossy Play-Button Chest Emblem */}
          <circle cx="75" cy="116" r="12" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M72 110.5L81 116L72 121.5V110.5Z" fill="#FACC15" />

          {/* Rounded Explorer Arms */}
          <ellipse
            cx="37"
            cy={isCelebrating ? 98 : 112}
            rx="9"
            ry="13"
            transform={isCelebrating ? 'rotate(28 37 98)' : 'rotate(-16 37 112)'}
            fill="#6366F1"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <ellipse
            cx="113"
            cy={isCelebrating || normalizedMood === 'happy' ? 98 : 112}
            rx="9"
            ry="13"
            transform={isCelebrating || normalizedMood === 'happy' ? 'rotate(-28 113 98)' : 'rotate(16 113 112)'}
            fill="#6366F1"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          {/* Explorer Boots */}
          <rect x="52" y="133" width="16" height="10" rx="5" fill="#F59E0B" />
          <rect x="82" y="133" width="16" height="10" rx="5" fill="#F59E0B" />

          {/* Store Hats */}
          {hat === 'wizard' && (
            <g>
              <path d="M51 37L75 4L99 37H51Z" fill="#4338CA" stroke="#FACC15" strokeWidth="2" />
              <ellipse cx="75" cy="38" rx="28" ry="5.5" fill="#1E2970" />
              <circle cx="75" cy="20" r="4" fill="#FACC15" />
            </g>
          )}
          {(hat === 'crown' || stage >= 6) && (
            <path
              d="M52 38L56 17L67 28L75 13L83 28L94 17L98 38H52Z"
              fill="#FACC15"
              stroke="#EA580C"
              strokeWidth="2"
            />
          )}

          {/* Ambient Stars */}
          <circle cx="24" cy="48" r="3.5" fill="#FACC15" />
          <circle cx="126" cy="52" r="4" fill="#22D3EE" />

          <defs>
            <linearGradient id="dexSuitGrad" x1="44" y1="96" x2="106" y2="136" gradientUnits="userSpaceOnUse">
              <stop stopColor={suitStart} />
              <stop offset="1" stopColor={suitEnd} />
            </linearGradient>
            <radialGradient id="dexHelmetGlass" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(65 56) rotate(50) scale(45)">
              <stop stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity="0.18" />
            </radialGradient>
            <radialGradient id="dexBgGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(75 86) rotate(90) scale(54)">
              <stop stopColor="#E0E7FF" />
              <stop offset="1" stopColor="#99F6E4" stopOpacity="0.15" />
            </radialGradient>
          </defs>
        </svg>

        {showBadge && (
          <span className="absolute -bottom-1 rounded-full border border-amber-300 bg-yellow-300 px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider text-amber-950 shadow-sm">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}

export default DexMascot;

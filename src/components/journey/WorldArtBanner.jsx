function WorldArtBanner({ worldId }) {
  if (worldId === 'discovery-island') {
    return (
      <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
        <circle cx="84" cy="22" r="14" fill="#FDE047" />
        <path d="M8 66C24 54 44 54 62 66C78 76 92 74 104 66V82H8V66Z" fill="#2DD4BF" />
        <path d="M18 66C32 48 64 48 76 66H18Z" fill="#FBBF24" />
        <path d="M46 52C44 38 48 26 52 18" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 20C40 16 32 22 30 28C40 26 46 25 52 20Z" fill="#10B981" />
        <path d="M52 20C62 12 72 18 74 26C65 24 58 24 52 20Z" fill="#059669" />
      </svg>
    );
  }

  if (worldId === 'knowledge-forest') {
    return (
      <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
        <circle cx="32" cy="40" r="20" fill="#10B981" />
        <circle cx="72" cy="34" r="22" fill="#0D9488" />
        <circle cx="52" cy="26" r="20" fill="#34D399" />
        <rect x="48" y="44" width="8" height="28" rx="3" fill="#78350F" />
        <rect x="28" y="54" width="6" height="18" rx="3" fill="#78350F" />
        <circle cx="24" cy="22" r="3" fill="#FDE047" />
        <circle cx="92" cy="20" r="3" fill="#FDE047" />
      </svg>
    );
  }

  if (worldId === 'mystery-mountains') {
    return (
      <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
        <path d="M10 74L38 22L64 74H10Z" fill="#7C3AED" />
        <path d="M44 74L74 14L102 74H44Z" fill="#6D28D9" />
        <path d="M74 14L64 34L72 30L78 36L84 34L74 14Z" fill="#FFFFFF" />
        <circle cx="22" cy="20" r="9" fill="#FACC15" />
      </svg>
    );
  }

  if (worldId === 'science-galaxy') {
    return (
      <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
        <circle cx="54" cy="42" r="20" fill="#38BDF8" />
        <ellipse cx="54" cy="42" rx="38" ry="11" transform="rotate(-18 54 42)" stroke="#FACC15" strokeWidth="3" />
        <circle cx="20" cy="20" r="3" fill="#FDE047" />
        <circle cx="90" cy="18" r="4" fill="#F472B6" />
        <circle cx="88" cy="64" r="3" fill="#2DD4BF" />
      </svg>
    );
  }

  if (worldId === 'innovation-kingdom') {
    return (
      <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
        <rect x="26" y="34" width="58" height="40" rx="6" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="22" y="24" width="16" height="50" rx="4" fill="#14B8A6" />
        <rect x="72" y="24" width="16" height="50" rx="4" fill="#14B8A6" />
        <path d="M20 26L30 12L40 26H20Z" fill="#FACC15" />
        <path d="M70 26L80 12L90 26H70Z" fill="#FACC15" />
        <rect x="48" y="48" width="14" height="26" rx="7" fill="#4F46E5" />
      </svg>
    );
  }

  // Mastery Universe
  return (
    <svg width="110" height="82" viewBox="0 0 110 82" fill="none" aria-hidden="true">
      <circle cx="55" cy="41" r="22" fill="#FACC15" fillOpacity="0.22" />
      <path d="M55 12L63 32L84 34L68 48L72 69L55 58L38 69L42 48L26 34L47 32L55 12Z" fill="#FACC15" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="22" cy="22" r="3" fill="#22D3EE" />
      <circle cx="90" cy="24" r="3" fill="#FB7185" />
    </svg>
  );
}

export default WorldArtBanner;

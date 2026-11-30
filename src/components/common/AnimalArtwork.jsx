function AccessoryOverlay({ accessory }) {
  if (accessory === 'shades') {
    return (
      <g>
        <rect x="14" y="29" width="17" height="10" rx="3" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.8" />
        <rect x="37" y="29" width="17" height="10" rx="3" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.8" />
        <line x1="31" y1="33" x2="37" y2="33" stroke="#22D3EE" strokeWidth="2.2" />
        <line x1="17" y1="32" x2="23" y2="37" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
        <line x1="40" y1="32" x2="46" y2="37" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
      </g>
    );
  }

  if (accessory === 'party') {
    return (
      <g transform="rotate(8 34 15)">
        <polygon points="34,2 44,19 24,19" fill="#EC4899" stroke="#831843" strokeWidth="1.8" />
        <path d="M29 11L39 14M27 16L41 16" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="3" r="3" fill="#FACC15" stroke="#831843" strokeWidth="1.2" />
      </g>
    );
  }

  if (accessory === 'headphones') {
    return (
      <g>
        <path d="M13 33C13 17 55 17 55 33" stroke="#06B6D4" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <rect x="8" y="29" width="7" height="14" rx="3.5" fill="#EC4899" stroke="#1E1B4B" strokeWidth="1.8" />
        <rect x="53" y="29" width="7" height="14" rx="3.5" fill="#EC4899" stroke="#1E1B4B" strokeWidth="1.8" />
      </g>
    );
  }

  if (accessory === 'crown') {
    return (
      <g>
        <polygon
          points="22,19 25,8 34,14 43,8 46,19"
          fill="#FACC15"
          stroke="#9A3412"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="34" cy="15" r="2" fill="#F43F5E" />
      </g>
    );
  }

  return null;
}

function AnimalBase({ animalId }) {
  if (animalId === 'bunny') {
    return (
      <>
        <ellipse cx="24" cy="18" rx="6" ry="14" transform="rotate(-10 24 18)" fill="#F9A8D4" stroke="#831843" strokeWidth="2" />
        <ellipse cx="44" cy="18" rx="6" ry="14" transform="rotate(10 44 18)" fill="#F9A8D4" stroke="#831843" strokeWidth="2" />
        <ellipse cx="24" cy="18" rx="2.8" ry="8.5" transform="rotate(-10 24 18)" fill="#FBCFE8" />
        <ellipse cx="44" cy="18" rx="2.8" ry="8.5" transform="rotate(10 44 18)" fill="#FBCFE8" />
        <circle cx="34" cy="42" r="19" fill="#FDF2F8" stroke="#831843" strokeWidth="2.2" />
        <rect x="17" y="32" width="15" height="11" rx="5.5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="2" />
        <rect x="36" y="32" width="15" height="11" rx="5.5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="2" />
        <line x1="32" y1="37" x2="36" y2="37" stroke="#1E1B4B" strokeWidth="2" />
        <circle cx="24.5" cy="37.5" r="2.5" fill="#0F172A" />
        <circle cx="43.5" cy="37.5" r="2.5" fill="#0F172A" />
        <circle cx="25.5" cy="36.5" r="1" fill="#FFFFFF" />
        <circle cx="44.5" cy="36.5" r="1" fill="#FFFFFF" />
        <polygon points="34,43 31,46 37,46" fill="#F43F5E" />
        <path d="M28 50C31 54 37 54 40 50" stroke="#831843" strokeWidth="2.2" strokeLinecap="round" />
      </>
    );
  }

  if (animalId === 'penguin') {
    return (
      <>
        <path d="M15 36C15 21 53 21 53 36" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
        <rect x="10" y="32" width="7" height="13" rx="3.5" fill="#F472B6" stroke="#1E1B4B" strokeWidth="1.8" />
        <rect x="51" y="32" width="7" height="13" rx="3.5" fill="#F472B6" stroke="#1E1B4B" strokeWidth="1.8" />
        <ellipse cx="34" cy="40" rx="18" ry="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <ellipse cx="34" cy="44" rx="13" ry="14" fill="#F8FAFC" />
        <circle cx="27" cy="34" r="3" fill="#0F172A" />
        <circle cx="41" cy="34" r="3" fill="#0F172A" />
        <circle cx="28" cy="33" r="1" fill="#FFFFFF" />
        <circle cx="42" cy="33" r="1" fill="#FFFFFF" />
        <path d="M29 39L34 44L39 39H29Z" fill="#FB923C" stroke="#9A3412" strokeWidth="1.5" />
        <path d="M27 51L34 54L27 57V51ZM41 51L34 54L41 57V51Z" fill="#22D3EE" />
      </>
    );
  }

  if (animalId === 'turtle') {
    return (
      <>
        <path d="M12 46L6 53L14 51Z" fill="#F97316" />
        <ellipse cx="30" cy="42" rx="17" ry="14" fill="#10B981" stroke="#064E3B" strokeWidth="2.2" />
        <path d="M20 35H39M23 43H37" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="48" cy="34" r="12" fill="#86EFAC" stroke="#14532D" strokeWidth="2" />
        <rect x="40" y="29" width="8" height="6" rx="2" fill="#0F172A" stroke="#FACC15" strokeWidth="1.5" />
        <rect x="49" y="29" width="8" height="6" rx="2" fill="#0F172A" stroke="#FACC15" strokeWidth="1.5" />
        <path d="M44 39C47 42 52 41 54 38" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  if (animalId === 'frog') {
    return (
      <>
        <circle cx="24" cy="24" r="8" fill="#84CC16" stroke="#365314" strokeWidth="2" />
        <circle cx="44" cy="24" r="8" fill="#84CC16" stroke="#365314" strokeWidth="2" />
        <circle cx="24" cy="24" r="4" fill="#FFFFFF" />
        <circle cx="44" cy="24" r="4" fill="#FFFFFF" />
        <circle cx="25" cy="24" r="2.2" fill="#0F172A" />
        <circle cx="43" cy="24" r="2.2" fill="#0F172A" />
        <ellipse cx="34" cy="41" rx="20" ry="15" fill="#A3E635" stroke="#365314" strokeWidth="2.2" />
        <ellipse cx="34" cy="46" rx="14" ry="8" fill="#ECFCCB" />
        <circle cx="20" cy="40" r="3" fill="#FB7185" fillOpacity="0.6" />
        <circle cx="48" cy="40" r="3" fill="#FB7185" fillOpacity="0.6" />
        <path d="M24 41C29 47 39 47 44 41" stroke="#365314" strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
  }

  if (animalId === 'chick') {
    return (
      <>
        <path d="M34 7L44 23H24L34 7Z" fill="#7C3AED" stroke="#FACC15" strokeWidth="2" />
        <circle cx="34" cy="7" r="3" fill="#FACC15" />
        <circle cx="34" cy="40" r="18" fill="#FDE047" stroke="#A16207" strokeWidth="2.2" />
        <circle cx="27" cy="36" r="2.8" fill="#1E1B4B" />
        <circle cx="41" cy="36" r="2.8" fill="#1E1B4B" />
        <circle cx="28" cy="35" r="1" fill="#FFFFFF" />
        <circle cx="42" cy="35" r="1" fill="#FFFFFF" />
        <polygon points="34,39 29,44 39,44" fill="#F97316" stroke="#9A3412" strokeWidth="1.5" />
        <circle cx="21" cy="42" r="3" fill="#FB7185" fillOpacity="0.65" />
        <circle cx="47" cy="42" r="3" fill="#FB7185" fillOpacity="0.65" />
      </>
    );
  }

  if (animalId === 'panda') {
    return (
      <>
        <circle cx="18" cy="22" r="7" fill="#0F172A" />
        <circle cx="50" cy="22" r="7" fill="#0F172A" />
        <circle cx="34" cy="38" r="19" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
        <ellipse cx="25.5" cy="35" rx="5.5" ry="6.5" transform="rotate(-15 25.5 35)" fill="#0F172A" />
        <ellipse cx="42.5" cy="35" rx="5.5" ry="6.5" transform="rotate(15 42.5 35)" fill="#0F172A" />
        <circle cx="26" cy="34.5" r="2.2" fill="#FFFFFF" />
        <circle cx="42" cy="34.5" r="2.2" fill="#FFFFFF" />
        <circle cx="26" cy="34.5" r="1" fill="#0F172A" />
        <circle cx="42" cy="34.5" r="1" fill="#0F172A" />
        <ellipse cx="34" cy="41.5" rx="3.2" ry="2.2" fill="#0F172A" />
        <path d="M29 46C31.5 49.5 36.5 49.5 39 46" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        <path d="M32.5 47.5C32.5 51 35.5 51 35.5 47.5Z" fill="#FB7185" />
        <circle cx="19" cy="43" r="3" fill="#FDA4AF" fillOpacity="0.7" />
        <circle cx="49" cy="43" r="3" fill="#FDA4AF" fillOpacity="0.7" />
      </>
    );
  }

  if (animalId === 'fox') {
    return (
      <>
        <polygon points="15,28 20,11 30,24" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="53,28 48,11 38,24" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="19,24 21.5,14 27,23" fill="#FEF3C7" />
        <polygon points="49,24 46.5,14 41,23" fill="#FEF3C7" />
        <ellipse cx="34" cy="39" rx="19" ry="16" fill="#FB923C" stroke="#9A3412" strokeWidth="2.2" />
        <path d="M16 40C21 49 47 49 52 40C47 36 40 39 34 45C28 39 21 36 16 40Z" fill="#FFFBEB" />
        <circle cx="26" cy="34" r="2.8" fill="#0F172A" />
        <circle cx="42" cy="34" r="2.8" fill="#0F172A" />
        <circle cx="27" cy="33" r="1" fill="#FFFFFF" />
        <circle cx="43" cy="33" r="1" fill="#FFFFFF" />
        <circle cx="34" cy="43" r="2.6" fill="#0F172A" />
        <path d="M29 47C31.5 49.5 36.5 49.5 39 47" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  }

  return (
    <>
      <circle cx="15" cy="34" r="7" fill="#B45309" stroke="#78350F" strokeWidth="2" />
      <circle cx="53" cy="34" r="7" fill="#B45309" stroke="#78350F" strokeWidth="2" />
      <circle cx="34" cy="36" r="18" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
      <ellipse cx="34" cy="42" rx="13" ry="10" fill="#FDE68A" />
      <circle cx="27" cy="32" r="3" fill="#1E1B4B" />
      <circle cx="41" cy="32" r="3" fill="#1E1B4B" />
      <circle cx="28" cy="31" r="1" fill="#FFFFFF" />
      <circle cx="42" cy="31" r="1" fill="#FFFFFF" />
      <path d="M27 42C30 47 38 47 41 42" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31 19C33 14 37 14 38 19" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

function AnimalArtwork({ animalId = 'bunny', accessory = 'none', size = 68 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 68 68" fill="none" aria-hidden="true">
      <AnimalBase animalId={animalId} />
      <AccessoryOverlay accessory={accessory} />
    </svg>
  );
}

export default AnimalArtwork;

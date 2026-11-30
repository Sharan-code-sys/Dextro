function QuestionVisual({ visualKey }) {
  if (visualKey === 'shells-tens') {
    return (
      <div className="my-4 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
        <svg width="280" height="84" viewBox="0 0 280 84" fill="none" aria-label="2 groups of 10 shells and 4 extra shells">
          <rect x="6" y="10" width="84" height="64" rx="14" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <text x="48" y="38" textAnchor="middle" fill="#312E81" fontSize="14" fontWeight="800">10 Shells</text>
          <text x="48" y="56" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">Group 1</text>

          <rect x="102" y="10" width="84" height="64" rx="14" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <text x="144" y="38" textAnchor="middle" fill="#312E81" fontSize="14" fontWeight="800">10 Shells</text>
          <text x="144" y="56" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="700">Group 2</text>

          <circle cx="212" cy="28" r="10" fill="#FB7185" />
          <circle cx="238" cy="28" r="10" fill="#22D3EE" />
          <circle cx="212" cy="56" r="10" fill="#FACC15" />
          <circle cx="238" cy="56" r="10" fill="#8B5CF6" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'shapes-lagoon') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-teal-200 bg-teal-50/70 p-4">
        <svg width="260" height="80" viewBox="0 0 260 80" fill="none" aria-label="Circle, Triangle, and Square shapes">
          <circle cx="44" cy="40" r="24" fill="#22D3EE" stroke="#0E7490" strokeWidth="2.5" />
          <path d="M130 14L158 64H102L130 14Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          <rect x="192" y="16" width="48" height="48" rx="4" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'pizza-half') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
        <svg width="140" height="120" viewBox="0 0 140 120" fill="none" aria-label="Circle divided into 4 equal slices with 2 shaded">
          <circle cx="70" cy="60" r="48" fill="#FFFFFF" stroke="#312E81" strokeWidth="3" />
          <path d="M70 60V12A48 48 0 0 1 118 60H70Z" fill="#14B8A6" />
          <path d="M70 60H118A48 48 0 0 1 70 108V60Z" fill="#2DD4BF" />
          <line x1="70" y1="12" x2="70" y2="108" stroke="#312E81" strokeWidth="2.5" />
          <line x1="22" y1="60" x2="118" y2="60" stroke="#312E81" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'rocket-forces') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
        <svg width="240" height="100" viewBox="0 0 240 100" fill="none" aria-label="Rocket thrust upward and exhaust force downward">
          <path d="M120 12L136 44H104L120 12Z" fill="#4F46E5" />
          <rect x="108" y="44" width="24" height="28" rx="4" fill="#0D9488" />
          <path d="M112 72L120 92L128 72H112Z" fill="#F97316" />
          <path d="M168 60V24M168 24L160 32M168 24L176 32" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
          <text x="184" y="46" fill="#0F766E" fontSize="11" fontWeight="700">Thrust</text>
          <path d="M72 34V74M72 74L64 66M72 74L80 66" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <text x="20" y="58" fill="#EA580C" fontSize="11" fontWeight="700">Exhaust</text>
        </svg>
      </div>
    );
  }

  return null;
}

export default QuestionVisual;

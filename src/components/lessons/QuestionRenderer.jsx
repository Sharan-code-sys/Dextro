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

  if (visualKey === 'angle-types') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-indigo-200 bg-indigo-50/75 p-4">
        <svg width="280" height="92" viewBox="0 0 280 92" fill="none" aria-label="Acute, Right (90 degrees), and Obtuse angles comparison">
          <path d="M22 68H68M22 68L56 26" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" />
          <text x="45" y="84" textAnchor="middle" fill="#312E81" fontSize="11" fontWeight="800">Acute</text>

          <path d="M114 68H160M114 68V22" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          <rect x="114" y="56" width="12" height="12" stroke="#0D9488" strokeWidth="2" />
          <text x="137" y="84" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">Right (90°)</text>

          <path d="M214 68H258M214 68L188 26" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <text x="225" y="84" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="800">Obtuse</text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'water-cycle') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-cyan-200 bg-sky-50/80 p-4">
        <svg width="276" height="96" viewBox="0 0 276 96" fill="none" aria-label="Water cycle evaporation from sea, cloud formation, and rain">
          <circle cx="44" cy="24" r="14" fill="#FACC15" stroke="#F59E0B" strokeWidth="2" />
          <rect x="14" y="68" width="248" height="18" rx="9" fill="#0284C7" />
          <path d="M64 62V36M64 36L58 43M64 36L70 43" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <text x="66" y="30" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="800">Vapour ↑</text>
          <path d="M168 38C158 38 152 31 154 23C156 15 166 12 174 16C180 10 192 12 195 21C202 22 206 32 198 38H168Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <path d="M168 44L165 56M180 44L177 56M192 44L189 56" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
          <text x="228" y="32" fill="#1E293B" fontSize="10" fontWeight="800">Rain ↓</text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'triangle-congruence') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-violet-200 bg-violet-50/75 p-4">
        <svg width="268" height="92" viewBox="0 0 268 92" fill="none" aria-label="Two triangles with two sides and included angle marked equal">
          <path d="M24 72L62 20L108 72H24Z" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
          <path d="M40 72A16 16 0 0 0 34 59" stroke="#F59E0B" strokeWidth="3" />
          <text x="64" y="86" textAnchor="middle" fill="#312E81" fontSize="10" fontWeight="800">Side–Angle–Side</text>
          <path d="M158 72L196 20L242 72H158Z" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <path d="M174 72A16 16 0 0 0 168 59" stroke="#F59E0B" strokeWidth="3" />
          <text x="198" y="86" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">Side–Angle–Side</text>
        </svg>
      </div>
    );
  }

  if (visualKey === 'ohm-circuit') {
    return (
      <div className="my-4 flex justify-center rounded-2xl border border-amber-200 bg-amber-50/75 p-4">
        <svg width="260" height="92" viewBox="0 0 260 92" fill="none" aria-label="Series circuit loop with 12V battery and 4 ohm resistor">
          <rect x="34" y="20" width="192" height="52" rx="10" stroke="#312E81" strokeWidth="2.5" />
          <rect x="20" y="34" width="28" height="24" rx="6" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <text x="34" y="50" textAnchor="middle" fill="#451A03" fontSize="10" fontWeight="800">12V</text>
          <rect x="100" y="10" width="60" height="20" rx="6" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <text x="130" y="24" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="800">R = 4 Ω</text>
          <text x="130" y="64" textAnchor="middle" fill="#4F46E5" fontSize="11" fontWeight="800">Current I = V / R</text>
        </svg>
      </div>
    );
  }

  return null;
}

export default QuestionVisual;

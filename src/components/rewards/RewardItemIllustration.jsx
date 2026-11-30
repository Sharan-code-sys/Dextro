import { motion } from 'framer-motion';

function CartoonScene({ itemId, equipType }) {
  switch (itemId) {
    case 'item-hat-wizard':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.circle
            cx="24"
            cy="24"
            r="3"
            fill="#fde047"
            animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.circle
            cx="96"
            cy="22"
            r="3.5"
            fill="#fef08a"
            animate={{ scale: [1.3, 0.8, 1.3], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2.1, repeat: Infinity }}
          />
          <motion.g
            animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 48px' }}
          >
            <path
              d="M34 62 Q60 12 86 62 Z"
              fill="#4338ca"
              stroke="#1e1b4b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M58 18 Q64 40 72 58" stroke="#6366f1" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M36 57 Q60 63 84 57" stroke="#facc15" strokeWidth="5" fill="none" strokeLinecap="round" />
            <ellipse cx="60" cy="64" rx="38" ry="10" fill="#3730a3" stroke="#1e1b4b" strokeWidth="3" />
            <polygon
              points="60,29 63,36 70,37 65,42 66,49 60,45 54,49 55,42 50,37 57,36"
              fill="#fde047"
              stroke="#1e1b4b"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </motion.g>
        </svg>
      );

    case 'item-goggles-cyber':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ y: [0, -4, 0], rotate: [0, 1.5, 0, -1.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M16 44 H104" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
            <path d="M16 44 H104" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
            <rect x="22" y="29" width="34" height="30" rx="12" fill="#e2e8f0" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="64" y="29" width="34" height="30" rx="12" fill="#e2e8f0" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="55" y="40" width="10" height="8" rx="3" fill="#94a3b8" stroke="#1e1b4b" strokeWidth="2" />
            <rect x="26" y="33" width="26" height="22" rx="9" fill="#06b6d4" stroke="#1e1b4b" strokeWidth="2" />
            <rect x="68" y="33" width="26" height="22" rx="9" fill="#06b6d4" stroke="#1e1b4b" strokeWidth="2" />
            <motion.path
              d="M31 37 L38 48 M73 37 L80 48"
              stroke="#ecfeff"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <circle cx="96" cy="21" r="3" fill="#fde047" />
          </motion.g>
        </svg>
      );

    case 'item-costume-cape':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ rotate: [-3, 3, -3], y: [0, -3, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 22px' }}
          >
            <path
              d="M42 20 L78 20 L95 72 Q77 65 60 74 Q42 65 25 72 Z"
              fill="#0ea5e9"
              stroke="#1e1b4b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M48 25 L40 62" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
            <path
              d="M38 19 Q60 28 82 19 L77 28 Q60 35 43 28 Z"
              fill="#facc15"
              stroke="#1e1b4b"
              strokeWidth="2.5"
            />
            <circle cx="43" cy="24" r="4.5" fill="#fb7185" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="77" cy="24" r="4.5" fill="#fb7185" stroke="#1e1b4b" strokeWidth="2" />
            <polygon
              points="60,37 64,46 73,46 66,52 68,61 60,56 52,61 54,52 47,46 56,46"
              fill="#fef08a"
              stroke="#1e1b4b"
              strokeWidth="2"
            />
          </motion.g>
        </svg>
      );

    case 'item-backpack-jet':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.path
              d="M39 60 Q45 83 51 60 Z"
              fill="#fde047"
              stroke="#ea580c"
              strokeWidth="2"
              animate={{ scaleY: [0.85, 1.25, 0.85] }}
              transition={{ duration: 0.45, repeat: Infinity }}
              style={{ transformOrigin: '45px 60px' }}
            />
            <motion.path
              d="M69 60 Q75 83 81 60 Z"
              fill="#fde047"
              stroke="#ea580c"
              strokeWidth="2"
              animate={{ scaleY: [1.2, 0.8, 1.2] }}
              transition={{ duration: 0.45, repeat: Infinity }}
              style={{ transformOrigin: '75px 60px' }}
            />
            <rect x="37" y="20" width="16" height="40" rx="8" fill="#fb923c" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="67" y="20" width="16" height="40" rx="8" fill="#fb923c" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="52" y="28" width="16" height="22" rx="4" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="2.5" />
            <path d="M40 31 H50 M70 31 H80" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
            <circle cx="60" cy="39" r="4" fill="#fde047" stroke="#1e1b4b" strokeWidth="1.5" />
          </motion.g>
        </svg>
      );

    case 'item-hat-crown':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 46px' }}
          >
            <path
              d="M28 62 L24 30 L44 44 L60 22 L76 44 L96 30 L92 62 Z"
              fill="#facc15"
              stroke="#1e1b4b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <rect x="28" y="57" width="64" height="10" rx="4" fill="#eab308" stroke="#1e1b4b" strokeWidth="2.5" />
            <circle cx="24" cy="28" r="4" fill="#fb7185" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="60" cy="20" r="4.5" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="96" cy="28" r="4" fill="#fb7185" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="60" cy="49" r="5" fill="#ec4899" stroke="#1e1b4b" strokeWidth="2" />
          </motion.g>
          <motion.circle
            cx="19"
            cy="46"
            r="3"
            fill="#fef9c3"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.circle
            cx="102"
            cy="44"
            r="3"
            fill="#fef9c3"
            animate={{ opacity: [1, 0.4, 1], scale: [1.3, 0.8, 1.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </svg>
      );

    case 'item-costume-galaxy':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.ellipse
            cx="60"
            cy="45"
            rx="42"
            ry="13"
            fill="none"
            stroke="#f472b6"
            strokeWidth="3.5"
            transform="rotate(-14 60 45)"
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.g
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="60" cy="44" r="24" fill="#f8fafc" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="42" y="30" width="36" height="24" rx="11" fill="#312e81" stroke="#1e1b4b" strokeWidth="2.5" />
            <circle cx="53" cy="42" r="2.8" fill="#fde047" />
            <circle cx="67" cy="42" r="2.8" fill="#fde047" />
            <path d="M55 48 Q60 52 65 48" stroke="#67e8f9" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="18" r="4" fill="#a855f7" stroke="#1e1b4b" strokeWidth="2" />
          </motion.g>
        </svg>
      );

    case 'item-skin-teal':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.circle
            cx="60"
            cy="44"
            r="31"
            fill="none"
            stroke="#fde047"
            strokeWidth="3"
            strokeDasharray="6 6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '60px 44px' }}
          />
          <motion.g
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 44px' }}
          >
            <circle cx="60" cy="44" r="23" fill="#14b8a6" stroke="#1e1b4b" strokeWidth="3" />
            <circle cx="52" cy="41" r="3" fill="#ffffff" />
            <circle cx="68" cy="41" r="3" fill="#ffffff" />
            <path d="M53 50 Q60 56 67 50" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="48" cy="31" rx="6" ry="3" fill="#99f6e4" opacity="0.7" transform="rotate(-25 48 31)" />
          </motion.g>
        </svg>
      );

    case 'item-frame-gold':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ scale: [1, 1.05, 1], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 44px' }}
          >
            <rect x="28" y="16" width="64" height="56" rx="14" fill="#fef08a" stroke="#1e1b4b" strokeWidth="3" />
            <rect x="36" y="24" width="48" height="40" rx="9" fill="#ffffff" stroke="#ca8a04" strokeWidth="2.5" />
            <circle cx="60" cy="44" r="13" fill="#fde047" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="56" cy="42" r="2" fill="#1e1b4b" />
            <circle cx="64" cy="42" r="2" fill="#1e1b4b" />
            <path d="M56 48 Q60 51 64 48" stroke="#1e1b4b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="31" cy="19" r="4" fill="#fb7185" stroke="#1e1b4b" strokeWidth="1.8" />
            <circle cx="89" cy="19" r="4" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="1.8" />
          </motion.g>
        </svg>
      );

    case 'item-theme-aurora':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <rect x="20" y="16" width="80" height="56" rx="14" fill="#1e1b4b" stroke="#1e1b4b" strokeWidth="3" />
          <motion.path
            d="M23 44 Q45 24 66 42 T97 34 L97 55 L23 55 Z"
            fill="#2dd4bf"
            animate={{ y: [0, -3, 0], opacity: [0.65, 0.95, 0.65] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M23 58 Q50 48 97 58 L97 69 Q60 72 23 69 Z" fill="#818cf8" />
          <motion.circle
            cx="41"
            cy="28"
            r="5"
            fill="#fde047"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <circle cx="84" cy="27" r="2.2" fill="#ffffff" />
          <circle cx="72" cy="24" r="1.8" fill="#fbcfe8" />
        </svg>
      );

    case 'item-mascot-wings':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.path
            d="M55 48 C34 20 14 26 18 46 C22 60 40 62 55 54 Z"
            fill="#e0f2fe"
            stroke="#1e1b4b"
            strokeWidth="3"
            animate={{ rotate: [0, 12, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '55px 50px' }}
          />
          <motion.path
            d="M65 48 C86 20 106 26 102 46 C98 60 80 62 65 54 Z"
            fill="#e0f2fe"
            stroke="#1e1b4b"
            strokeWidth="3"
            animate={{ rotate: [0, -12, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '65px 50px' }}
          />
          <polygon
            points="60,28 65,42 78,42 67,50 71,64 60,55 49,64 53,50 42,42 55,42"
            fill="#fde047"
            stroke="#1e1b4b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'item-streak-freeze':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 44px' }}
          >
            <path
              d="M34 22 L60 15 L86 22 V44 C86 60 60 73 60 73 C60 73 34 60 34 44 Z"
              fill="#38bdf8"
              stroke="#1e1b4b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M60 22 V64 M43 38 L77 50 M77 38 L43 50" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
            <circle cx="60" cy="44" r="9" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="57" cy="43" r="1.5" fill="#1e1b4b" />
            <circle cx="63" cy="43" r="1.5" fill="#1e1b4b" />
            <path d="M57 47 Q60 49 63 47" stroke="#1e1b4b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case 'item-seasonal-lantern':
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.g
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 10px' }}
          >
            <line x1="60" y1="8" x2="60" y2="20" stroke="#fef08a" strokeWidth="3" />
            <rect x="49" y="18" width="22" height="6" rx="2" fill="#facc15" stroke="#1e1b4b" strokeWidth="2" />
            <ellipse cx="60" cy="43" rx="20" ry="20" fill="#fb7185" stroke="#1e1b4b" strokeWidth="3" />
            <ellipse cx="60" cy="43" rx="11" ry="19" fill="#fda4af" opacity="0.55" />
            <circle cx="54" cy="41" r="2.2" fill="#1e1b4b" />
            <circle cx="66" cy="41" r="2.2" fill="#1e1b4b" />
            <path d="M55 48 Q60 52 65 48" stroke="#1e1b4b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <rect x="50" y="61" width="20" height="5" rx="2" fill="#facc15" stroke="#1e1b4b" strokeWidth="2" />
            <path d="M56 67 L54 76 M60 67 L60 77 M64 67 L66 76" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 88" className="h-24 w-32 drop-shadow-md" aria-hidden="true">
          <motion.polygon
            points="60,16 69,36 91,38 74,52 79,73 60,62 41,73 46,52 29,38 51,36"
            fill="#fde047"
            stroke="#1e1b4b"
            strokeWidth="3"
            strokeLinejoin="round"
            animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.07, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{ transformOrigin: '60px 44px' }}
          />
          <text x="60" y="83" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">
            {equipType}
          </text>
        </svg>
      );
  }
}

function RewardItemIllustration({ itemId, equipType, colorBg, name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      aria-label={name ? `Cartoon illustration of ${name}` : 'Reward illustration'}
      className={`relative flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-white/50 bg-gradient-to-br ${colorBg} text-white shadow-inner`}
    >
      <span
        aria-hidden="true"
        className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-6 -left-5 h-20 w-20 rounded-full bg-white/15"
      />
      <CartoonScene itemId={itemId} equipType={equipType} />
    </motion.div>
  );
}

export default RewardItemIllustration;

import { motion } from 'framer-motion';

function BrandLogo({ variant = 'light', showTagline = false }) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <motion.span
        whileHover={{ rotate: [-4, 6, 0], scale: 1.07 }}
        transition={{ duration: 0.35 }}
        className="relative inline-flex shrink-0 rounded-xl shadow-md shadow-indigo-900/20"
      >
        <svg
          width="38"
          height="38"
          viewBox="0 0 38 38"
          fill="none"
          aria-hidden="true"
        >
          <rect width="38" height="38" rx="11" fill="url(#dxLogoGrad)" />
          <path
            d="M10 12C10 10.6193 11.1193 9.5 12.5 9.5H18.5C23.7467 9.5 28 13.5294 28 18.5C28 23.4706 23.7467 27.5 18.5 27.5H12.5C11.1193 27.5 10 26.3807 10 25V12Z"
            fill="#FFFFFF"
            fillOpacity="0.18"
          />
          <path
            d="M14 13.5H17.8C20.5 13.5 22.6 15.6 22.6 18.5C22.6 21.4 20.5 23.5 17.8 23.5H14V13.5Z"
            fill="#2DD4BF"
          />
          <circle
            cx="27.5"
            cy="10.5"
            r="4.5"
            fill="#FACC15"
            stroke="#312E81"
            strokeWidth="1.6"
          />
          <defs>
            <linearGradient id="dxLogoGrad" x1="0" y1="0" x2="38" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F46E5" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
        </svg>
      </motion.span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-indigo-950'
          }`}
        >
          DEXTRO
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[11px] font-semibold tracking-wide ${
              isDark ? 'text-cyan-200' : 'text-teal-700'
            }`}
          >
            Learn. Play. Grow. Earn.
          </span>
        )}
      </span>
    </span>
  );
}

export default BrandLogo;

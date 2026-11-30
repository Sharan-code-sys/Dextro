function SubjectCharacterArt({ artKey = 'math', size = 54 }) {
  if (artKey === 'science') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#CCFBF1" />
        <path
          d="M25 14H39V24L49 43C50.5 46 48.3 50 44.8 50H19.2C15.7 50 13.5 46 15 43L25 24V14Z"
          fill="#FFFFFF"
          stroke="#0F766E"
          strokeWidth="2.5"
        />
        <path d="M18.5 40H45.5L47.5 44C48.3 45.8 47 48 45 48H19C17 48 15.7 45.8 16.5 44L18.5 40Z" fill="#14B8A6" />
        <circle cx="28" cy="36" r="2.5" fill="#0F766E" />
        <circle cx="37" cy="33" r="2" fill="#06B6D4" />
        <circle cx="33" cy="28" r="1.8" fill="#F59E0B" />
      </svg>
    );
  }

  if (artKey === 'story') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#FCE7F3" />
        <path d="M14 20C14 17.8 15.8 16 18 16H31V48H18C15.8 48 14 46.2 14 44V20Z" fill="#FFFFFF" stroke="#DB2777" strokeWidth="2.4" />
        <path d="M50 20C50 17.8 48.2 16 46 16H33V48H46C48.2 48 50 46.2 50 44V20Z" fill="#FFF1F2" stroke="#DB2777" strokeWidth="2.4" />
        <path d="M19 25H26M19 31H26M38 25H45M38 31H45" stroke="#F43F5E" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="46" cy="18" r="5" fill="#FACC15" />
      </svg>
    );
  }

  if (artKey === 'logic') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#FEF3C7" />
        <rect x="16" y="18" width="32" height="28" rx="9" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.5" />
        <circle cx="26" cy="30" r="3.5" fill="#4F46E5" />
        <circle cx="38" cy="30" r="3.5" fill="#4F46E5" />
        <path d="M26 39H38" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 12V18" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="11" r="3.5" fill="#FACC15" />
      </svg>
    );
  }

  if (artKey === 'physics') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#E0E7FF" />
        <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(32 32 32)" stroke="#4F46E5" strokeWidth="2.4" />
        <ellipse cx="32" cy="32" rx="20" ry="8" transform="rotate(-32 32 32)" stroke="#0D9488" strokeWidth="2.4" />
        <circle cx="32" cy="32" r="5" fill="#FACC15" stroke="#312E81" strokeWidth="2" />
      </svg>
    );
  }

  // Default: math
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#EDE9FE" />
      <rect x="15" y="15" width="34" height="34" rx="10" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.4" />
      <path d="M22 26H30M26 22V30" stroke="#4F46E5" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M35 26H42" stroke="#0D9488" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M23 39L29 33M23 33L29 39" stroke="#F43F5E" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M35 37H42M35 41H42" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default SubjectCharacterArt;

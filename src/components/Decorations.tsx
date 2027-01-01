import { motion } from 'framer-motion';

export function CuteButterfly({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M29 22 C24 14, 19 10, 18 8" stroke="#1E3264" strokeWidth="2" strokeLinecap="round" />
      <path d="M35 22 C40 14, 45 10, 46 8" stroke="#1E3264" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="28" r="13" fill="#EC4889" stroke="#1E3264" strokeWidth="2" />
      <circle cx="17" cy="28" r="5" fill="#FFD23F" />
      <circle cx="47" cy="28" r="13" fill="#EC4889" stroke="#1E3264" strokeWidth="2" />
      <circle cx="47" cy="28" r="5" fill="#FFD23F" />
      <circle cx="20" cy="45" r="9.5" fill="#7C5CD6" stroke="#1E3264" strokeWidth="2" />
      <circle cx="20" cy="45" r="4" fill="#2E90D5" />
      <circle cx="44" cy="45" r="9.5" fill="#7C5CD6" stroke="#1E3264" strokeWidth="2" />
      <circle cx="44" cy="45" r="4" fill="#2E90D5" />
      <rect x="27.5" y="18" width="9" height="32" rx="4.5" fill="#F7941D" stroke="#1E3264" strokeWidth="2" />
      <circle cx="30.5" cy="23.5" r="1.2" fill="#1E3264" />
      <circle cx="33.5" cy="23.5" r="1.2" fill="#1E3264" />
    </svg>
  );
}

export function SmilingStar({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6 L39.5 22 L57 24.5 L44.2 36.8 L47.4 54.4 L32 46 L16.6 54.4 L19.8 36.8 L7 24.5 L24.5 22 Z"
        fill="#FFD23F"
        stroke="#1E3264"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="26.5" cy="31.5" r="2.1" fill="#1E3264" />
      <circle cx="37.5" cy="31.5" r="2.1" fill="#1E3264" />
      <path d="M27.5 38 Q32 42 36.5 38" stroke="#1E3264" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function CutePencil({ className = 'w-8 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 68" fill="none" className={className} aria-hidden="true">
      <rect x="9" y="5" width="22" height="9" rx="4" fill="#EC4889" stroke="#1E3264" strokeWidth="2" />
      <rect x="9" y="13" width="22" height="6" fill="#94A3B8" stroke="#1E3264" strokeWidth="2" />
      <rect x="9" y="19" width="22" height="30" fill="#FFD23F" stroke="#1E3264" strokeWidth="2" />
      <polygon points="9,49 31,49 20,64" fill="#FDE6C4" stroke="#1E3264" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="16.2,58.5 23.8,58.5 20,64" fill="#1E3264" />
      <circle cx="16" cy="31" r="1.8" fill="#1E3264" />
      <circle cx="24" cy="31" r="1.8" fill="#1E3264" />
      <path d="M16 37 Q20 40.5 24 37" stroke="#1E3264" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function FloatingGlyph({
  char,
  color,
  className = '',
  delay = 0,
}: {
  char: string;
  color: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ y: [0, -7, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ color }}
      className={`pointer-events-none select-none font-display font-extrabold drop-shadow-sm ${className}`}
    >
      {char}
    </motion.span>
  );
}

import { ShoppingBag, ArrowUpRight, Zap } from 'lucide-react';
import { CHECKOUT_URL, Lang, UI_COPY } from '../data/content';

interface BuyButtonProps {
  lang: Lang;
  label: string;
  variant?: 'primary' | 'navy' | 'compact' | 'light';
  showSublabel?: boolean;
  className?: string;
}

export function BuyButton({
  lang,
  label,
  variant = 'primary',
  showSublabel = false,
  className = '',
}: BuyButtonProps) {
  const variantClasses = {
    primary:
      'cta-glow bg-gradient-to-r from-[#EC4889] via-[#E34B4B] to-[#F7941D] text-white px-7 py-4 text-base sm:text-lg font-extrabold rounded-2xl hover:brightness-105',
    navy:
      'bg-[#1E3264] text-white px-6 py-3.5 text-base font-bold rounded-2xl shadow-lg shadow-[#1E3264]/20 hover:bg-[#142247]',
    compact:
      'bg-[#EC4889] text-white px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl shadow-md shadow-[#EC4889]/25 hover:bg-[#d83a79]',
    light:
      'bg-[#FFD23F] text-[#1E3264] px-7 py-4 text-base sm:text-lg font-extrabold rounded-2xl shadow-xl shadow-black/15 hover:bg-[#ffda5c]',
  }[variant];

  return (
    <div className={`inline-flex flex-col items-center sm:items-start gap-2 ${className}`}>
      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264] ${variantClasses}`}
      >
        <ShoppingBag className={variant === 'compact' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
        <span>{label}</span>
        {variant !== 'compact' && (
          <ArrowUpRight className="w-4 h-4 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </a>
      {showSublabel && (
        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E3264]/80">
          <Zap className="w-3.5 h-3.5 text-[#F7941D]" />
          {UI_COPY.instantAccess[lang]}
        </span>
      )}
    </div>
  );
}

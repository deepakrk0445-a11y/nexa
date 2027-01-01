import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Lang, NAV_ITEMS, UI_COPY } from '../data/content';
import { BuyButton } from './BuyButton';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#1E3264]/10 shadow-sm'
          : 'bg-white/90 backdrop-blur-sm border-b border-[#1E3264]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Clean single-element wordmark */}
        <a
          href="#home"
          className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#1E3264] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E90D5] rounded-lg px-1"
        >
          NexaDigital <span className="text-[#EC4889]">D45</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#1E3264]/85 hover:text-[#EC4889] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E90D5] rounded-md py-1"
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* English / मराठी switcher */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Select language' : 'भाषा निवडा'}
            className="inline-flex items-center rounded-xl border border-[#1E3264]/15 bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] px-2.5 sm:px-3 rounded-[9px] text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E90D5] ${
                lang === 'en'
                  ? 'bg-[#1E3264] text-white shadow-xs'
                  : 'text-[#1E3264]/75 hover:text-[#1E3264]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('mr')}
              aria-pressed={lang === 'mr'}
              className={`min-h-[34px] px-2.5 sm:px-3 rounded-[9px] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E90D5] ${
                lang === 'mr'
                  ? 'bg-[#1E3264] text-white shadow-xs'
                  : 'text-[#1E3264]/75 hover:text-[#1E3264]'
              }`}
            >
              मराठी
            </button>
          </div>

          <div className="hidden sm:block">
            <BuyButton
              lang={lang}
              label={UI_COPY.navBuy[lang]}
              variant="compact"
            />
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen
                ? lang === 'en'
                  ? 'Close menu'
                  : 'मेनू बंद करा'
                : lang === 'en'
                  ? 'Open menu'
                  : 'मेनू उघडा'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#1E3264]/15 text-[#1E3264] hover:bg-[#F8FAFC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E90D5]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t border-[#1E3264]/10 bg-white"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-semibold text-[#1E3264] hover:bg-[#F8FAFC] hover:text-[#EC4889] transition-colors"
                >
                  {item.label[lang]}
                </a>
              ))}
              <div className="pt-3 border-t border-[#1E3264]/10">
                <BuyButton
                  lang={lang}
                  label={UI_COPY.navBuy[lang]}
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

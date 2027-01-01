import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import {
  CHECKOUT_URL,
  FOOTER_MODAL_CONTENT,
  type FooterModalKey,
  type Lang,
  UI_COPY,
} from '../data/content';
import { Book3D } from './Book3D';
import { BuyButton } from './BuyButton';

interface FooterAndModalProps {
  lang: Lang;
  activeModal: FooterModalKey | null;
  onOpenModal: (key: FooterModalKey) => void;
  onCloseModal: () => void;
}

const MODAL_LINKS: Array<{ key: FooterModalKey; en: string; mr: string }> = [
  { key: 'about', en: 'About', mr: 'आमच्याबद्दल' },
  { key: 'contact', en: 'Contact', mr: 'संपर्क' },
  { key: 'privacy', en: 'Privacy Policy', mr: 'गोपनीयता धोरण' },
  { key: 'terms', en: 'Terms of Use', mr: 'वापराच्या अटी' },
  { key: 'refund', en: 'Refund Policy', mr: 'परतावा धोरण' },
];

const CONFETTI_DOTS = [
  { left: '8%', top: '18%', color: '#FFD23F', size: 10, delay: 0 },
  { left: '16%', top: '72%', color: '#EC4889', size: 12, delay: 0.4 },
  { left: '28%', top: '14%', color: '#2E90D5', size: 8, delay: 0.9 },
  { left: '72%', top: '16%', color: '#28A765', size: 10, delay: 0.3 },
  { left: '84%', top: '26%', color: '#FFD23F', size: 14, delay: 0.8 },
  { left: '91%', top: '68%', color: '#EC4889', size: 10, delay: 0.2 },
  { left: '64%', top: '82%', color: '#7C5CD6', size: 9, delay: 0.6 },
  { left: '42%', top: '86%', color: '#F7941D', size: 8, delay: 1.1 },
];

export function FooterAndModal({
  lang,
  activeModal,
  onOpenModal,
  onCloseModal,
}: FooterAndModalProps) {
  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onCloseModal]);

  const modalData = activeModal ? FOOTER_MODAL_CONTENT[activeModal] : null;

  return (
    <>
      <section className="relative overflow-hidden bg-[#1E3264] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {CONFETTI_DOTS.map((dot, idx) => (
            <motion.span
              key={idx}
              style={{
                left: dot.left,
                top: dot.top,
                width: dot.size,
                height: dot.size,
                backgroundColor: dot.color,
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.45, 0.9, 0.45],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 4.5 + (idx % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: dot.delay,
              }}
              className="absolute rounded-full"
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD23F]">
                NexaDigital D45 · 413 Pages
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {UI_COPY.finalHeading[lang]}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 lg:mx-0 sm:text-lg">
                {UI_COPY.finalSub[lang]}
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
                <BuyButton
                  lang={lang}
                  label={UI_COPY.finalBuy[lang]}
                  variant="light"
                />
                <p className="text-xs font-medium text-white/75">
                  {UI_COPY.instantAccess[lang]}
                </p>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <Book3D variant="compact" />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#142247] text-white/80">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-white">
                NexaDigital <span className="text-[#FFD23F]">D45</span>
              </p>
              <p className="mt-1.5 text-sm text-white/70">
                {UI_COPY.brandTagline[lang]}
              </p>
            </div>

            <nav
              aria-label={lang === 'en' ? 'Footer links' : 'फूटर दुवे'}
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium"
            >
              {MODAL_LINKS.map((link) => (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => onOpenModal(link.key)}
                  className="cursor-pointer whitespace-nowrap text-white/80 transition-colors hover:text-[#FFD23F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD23F]"
                >
                  {lang === 'en' ? link.en : link.mr}
                </button>
              ))}
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#FFD23F] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD23F]"
              >
                <span>{lang === 'en' ? 'SuperProfile Checkout' : 'SuperProfile चेकआउट'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 flex flex-col gap-2 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} NexaDigital D45.{' '}
              {lang === 'en'
                ? 'All rights reserved.'
                : 'सर्व हक्क राखीव.'}
            </p>
            <p>
              {lang === 'en'
                ? 'Digital printable PDF product · English + Marathi'
                : 'डिजिटल प्रिंट करण्यायोग्य PDF संच · इंग्रजी + मराठी'}
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeModal && modalData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#142247]/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#1E3264]/10 bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="footer-modal-title"
                  className="font-display text-2xl font-extrabold text-[#1E3264]"
                >
                  {modalData.title[lang]}
                </h3>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label={lang === 'en' ? 'Close modal' : 'बंद करा'}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1E3264]/10 text-[#1E3264] transition-colors hover:bg-[#1E3264]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#4A5A80] sm:text-base">
                {modalData.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph[lang]}</p>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl bg-[#1E3264] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#142247] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                >
                  {lang === 'en' ? 'Close' : 'बंद करा'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

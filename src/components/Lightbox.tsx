import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { Lang, PreviewPage } from '../data/content';

interface LightboxProps {
  pages: PreviewPage[];
  activeIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  pages,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && pages[activeIndex] !== undefined;
  const current = isOpen ? pages[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % pages.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + pages.length) % pages.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, pages.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title[lang]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142247]/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col max-h-[92vh] w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-white/20"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#1E3264]/10 bg-[#F8FAFC]">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2E90D5]">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'en'
                      ? `Page ${current.pageNumber} of 413`
                      : `पान ${current.pageNumber} / ४१३`}
                  </span>
                  <span className="text-[#1E3264]/30">·</span>
                  <span className="text-[#1E3264]/60">
                    {activeIndex + 1} / {pages.length}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1E3264] truncate">
                  {current.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={lang === 'en' ? 'Close preview' : 'प्रीव्ह्यू बंद करा'}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white border border-[#1E3264]/12 text-[#1E3264] hover:bg-[#FDF2F8] hover:text-[#EC4889] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center bg-[#EEF2F7] p-3 sm:p-5 overflow-auto">
              <img
                src={current.src}
                alt={`${current.title.en} — ${current.title.mr}`}
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto rounded-lg shadow-lg bg-white object-contain border border-[#1E3264]/10"
              />

              {pages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + pages.length) % pages.length)
                    }
                    aria-label={lang === 'en' ? 'Previous page' : 'मागील पान'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 border border-[#1E3264]/15 text-[#1E3264] shadow-md hover:bg-[#1E3264] hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % pages.length)}
                    aria-label={lang === 'en' ? 'Next page' : 'पुढील पान'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 border border-[#1E3264]/15 text-[#1E3264] shadow-md hover:bg-[#1E3264] hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="px-5 py-3.5 bg-white border-t border-[#1E3264]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-sm text-[#4A5A80]">{current.caption[lang]}</p>
              <span className="text-xs font-semibold text-[#1E3264]/50 whitespace-nowrap">
                {lang === 'en' ? 'Actual PDF page' : 'मूळ PDF पान'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

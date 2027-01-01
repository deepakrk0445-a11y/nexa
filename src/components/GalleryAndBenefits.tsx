import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Languages,
  MonitorOff,
  Palette,
  PenTool,
  Printer,
  ZoomIn,
} from 'lucide-react';
import {
  ALL_PREVIEW_PAGES,
  type CategoryId,
  type Lang,
  PARENT_BENEFITS,
  type PreviewPage,
  UI_COPY,
} from '../data/content';

interface GalleryAndBenefitsProps {
  lang: Lang;
  onOpenPage: (pages: PreviewPage[], index: number) => void;
}

const BENEFIT_ICONS: Record<string, typeof BookOpen> = {
  'screen-free': MonitorOff,
  creative: Palette,
  bilingual: Languages,
  handwriting: PenTool,
  logic: Brain,
  printable: Printer,
};

const FILTER_TABS: Array<{ id: 'all' | CategoryId; en: string; mr: string }> = [
  { id: 'all', en: 'All Pages', mr: 'सर्व पाने' },
  { id: 'coloring', en: 'Coloring', mr: 'रंगभरण' },
  { id: 'letters', en: 'Letters & Numbers', mr: 'अक्षरे आणि अंक' },
  { id: 'handwriting', en: 'Handwriting', mr: 'हस्ताक्षर' },
  { id: 'maths', en: 'Maths', mr: 'गणित' },
  { id: 'brain', en: 'Brain Games', mr: 'बुद्धीचे खेळ' },
  { id: 'matching', en: 'Matching & Drawing', mr: 'जोड्या आणि चित्र' },
  { id: 'bonus', en: 'Bonus', mr: 'बोनस' },
];

export function GalleryAndBenefits({ lang, onOpenPage }: GalleryAndBenefitsProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const filteredPages = useMemo(() => {
    if (activeCategory === 'all') {
      return ALL_PREVIEW_PAGES;
    }
    return ALL_PREVIEW_PAGES.filter((page) => page.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = filteredPages.length > 0 ? slideIndex % filteredPages.length : 0;
  const activePage = filteredPages[safeIndex] ?? ALL_PREVIEW_PAGES[0];

  const handleCategoryChange = (id: 'all' | CategoryId) => {
    setActiveCategory(id);
    setSlideIndex(0);
    setDirection(1);
  };

  const handlePrev = () => {
    if (filteredPages.length <= 1) return;
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + filteredPages.length) % filteredPages.length);
  };

  const handleNext = () => {
    if (filteredPages.length <= 1) return;
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % filteredPages.length);
  };

  const handleSelectThumbnail = (idx: number) => {
    setDirection(idx >= safeIndex ? 1 : -1);
    setSlideIndex(idx);
  };

  return (
    <>
      <section id="benefits" className="relative scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#28A765]">
              {lang === 'en' ? 'Built for Indian Families' : 'भारतीय कुटुंबांसाठी बनवलेले'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-5xl">
              {UI_COPY.benefitsHeading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A80] sm:text-lg">
              {UI_COPY.benefitsSub[lang]}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PARENT_BENEFITS.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[benefit.id] ?? BookOpen;
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  className="flex flex-col rounded-3xl border border-[#1E3264]/10 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(30,50,100,0.24)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: benefit.softBg, color: benefit.accent }}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-extrabold text-[#1E3264]">
                    {benefit.enTitle}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold" style={{ color: benefit.accent }}>
                    {benefit.mrTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A80]">
                    {benefit.enDesc}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A80]/90">
                    {benefit.mrDesc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="preview-gallery"
        className="relative scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5CD6]">
              {lang === 'en' ? 'Authentic PDF Preview' : 'मूळ PDF झलक'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-5xl">
              {UI_COPY.galleryHeading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A80] sm:text-lg">
              {UI_COPY.gallerySub[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'en' ? 'Preview categories' : 'झलक विभाग'}
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264] ${
                    isSelected
                      ? 'bg-[#1E3264] text-white shadow-sm'
                      : 'border border-[#1E3264]/15 bg-[#F8FAFC] text-[#1E3264] hover:bg-[#1E3264]/5'
                  }`}
                >
                  {lang === 'en' ? tab.en : tab.mr}
                </button>
              );
            })}
          </div>

          <div className="mt-10 rounded-[2rem] border border-[#1E3264]/10 bg-[#F8FAFC] p-5 shadow-[0_18px_50px_-30px_rgba(30,50,100,0.28)] sm:p-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="relative flex items-center justify-center gap-3 sm:gap-5 lg:col-span-7">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={lang === 'en' ? 'Previous page' : 'मागील पान'}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1E3264]/15 bg-white text-[#1E3264] shadow-sm transition-transform hover:scale-105 hover:bg-[#1E3264] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264] sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#1E3264]/10 bg-white shadow-[0_20px_50px_-20px_rgba(30,50,100,0.35)]">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.button
                      key={activePage.id}
                      type="button"
                      custom={direction}
                      initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      onClick={() => onOpenPage(filteredPages, safeIndex)}
                      aria-label={`${activePage.title[lang]} — ${UI_COPY.tapToZoom[lang]}`}
                      className="group relative block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                    >
                      <img
                        src={activePage.src}
                        alt={activePage.title[lang]}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-[#142247]/80 px-4 py-2.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        {UI_COPY.tapToZoom[lang]}
                      </span>
                    </motion.button>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={lang === 'en' ? 'Next page' : 'पुढील पान'}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1E3264]/15 bg-white text-[#1E3264] shadow-sm transition-transform hover:scale-105 hover:bg-[#1E3264] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264] sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E90D5] tabular-nums">
                  {lang === 'en'
                    ? `Sample ${safeIndex + 1} of ${filteredPages.length} · PDF Page ${activePage.pageNumber}`
                    : `नमुना ${safeIndex + 1} / ${filteredPages.length} · PDF पान ${activePage.pageNumber}`}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#1E3264] sm:text-3xl">
                  {activePage.title[lang]}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4A5A80]">
                  {activePage.caption[lang]}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenPage(filteredPages, safeIndex)}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl bg-[#1E3264] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#142247] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Open Full-Size Preview' : 'मोठे चित्र पहा'}</span>
                  </button>
                </div>

                <p className="mt-6 text-xs text-[#4A5A80]">
                  {lang === 'en'
                    ? 'Every preview shown above is an actual page extracted directly from the PDF bundle.'
                    : 'वर दाखवलेली प्रत्येक झलक मूळ PDF पुस्तकातून थेट घेतलेले खरे पान आहे.'}
                </p>
              </div>
            </div>

            <div className="mt-8 overflow-x-auto pb-2">
              <div className="flex min-w-max items-center justify-start gap-3 sm:justify-center">
                {filteredPages.map((page, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => handleSelectThumbnail(idx)}
                      aria-label={`${page.title[lang]} — p.${page.pageNumber}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative h-20 w-15 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264] ${
                        isActive
                          ? '-translate-y-1 border-[#EC4889] shadow-md'
                          : 'border-[#1E3264]/10 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={page.src}
                        alt={page.title[lang]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

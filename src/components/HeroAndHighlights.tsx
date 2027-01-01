import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Calculator,
  Languages,
  Palette,
  PenTool,
  Puzzle,
  Shapes,
} from 'lucide-react';
import { Book3D } from './Book3D';
import { BuyButton } from './BuyButton';
import {
  CuteButterfly,
  CutePencil,
  FloatingGlyph,
  SmilingStar,
} from './Decorations';
import {
  ALL_PREVIEW_PAGES,
  HIGHLIGHTS,
  UI_COPY,
  type Lang,
  type PreviewPage,
} from '../data/content';

const HIGHLIGHT_ICONS = {
  coloring: Palette,
  letters: Languages,
  handwriting: PenTool,
  maths: Calculator,
  brain: Puzzle,
  matching: Shapes,
};

const HERO_FAN_IDS = ['p-104', 'p-261', 'p-319'] as const;

export function HeroAndHighlights({
  lang,
  onOpenPage,
}: {
  lang: Lang;
  onOpenPage: (pages: PreviewPage[], index: number) => void;
}) {
  const heroFanPages = HERO_FAN_IDS.map((id) =>
    ALL_PREVIEW_PAGES.find((page) => page.id === id),
  ).filter((page): page is PreviewPage => Boolean(page));

  const handleHeroPageClick = (page: PreviewPage) => {
    const idx = ALL_PREVIEW_PAGES.findIndex((p) => p.id === page.id);
    onOpenPage(ALL_PREVIEW_PAGES, idx >= 0 ? idx : 0);
  };

  const isMr = lang === 'mr';

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-white bg-activity-dots pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
      >
        {/* Soft pastel ambient washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FFE8EF]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-0 h-96 w-96 rounded-full bg-[#E0F2FE]/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#FEF3C7]/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 bottom-6 h-64 w-64 rounded-full bg-[#EDE9FE]/65 blur-3xl"
        />

        {/* Floating alphabet letters, numbers & cute educational accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-7xl overflow-hidden"
        >
          <FloatingGlyph
            char="A"
            color="#EC4889"
            delay={0}
            className="hidden sm:block top-24 left-[5%] text-4xl lg:text-5xl -rotate-12"
          />
          <FloatingGlyph
            char="क"
            color="#2E90D5"
            delay={0.9}
            className="hidden md:block bottom-20 left-[7%] text-4xl lg:text-5xl rotate-6"
          />
          <FloatingGlyph
            char="1"
            color="#F7941D"
            delay={1.5}
            className="hidden lg:block top-28 left-[47%] text-4xl rotate-12"
          />
          <FloatingGlyph
            char="५"
            color="#7C5CD6"
            delay={0.5}
            className="hidden sm:block bottom-14 right-[6%] text-4xl lg:text-5xl -rotate-6"
          />

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute top-28 right-[5%] w-16 lg:w-20 opacity-95"
          >
            <CuteButterfly />
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute bottom-24 left-[44%] w-11 lg:w-14 opacity-90"
          >
            <SmilingStar />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-12, -5, -12] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:block absolute top-[54%] right-[2%] w-10 opacity-90"
          >
            <CutePencil />
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-8">
          {/* Left Copy Column */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="mb-4 inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[#EC4889]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-1 w-6 rounded-full bg-gradient-to-r from-[#EC4889] to-[#F7941D]"
              />
              <span className={isMr ? 'font-devanagari' : ''}>
                {UI_COPY.heroBadgeLine[lang]}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className={`font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-bold leading-[1.12] tracking-tight text-[#1E3264] ${
                isMr ? 'font-devanagari leading-[1.24]' : ''
              }`}
            >
              {UI_COPY.heroHeadline[lang]}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: 'easeOut' }}
              className={`mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg lg:mx-0 lg:text-[1.15rem] ${
                isMr ? 'font-devanagari' : ''
              }`}
            >
              {UI_COPY.heroSub[lang]}
            </motion.p>

            {/* Secondary language echo line so both identities stay anchored */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
              className={`mx-auto mt-2.5 max-w-xl text-sm font-medium text-[#64748B] lg:mx-0 ${
                isMr ? '' : 'font-devanagari'
              }`}
            >
              {isMr
                ? 'My First Smart Learning & Activity Bundle — NexaDigital D45'
                : 'माझा पहिला स्मार्ट अभ्यास आणि खेळ संच — NexaDigital D45'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: 'easeOut' }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:items-start lg:justify-start"
            >
              <BuyButton
                lang={lang}
                label={UI_COPY.heroBuy[lang]}
                variant="primary"
                showSublabel
                className="w-full sm:w-auto"
              />

              <a
                href="#whats-inside"
                className={`cta-glow inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#1E3264]/15 bg-white/90 px-6 text-base font-bold text-[#1E3264] shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2E90D5]/50 hover:bg-[#EFF8FF] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E90D5] sm:w-auto ${
                  isMr ? 'font-devanagari' : ''
                }`}
              >
                <span>{UI_COPY.heroExplore[lang]}</span>
                <ArrowDownRight className="h-4.5 w-4.5 text-[#EC4889]" />
              </a>
            </motion.div>

            {/* Quick factual summary row — plain typography, no pills */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-9 grid grid-cols-3 gap-4 border-t border-[#1E3264]/10 pt-6 text-center sm:max-w-lg sm:mx-auto lg:mx-0 lg:text-left"
            >
              <div>
                <dt className="text-xs font-medium text-[#64748B]">
                  {isMr ? 'वय गट' : 'Age Group'}
                </dt>
                <dd className="font-display mt-0.5 text-lg font-bold text-[#1E3264] sm:text-xl">
                  {isMr ? '४–१० वर्षे' : '4–10 Years'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">
                  {isMr ? 'भाषा' : 'Languages'}
                </dt>
                <dd className="font-display mt-0.5 text-lg font-bold text-[#1E3264] sm:text-xl">
                  English + मराठी
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">
                  {isMr ? 'स्वरूप' : 'Format'}
                </dt>
                <dd className="font-display mt-0.5 text-lg font-bold text-[#1E3264] sm:text-xl">
                  {isMr ? 'प्रिंटेबल PDF' : 'Printable PDF'}
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right 3D Book Mockup Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center justify-center"
          >
            <Book3D
              variant="hero"
              fanPages={heroFanPages}
              onPageClick={handleHeroPageClick}
            />
            <p
              className={`mt-3 text-center text-xs font-medium text-[#64748B] ${
                isMr ? 'font-devanagari' : ''
              }`}
            >
              {isMr
                ? 'मूळ कव्हर आणि प्रत्यक्ष PDF पानांचे झलक — झूम करण्यासाठी कोणत्याही पानावर क्लिक करा'
                : 'Original cover & real PDF inside pages — click any sheet to zoom'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Highlights Section */}
      <section
        id="highlights"
        className="relative bg-gradient-to-b from-white via-[#F8FAFF] to-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2
              className={`font-display text-3xl font-bold tracking-tight text-[#1E3264] sm:text-4xl ${
                isMr ? 'font-devanagari leading-[1.25]' : ''
              }`}
            >
              {UI_COPY.highlightsHeading[lang]}
            </h2>
            <p
              className={`mt-3 text-base text-[#475569] sm:text-lg ${
                isMr ? 'font-devanagari' : ''
              }`}
            >
              {UI_COPY.highlightsSub[lang]}
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon =
                HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ??
                Palette;
              const primaryTitle = isMr ? item.mrTitle : item.enTitle;
              const secondaryTitle = isMr ? item.enTitle : item.mrTitle;
              const primarySub = isMr ? item.mrSub : item.enSub;
              const secondarySub = isMr ? item.enSub : item.mrSub;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#1E3264]/8 bg-white p-6 shadow-[0_10px_30px_-14px_rgba(30,50,100,0.14)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-16px_rgba(30,50,100,0.22)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                      style={{ backgroundColor: item.softBg, color: item.accent }}
                    >
                      <Icon className="h-7 w-7" strokeWidth={2.2} />
                    </div>
                    <span
                      className="font-display text-4xl font-extrabold leading-none tracking-tight"
                      style={{ color: item.accent }}
                    >
                      {item.count}
                    </span>
                  </div>

                  <h3
                    className={`font-display mt-5 text-xl font-bold text-[#1E3264] ${
                      isMr ? 'font-devanagari leading-snug' : ''
                    }`}
                  >
                    {primaryTitle}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isMr ? '' : 'font-devanagari'
                    }`}
                    style={{ color: item.accent }}
                  >
                    {secondaryTitle}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed text-[#475569] ${
                      isMr ? 'font-devanagari' : ''
                    }`}
                  >
                    {primarySub}
                  </p>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed text-[#64748B] ${
                      isMr ? '' : 'font-devanagari'
                    }`}
                  >
                    {secondarySub}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-auto pt-5"
                  >
                    <div
                      className="h-1 w-12 rounded-full transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

import { motion } from 'framer-motion';
import { Award, BookOpen, Eye, Layers, Sparkles, ZoomIn } from 'lucide-react';
import {
  ALL_PREVIEW_PAGES,
  BONUS_PAGES,
  BUNDLE_SECTIONS,
  type Lang,
  type PreviewPage,
  UI_COPY,
} from '../data/content';
import { Book3D } from './Book3D';
import { BuyButton } from './BuyButton';

interface InsideAndShowcaseProps {
  lang: Lang;
  onOpenPage: (pages: PreviewPage[], index: number) => void;
}

const SHOWCASE_FAN_IDS = ['p-11', 'p-131', 'p-243'];

export function InsideAndShowcase({ lang, onOpenPage }: InsideAndShowcaseProps) {
  const showcaseFanPages = SHOWCASE_FAN_IDS.map((id) =>
    ALL_PREVIEW_PAGES.find((page) => page.id === id)
  ).filter((page): page is PreviewPage => Boolean(page));

  return (
    <>
      <section
        id="whats-inside"
        className="relative scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2E90D5]">
              {lang === 'en' ? 'Inside the 413-Page Bundle' : '४१३ पानांच्या संचात काय आहे?'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-5xl">
              {UI_COPY.insideHeading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A80] sm:text-lg">
              {UI_COPY.insideSub[lang]}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BUNDLE_SECTIONS.map((section, idx) => {
              const sectionPages: PreviewPage[] = [section.featuredPage, ...section.extraPages];

              return (
                <motion.article
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1E3264]/10 bg-white shadow-[0_14px_40px_-24px_rgba(30,50,100,0.28)] transition-shadow duration-300 hover:shadow-[0_24px_55px_-26px_rgba(30,50,100,0.34)]"
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: section.accent }}
                    aria-hidden="true"
                  />

                  <div
                    className="relative p-5"
                    style={{ backgroundColor: section.softBg }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenPage(sectionPages, 0)}
                      aria-label={`${section.title[lang]} — ${UI_COPY.tapToZoom[lang]}`}
                      className="relative mx-auto block aspect-[3/4] w-full max-w-[240px] cursor-pointer overflow-hidden rounded-2xl border border-[#1E3264]/10 bg-white shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                    >
                      <img
                        src={section.featuredPage.src}
                        alt={section.featuredPage.title[lang]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-[#142247]/80 px-3 py-2 text-xs font-semibold text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        {UI_COPY.tapToZoom[lang]}
                      </span>
                    </button>

                    {section.extraPages.length > 0 && (
                      <div className="mt-4 flex items-center justify-center gap-2.5">
                        {section.extraPages.map((extra, extraIdx) => (
                          <button
                            key={extra.id}
                            type="button"
                            onClick={() => onOpenPage(sectionPages, extraIdx + 1)}
                            aria-label={`${extra.title[lang]} — p.${extra.pageNumber}`}
                            className="relative h-16 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-[#1E3264]/15 bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                          >
                            <img
                              src={extra.src}
                              alt={extra.title[lang]}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => onOpenPage(sectionPages, 0)}
                          className="flex h-16 min-w-12 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#1E3264]/25 bg-white/80 px-2 text-[11px] font-semibold text-[#1E3264] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                        >
                          <Eye className="mb-0.5 h-3.5 w-3.5" aria-hidden="true" />
                          <span>{sectionPages.length}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#4A5A80]">
                      <span
                        className="font-display text-sm font-extrabold"
                        style={{ color: section.accent }}
                      >
                        {section.letter}. {section.countLabel[lang]}
                      </span>
                      <span className="tabular-nums">
                        {lang === 'en' ? `Pages ${section.pageRange}` : `पाने ${section.pageRange}`}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold text-[#1E3264]">
                      {section.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#4A5A80]">
                      {section.subtitle[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5A80]">
                      {section.description[lang]}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#1E3264]/8">
                      <button
                        type="button"
                        onClick={() => onOpenPage(sectionPages, 0)}
                        className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                        style={{ color: section.accent }}
                      >
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {lang === 'en'
                            ? `Preview ${section.title.en}`
                            : `${section.title.mr} पहा`}
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-14 rounded-3xl border border-[#1E3264]/10 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(30,50,100,0.22)] sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#7C5CD6]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Bonus Pages Included' : 'समाविष्ट बोनस पाने'}</span>
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-[#1E3264]">
                  {lang === 'en'
                    ? 'Contents, Answer Keys & Achievement Certificate'
                    : 'अनुक्रमणिका, उत्तरसूची आणि कौतुक प्रमाणपत्र'}
                </h3>
              </div>
              <p className="text-sm text-[#4A5A80]">
                {lang === 'en'
                  ? 'Click any page to inspect it full size.'
                  : 'मोठे पाहण्यासाठी कोणत्याही पानावर क्लिक करा.'}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {BONUS_PAGES.map((bonus, idx) => (
                <button
                  key={bonus.id}
                  type="button"
                  onClick={() => onOpenPage(BONUS_PAGES, idx)}
                  className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#1E3264]/10 bg-[#F8FAFC] p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C5CD6]/40 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                >
                  <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-xl border border-[#1E3264]/10 bg-white shadow-xs">
                    <img
                      src={bonus.src}
                      alt={bonus.title[lang]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#7C5CD6]">
                      {lang === 'en' ? `Page ${bonus.pageNumber}` : `पान ${bonus.pageNumber}`}
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#1E3264] line-clamp-2">
                      {bonus.title[lang]}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#4A5A80]">
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      {UI_COPY.tapToZoom[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[#1E3264]/10 bg-gradient-to-br from-[#F0F7FF] via-[#FFF9EE] to-[#FDF2F8] px-6 py-12 shadow-[0_24px_70px_-34px_rgba(30,50,100,0.3)] sm:px-10 sm:py-16 lg:px-14">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="flex flex-col items-center lg:col-span-6">
                <Book3D
                  variant="showcase"
                  fanPages={showcaseFanPages}
                  onPageClick={(page) => {
                    const idx = ALL_PREVIEW_PAGES.findIndex((p) => p.id === page.id);
                    onOpenPage(ALL_PREVIEW_PAGES, idx >= 0 ? idx : 0);
                  }}
                />
                <p className="mt-6 text-center text-xs font-medium text-[#4A5A80]">
                  {lang === 'en'
                    ? 'Move your cursor over the book to tilt · Click any fanned sheet to zoom'
                    : 'पुस्तक तिरके पाहण्यासाठी माउस फिरवा · मोठे पाहण्यासाठी पानावर क्लिक करा'}
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EC4889]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.showcaseEyebrow[lang]}</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  {UI_COPY.showcaseHeading[lang]}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A5A80] sm:text-lg">
                  {UI_COPY.showcaseSub[lang]}
                </p>

                <ul className="mt-7 space-y-3 text-sm font-medium text-[#1E3264] sm:text-base">
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2E90D5] shadow-xs">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      {lang === 'en'
                        ? 'Original unaltered cover and clean printable A4 layouts'
                        : 'मूळ मुखपृष्ठ आणि स्वच्छ प्रिंट करण्यायोग्य A4 मांडणी'}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#28A765] shadow-xs">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      {lang === 'en'
                        ? '413 organized pages covering six core learning pillars'
                        : '६ मुख्य अभ्यास विभागांसह ४१३ सुव्यवस्थित पाने'}
                    </span>
                  </li>
                </ul>

                <div className="mt-8">
                  <BuyButton
                    lang={lang}
                    label={UI_COPY.showcaseBuy[lang]}
                    variant="primary"
                    showSublabel
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

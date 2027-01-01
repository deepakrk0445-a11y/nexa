import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  FileDown,
  MessageSquarePlus,
  Printer,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  type Lang,
  UI_COPY,
} from '../data/content';

interface OfferReviewsFaqProps {
  lang: Lang;
}

interface LocalDraftNote {
  id: string;
  parentName: string;
  note: string;
  createdAt: string;
}

const DRAFTS_STORAGE_KEY = 'nexa_d45_review_drafts';

const STEP_ICONS: Record<string, typeof ShoppingBag> = {
  '01': ShoppingBag,
  '02': FileDown,
  '03': Printer,
};

export function OfferReviewsFaq({ lang }: OfferReviewsFaqProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showDraftForm, setShowDraftForm] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftNote, setDraftNote] = useState('');
  const [drafts, setDrafts] = useState<LocalDraftNote[]>(() => {
    try {
      const saved = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota or private browsing errors.
    }
  }, [drafts]);

  const handleAddDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = draftName.trim();
    const trimmedNote = draftNote.trim();
    if (!trimmedName || !trimmedNote) return;

    const entry: LocalDraftNote = {
      id: `${Date.now()}`,
      parentName: trimmedName,
      note: trimmedNote,
      createdAt: new Date().toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN'),
    };
    setDrafts((prev) => [entry, ...prev].slice(0, 5));
    setDraftName('');
    setDraftNote('');
    setShowDraftForm(false);
  };

  const handleDeleteDraft = (id: string) => {
    setDrafts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <section className="relative bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F7941D]">
              {lang === 'en' ? 'Simple 3-Step Access' : 'सोप्या ३ पायऱ्या'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-5xl">
              {UI_COPY.howHeading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5A80] sm:text-lg">
              {UI_COPY.howSub[lang]}
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[item.step] ?? ShoppingBag;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative flex flex-col items-center rounded-3xl border border-[#1E3264]/10 bg-white p-8 text-center shadow-[0_14px_38px_-26px_rgba(30,50,100,0.28)]"
                >
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-xs"
                    style={{ backgroundColor: item.softBg, color: item.accent }}
                    aria-hidden="true"
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <p
                    className="mt-5 font-display text-sm font-extrabold tracking-wider uppercase"
                    style={{ color: item.accent }}
                  >
                    {lang === 'en' ? `STEP ${item.step}` : `पायरी ${item.step}`}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#1E3264]">
                    {item.enTitle}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#4A5A80]">
                    {item.mrTitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A80]">
                    {item.enDesc}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5A80]/90">
                    {item.mrDesc}
                  </p>

                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div
                      className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 text-[#1E3264]/25 md:block"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2E90D5]">
              {lang === 'en' ? 'Community Feedback' : 'पालकांचा प्रतिसाद'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl">
              {UI_COPY.reviewsHeading[lang]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5A80]">
              {UI_COPY.reviewsSub[lang]}
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-dashed border-[#1E3264]/20 bg-white p-8 text-center shadow-[0_12px_32px_-24px_rgba(30,50,100,0.2)]">
            <p className="font-display text-xl font-extrabold text-[#1E3264]">
              {lang === 'en'
                ? 'Genuine parent reviews will be featured here.'
                : 'खऱ्या पालकांचे अनुभव येथे प्रदर्शित केले जातील.'}
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5A80]">
              {lang === 'en'
                ? 'We keep this section strictly free of placeholder testimonials or invented ratings. Once families share verified feedback after using the bundle, their notes will appear in this space.'
                : 'आम्ही येथे कोणतेही खोटे अभिप्राय किंवा बनावट रेटिंग्ज वापरत नाही. कुटुंबांनी हा संच वापरल्यानंतर दिलेला खरा प्रतिसाद येथे जोडला जाईल.'}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setShowDraftForm((prev) => !prev)}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border border-[#1E3264]/15 bg-[#F8FAFC] px-5 py-2.5 text-sm font-semibold text-[#1E3264] transition-colors hover:bg-[#1E3264]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? showDraftForm
                      ? 'Hide Local Draft Note'
                      : 'Preview a Local Draft Note'
                    : showDraftForm
                      ? 'स्थानिक मसुदा लपवा'
                      : 'स्थानिक मसुदा नोंद करून पहा'}
                </span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showDraftForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleAddDraft}
                  className="mx-auto mt-6 max-w-lg overflow-hidden text-left"
                >
                  <div className="space-y-4 rounded-2xl border border-[#1E3264]/10 bg-[#F8FAFC] p-5">
                    <p className="text-xs font-medium text-[#4A5A80]">
                      {lang === 'en'
                        ? 'Note: Drafts are stored strictly in your own browser (localStorage) for layout preview only and are never published.'
                        : 'टीप: हे मसुदे फक्त तुमच्या ब्राउझरमध्ये (localStorage) साठवले जातात आणि इतर कोणालाही दिसत नाहीत.'}
                    </p>
                    <div>
                      <label
                        htmlFor="draft-parent-name"
                        className="block text-xs font-semibold text-[#1E3264]"
                      >
                        {lang === 'en' ? 'Your Name' : 'तुमचे नाव'}
                      </label>
                      <input
                        id="draft-parent-name"
                        type="text"
                        required
                        maxLength={60}
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g., Priya K.' : 'उदा. प्रिया क.'}
                        className="mt-1.5 w-full rounded-xl border border-[#1E3264]/15 bg-white px-3.5 py-2.5 text-sm text-[#1E3264] focus:border-[#2E90D5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="draft-parent-note"
                        className="block text-xs font-semibold text-[#1E3264]"
                      >
                        {lang === 'en' ? 'Draft Note' : 'मसुदा संदेश'}
                      </label>
                      <textarea
                        id="draft-parent-note"
                        required
                        rows={3}
                        maxLength={280}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'Write a private note to preview how a future review card will look...'
                            : 'भविष्यातील अभिप्राय कार्ड कसे दिसेल हे पाहण्यासाठी नोंद लिहा...'
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#1E3264]/15 bg-white px-3.5 py-2.5 text-sm text-[#1E3264] focus:border-[#2E90D5] focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl bg-[#1E3264] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#142247] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3264]"
                    >
                      {lang === 'en' ? 'Save Local Draft' : 'स्थानिक मसुदा जतन करा'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {drafts.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
                {drafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="rounded-2xl border border-[#1E3264]/10 bg-[#F8FAFC] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#1E3264]">{draft.parentName}</p>
                        <p className="text-[11px] font-medium text-[#4A5A80]">
                          {lang === 'en'
                            ? `Local browser draft · ${draft.createdAt}`
                            : `स्थानिक ब्राउझर मसुदा · ${draft.createdAt}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteDraft(draft.id)}
                        aria-label={lang === 'en' ? 'Delete local draft' : 'मसुदा हटवा'}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#4A5A80] hover:bg-[#1E3264]/10 hover:text-[#E34B4B]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A80]">
                      {draft.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="faq" className="relative scroll-mt-24 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5CD6]">
              {lang === 'en' ? 'Questions Answered' : 'नेहमीचे प्रश्न'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1E3264] sm:text-4xl lg:text-5xl">
              {UI_COPY.faqHeading[lang]}
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-btn-${idx}`;

              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-[#1E3264]/10 bg-white transition-colors hover:border-[#1E3264]/20"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-[#1E3264] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3264] sm:text-lg"
                    >
                      <span>{item.q[lang]}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4A5A80] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#EC4889]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#1E3264]/8 bg-white px-6 py-5 text-sm leading-relaxed text-[#4A5A80] sm:text-base">
                          {item.a[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

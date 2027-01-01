import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { FooterAndModal } from './components/FooterAndModal';
import { GalleryAndBenefits } from './components/GalleryAndBenefits';
import { HeroAndHighlights } from './components/HeroAndHighlights';
import { InsideAndShowcase } from './components/InsideAndShowcase';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { OfferReviewsFaq } from './components/OfferReviewsFaq';
import type { FooterModalKey, Lang, PreviewPage } from './data/content';

const LANG_STORAGE_KEY = 'nexa_d45_lang';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });

  const [lightbox, setLightbox] = useState<{
    pages: PreviewPage[];
    index: number;
  } | null>(null);

  const [footerModal, setFooterModal] = useState<FooterModalKey | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }, [lang]);

  const handleOpenPage = (pages: PreviewPage[], index: number) => {
    setLightbox({ pages, index });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#1E3264]">
        <Navbar lang={lang} onChangeLang={setLang} />

        <main>
          <HeroAndHighlights lang={lang} onOpenPage={handleOpenPage} />
          <InsideAndShowcase lang={lang} onOpenPage={handleOpenPage} />
          <GalleryAndBenefits lang={lang} onOpenPage={handleOpenPage} />
          <OfferReviewsFaq lang={lang} />
        </main>

        <FooterAndModal
          lang={lang}
          activeModal={footerModal}
          onOpenModal={setFooterModal}
          onCloseModal={() => setFooterModal(null)}
        />

        {lightbox && (
          <Lightbox
            pages={lightbox.pages}
            activeIndex={lightbox.index}
            lang={lang}
            onClose={() => setLightbox(null)}
            onChangeIndex={(nextIndex) =>
              setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
            }
          />
        )}
      </div>
    </MotionConfig>
  );
}

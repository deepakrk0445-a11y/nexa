import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { COVER_IMAGE, PreviewPage } from '../data/content';

interface Book3DProps {
  variant?: 'hero' | 'showcase' | 'compact';
  onPageClick?: (page: PreviewPage) => void;
  fanPages?: PreviewPage[];
}

export function Book3D({ variant = 'hero', onPageClick, fanPages = [] }: Book3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coverFailed, setCoverFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], variant === 'showcase' ? [-26, -4] : [-22, -6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const sizeClasses =
    variant === 'showcase'
      ? 'w-[250px] sm:w-[300px] lg:w-[330px] aspect-[210/297]'
      : variant === 'compact'
        ? 'w-[180px] sm:w-[210px] aspect-[210/297]'
        : 'w-[240px] sm:w-[285px] lg:w-[310px] aspect-[210/297]';

  const spineWidth = variant === 'compact' ? 22 : 34;

  const leftFan = fanPages[0];
  const rightFan = fanPages[1];
  const topBackFan = fanPages[2];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`book-stage relative flex items-center justify-center select-none ${
        variant === 'showcase'
          ? 'min-h-[390px] sm:min-h-[470px] lg:min-h-[520px] w-full'
          : variant === 'compact'
            ? 'min-h-[280px] sm:min-h-[310px] w-full'
            : 'min-h-[360px] sm:min-h-[440px] lg:min-h-[470px] w-full'
      }`}
    >
      {/* Grounded contact shadow */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 w-[72%] h-8 rounded-[100%] bg-[#1E3264]/18 blur-xl pointer-events-none"
      />

      {/* Fanned real PDF inside pages peeking behind the hardcover book */}
      {leftFan && variant !== 'compact' && (
        <motion.button
          type="button"
          onClick={() => onPageClick?.(leftFan)}
          aria-label={`Preview page ${leftFan.pageNumber}: ${leftFan.title.en}`}
          initial={{ opacity: 0, x: 10, rotate: -6 }}
          animate={{ opacity: 1, x: 0, rotate: variant === 'showcase' ? -16 : -13 }}
          whileHover={{ rotate: -19, scale: 1.05, y: -6 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className={`absolute z-10 cursor-pointer overflow-hidden rounded-xl border border-[#1E3264]/12 bg-white shadow-xl shadow-[#1E3264]/12 focus-visible:outline-2 focus-visible:outline-[#EC4889] ${
            variant === 'showcase'
              ? 'w-[140px] sm:w-[180px] lg:w-[205px] left-1 sm:left-8 lg:left-16 bottom-12 sm:bottom-14'
              : 'w-[115px] sm:w-[155px] -left-2 sm:left-4 lg:-left-2 bottom-10'
          } aspect-[210/297]`}
        >
          <img
            src={leftFan.src}
            alt={leftFan.title.en}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.button>
      )}

      {rightFan && variant !== 'compact' && (
        <motion.button
          type="button"
          onClick={() => onPageClick?.(rightFan)}
          aria-label={`Preview page ${rightFan.pageNumber}: ${rightFan.title.en}`}
          initial={{ opacity: 0, x: -10, rotate: 6 }}
          animate={{ opacity: 1, x: 0, rotate: variant === 'showcase' ? 14 : 11 }}
          whileHover={{ rotate: 17, scale: 1.05, y: -6 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className={`absolute z-10 cursor-pointer overflow-hidden rounded-xl border border-[#1E3264]/12 bg-white shadow-xl shadow-[#1E3264]/12 focus-visible:outline-2 focus-visible:outline-[#2E90D5] ${
            variant === 'showcase'
              ? 'w-[140px] sm:w-[180px] lg:w-[205px] right-1 sm:right-8 lg:right-16 top-10 sm:top-12'
              : 'w-[115px] sm:w-[155px] -right-2 sm:right-4 lg:-right-2 top-8'
          } aspect-[210/297]`}
        >
          <img
            src={rightFan.src}
            alt={rightFan.title.en}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.button>
      )}

      {topBackFan && variant === 'showcase' && (
        <motion.button
          type="button"
          onClick={() => onPageClick?.(topBackFan)}
          aria-label={`Preview page ${topBackFan.pageNumber}: ${topBackFan.title.en}`}
          initial={{ opacity: 0, y: 12, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: 6 }}
          whileHover={{ rotate: 9, scale: 1.06, y: -8 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="hidden sm:block absolute z-10 cursor-pointer overflow-hidden rounded-xl border border-[#1E3264]/12 bg-white shadow-xl shadow-[#1E3264]/12 w-[150px] lg:w-[175px] right-14 lg:right-28 bottom-8 aspect-[210/297]"
        >
          <img
            src={topBackFan.src}
            alt={topBackFan.title.en}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.button>
      )}

      {/* Main 3D Hardcover Book */}
      <motion.div
        animate={{ y: variant === 'compact' ? [0, -5, 0] : [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-20"
      >
        <motion.div
          style={{
            rotateY,
            rotateX,
          }}
          className={`book-preserve-3d relative ${sizeClasses}`}
        >
          {/* Back cover plate for realistic thickness */}
          <div
            aria-hidden="true"
            style={{
              transform: `translateZ(-${spineWidth / 2}px)`,
            }}
            className="absolute inset-0 rounded-r-xl rounded-l-sm bg-[#142247] shadow-2xl"
          />

          {/* Book Spine (left side) */}
          <div
            aria-hidden="true"
            style={{
              width: `${spineWidth}px`,
              transform: `rotateY(-90deg) translateZ(${spineWidth / 2}px)`,
              left: 0,
            }}
            className="absolute top-0 bottom-0 origin-center rounded-l-sm bg-gradient-to-r from-[#111D3E] via-[#1E3264] to-[#27407F] flex items-center justify-center overflow-hidden border-y border-white/10"
          >
            <span
              style={{ writingMode: 'vertical-rl' }}
              className="rotate-180 text-[10px] tracking-[0.14em] font-bold uppercase text-[#FFD23F]/95 whitespace-nowrap px-1"
            >
              NexaDigital D45
            </span>
          </div>

          {/* Right page-block edge (layered paper lines) */}
          <div
            aria-hidden="true"
            style={{
              width: `${spineWidth - 4}px`,
              transform: `rotateY(90deg) translateZ(${spineWidth / 2 - 2}px)`,
              right: 0,
              backgroundImage:
                'repeating-linear-gradient(to right, #FCFBF7 0px, #FCFBF7 2px, #E2E6EE 2px, #E2E6EE 3px)',
            }}
            className="absolute top-1.5 bottom-1.5 origin-right border-y border-[#CBD5E1]"
          />

          {/* Top page-block thickness edge */}
          <div
            aria-hidden="true"
            style={{
              height: `${spineWidth - 4}px`,
              transform: `rotateX(90deg) translateZ(${spineWidth / 2 - 2}px)`,
              top: 0,
              backgroundImage:
                'repeating-linear-gradient(to bottom, #FCFBF7 0px, #FCFBF7 2px, #E5E8F0 2px, #E5E8F0 3px)',
            }}
            className="absolute left-1 right-1 origin-top"
          />

          {/* Original Front Cover — UNCHANGED & FULLY READABLE */}
          <div
            style={{ transform: `translateZ(${spineWidth / 2}px)` }}
            className="book-backface-hidden absolute inset-0 rounded-r-xl rounded-l-[3px] overflow-hidden bg-white border border-[#1E3264]/15 shadow-[12px_20px_42px_-12px_rgba(30,50,100,0.32)]"
          >
            {!coverFailed ? (
              <img
                src={COVER_IMAGE}
                alt="My First Smart Learning & Activity Bundle — Original Book Cover by NexaDigital D45"
                referrerPolicy="no-referrer"
                onError={() => setCoverFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#1E3264] text-white flex flex-col items-center justify-center p-6 text-center">
                <span className="text-[#FFD23F] font-display text-2xl font-bold">
                  My First Smart Learning &amp; Activity Bundle
                </span>
                <span className="mt-2 text-sm opacity-90">
                  माझा पहिला स्मार्ट अभ्यास आणि खेळ संच
                </span>
              </div>
            )}

            {/* Subtle spine crease highlight only along left 12px */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#1E3264]/20 via-white/25 to-transparent"
            />
            {/* Delicate diagonal book sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/15"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

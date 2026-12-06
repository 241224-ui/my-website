import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BirthdayCake18 } from './BirthdayCake18';
import { triggerCelebrationBurst } from './StarfieldCanvas';
import { audioEngine } from '../utils/audioEngine';

export function BirthdayRevealHero() {
  const [litCandles, setLitCandles] = useState(0);
  const [wished, setWished] = useState(false);

  // Smoothly light up the 18 candles sequentially after arrival
  useEffect(() => {
    if (litCandles >= 18) return;
    const delay = litCandles === 0 ? 500 : 120;
    const timer = window.setTimeout(() => {
      setLitCandles((prev) => Math.min(prev + 1, 18));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [litCandles]);

  const handleMakeAWish = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    setLitCandles(18);
    setWished(true);

    audioEngine.playCelebrationFanfare();
    triggerCelebrationBurst('fireworks', cx, cy);
    window.setTimeout(() => {
      triggerCelebrationBurst('confetti', window.innerWidth / 2, window.innerHeight * 0.35);
    }, 320);
  };

  return (
    <section
      id="birthday-reveal"
      className="relative overflow-hidden border-b border-[#E6C982]/12 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28"
    >
      {/* Atmospheric rose backdrop with dark measured scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/src/assets/images/obsidian_rose_backdrop_1796574763976.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-28 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/88 via-[#050507]/72 to-[#050507]" />
      </div>

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Delicate floating butterfly emblem */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex items-center gap-3 text-[#E2A8B4]"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E6C982]/50" />
          <span className="text-xs tracking-[0.26em] text-[#E6C982] uppercase">
            18th Birthday Celebration
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E6C982]/50" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl font-semibold tracking-[0.12em] text-[#F5EFE6] uppercase sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          HAPPY 18TH BIRTHDAY
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4"
        >
          <p className="gold-shimmer-text font-serif text-3xl font-bold tracking-[0.08em] uppercase sm:text-5xl md:text-6xl">
            SYEDA FAILA BATOOL KAZMI
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-handwritten text-2xl text-[#E2A8B4] sm:text-3xl"
        >
          To my forever Bestiiiii... 🖤
        </motion.p>

        {/* Subtle Floating Butterfly & Rose Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-5 flex items-center justify-center gap-8 text-[#E6C982]/70"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 animate-float-gentle text-[#E2A8B4]" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" opacity="0.7" />
          </svg>
          <svg
            viewBox="0 0 48 48"
            className="h-6 w-6 animate-wing-flutter text-[#E6C982]"
            fill="none"
            style={{ animationDelay: '0.5s' }}
          >
            <path
              d="M24 10C19 18 10 14 8 22C6 29 14 31 19 29C15 33 12 40 17 43C22 45 24 37 24 33C24 37 26 45 31 43C36 40 33 33 29 29C34 31 42 29 40 22C38 14 29 18 24 10Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="rgba(230,201,130,0.18)"
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 animate-float-gentle text-[#E2A8B4]"
            fill="currentColor"
            style={{ animationDelay: '1.1s' }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" opacity="0.7" />
          </svg>
        </div>

        {/* 18-Candle Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full"
        >
          <BirthdayCake18 litCandles={litCandles} wished={wished} variant="hero" />
        </motion.div>

        {/* Make a Wish Interactive CTA */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleMakeAWish}
            className="gold-button-glow inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F7E4B2]/60 bg-gradient-to-r from-[#241b0c] via-[#463414] to-[#241b0c] px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#F7E4B2] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E4B2]"
          >
            MAKE A WISH 🎂
          </button>

          <AnimatePresence>
            {wished && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="font-serif text-xl italic text-[#F7E4B2] sm:text-2xl"
              >
                May all your beautiful wishes come true!
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

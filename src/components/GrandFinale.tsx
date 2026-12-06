import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { BirthdayCake18 } from './BirthdayCake18';
import { triggerCelebrationBurst } from './StarfieldCanvas';
import { audioEngine } from '../utils/audioEngine';

interface GrandFinaleProps {
  finaleActive: boolean;
  onActivateFinale: () => void;
  onReplay: () => void;
}

export function GrandFinale({
  finaleActive,
  onActivateFinale,
  onReplay,
}: GrandFinaleProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const launchedRef = useRef(false);

  // Trigger grand celebration automatically when scrolled deeply into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !launchedRef.current) {
            launchedRef.current = true;
            onActivateFinale();
            triggerCelebrationBurst('finale');
            audioEngine.playCelebrationFanfare();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onActivateFinale]);

  return (
    <section
      ref={sectionRef}
      id="grand-finale"
      className={`relative overflow-hidden px-4 py-24 transition-colors duration-1000 sm:px-6 sm:py-32 ${
        finaleActive ? 'bg-[#020203]' : 'bg-[#040306]'
      }`}
    >
      {/* Dramatic Radial Glow behind Cake */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(226,168,180,0.06)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-xs tracking-[0.28em] text-[#E6C982]/85 uppercase"
        >
          Grand Finale · The 18th Birthday Celebration
        </motion.p>

        {/* Illuminated 18-Candle Black & Gold Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full"
        >
          <BirthdayCake18 litCandles={18} wished variant="finale" />
        </motion.div>

        {/* Final Glowing Messages */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 space-y-5"
        >
          <h2
            className="font-serif text-3xl font-semibold tracking-[0.08em] text-[#F5EFE6] uppercase sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            18 YEARS OF BEING BEAUTIFUL.
          </h2>
          <p className="font-serif text-xl tracking-[0.08em] text-[#E2A8B4] uppercase sm:text-3xl">
            AND A LIFETIME OF BEAUTIFUL THINGS AHEAD.
          </p>

          <div className="mx-auto my-8 h-px w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

          <p className="gold-shimmer-text font-serif text-2xl font-bold tracking-[0.08em] uppercase sm:text-4xl md:text-5xl">
            HAPPY BIRTHDAY, SYEDA FAILA BATOOL KAZMI!
          </p>
          <p className="font-serif text-lg tracking-[0.14em] text-[#E6C982] uppercase sm:text-2xl">
            STAY BLESSED. STAY HAPPY. KEEP SHINING.
          </p>

          <p className="pt-4 font-handwritten text-3xl text-[#E2A8B4] sm:text-5xl">
            LOVE YOU FOREVER, BESTIIIII! 🖤
          </p>
        </motion.div>

        {/* Replay Action */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => {
              triggerCelebrationBurst('finale');
              audioEngine.playCelebrationFanfare();
            }}
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#E2A8B4]/45 bg-[#181018] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#F3C6CF] uppercase transition-colors hover:bg-[#271726] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2A8B4]"
          >
            Launch More Fireworks
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="gold-button-glow inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F7E4B2]/65 bg-gradient-to-r from-[#241b0c] via-[#463414] to-[#241b0c] px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#F7E4B2] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E4B2]"
          >
            REPLAY OUR LITTLE WORLD ✨
          </button>
        </div>
      </div>
    </section>
  );
}

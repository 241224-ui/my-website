import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { triggerCelebrationBurst } from './StarfieldCanvas';
import { audioEngine } from '../utils/audioEngine';

interface OpeningMysteryProps {
  musicMuted: boolean;
  onToggleMusic: () => void;
  onEnterExperience: () => void;
}

const MYSTERY_LINES = [
  'Hey Bestiiiii...',
  'Someone incredibly special is turning 18.',
  'And this little surprise...',
  'Is made for YOU.',
];

export function OpeningMystery({
  musicMuted,
  onToggleMusic,
  onEnterExperience,
}: OpeningMysteryProps) {
  const [visibleLines, setVisibleLines] = useState(1);
  const [butterflyRevealed, setButterflyRevealed] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (visibleLines >= MYSTERY_LINES.length) return;
    const timer = window.setTimeout(() => {
      setVisibleLines((prev) => Math.min(prev + 1, MYSTERY_LINES.length));
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visibleLines]);

  const handleOpenSurprise = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (butterflyRevealed || exiting) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    if (!musicMuted) {
      audioEngine.startMusic();
    }
    audioEngine.playSparkleBurst();

    triggerCelebrationBurst('golden-explosion', originX, originY);
    setButterflyRevealed(true);

    window.setTimeout(() => {
      triggerCelebrationBurst('golden-explosion', window.innerWidth / 2, window.innerHeight * 0.42);
    }, 420);

    window.setTimeout(() => {
      setExiting(true);
    }, 1850);

    window.setTimeout(() => {
      onEnterExperience();
    }, 2500);
  };

  return (
    <motion.section
      aria-label="Opening surprise"
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 py-16 text-center"
    >
      {/* Subtle radial obsidian warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,rgba(5,5,7,0.92)_62%,#050507_100%)]"
      />

      {/* Visible mute/unmute button */}
      <div className="fixed top-4 right-4 z-30 sm:top-6 sm:right-6">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicMuted ? 'Unmute background music' : 'Mute background music'}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E6C982]/30 bg-[#0c0b10]/85 px-4 py-2 text-xs font-medium text-[#F7E4B2] backdrop-blur-md transition-colors duration-200 hover:border-[#E6C982]/60 hover:bg-[#1a1622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982]"
        >
          {musicMuted ? (
            <VolumeX className="h-4 w-4 text-[#E2A8B4]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#E6C982]" aria-hidden="true" />
          )}
          <span>{musicMuted ? 'Sound Muted' : 'Music Ready'}</span>
        </button>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!butterflyRevealed ? (
            <motion.div
              key="mystery-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col items-center space-y-5 sm:space-y-6"
            >
              {MYSTERY_LINES.map((line, idx) => {
                const isVisible = idx < visibleLines;
                const isHighlight = idx === MYSTERY_LINES.length - 1;
                return (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 14 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      isHighlight
                        ? 'font-serif text-3xl font-semibold tracking-wide gold-shimmer-text sm:text-5xl'
                        : idx === 0
                          ? 'font-handwritten text-3xl text-[#E2A8B4] sm:text-4xl'
                          : 'font-serif text-xl font-normal tracking-wide text-[#EFE8DC]/90 sm:text-3xl'
                    }
                  >
                    {line}
                  </motion.p>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={
                  visibleLines >= MYSTERY_LINES.length
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pt-8"
              >
                <button
                  type="button"
                  onClick={handleOpenSurprise}
                  disabled={visibleLines < MYSTERY_LINES.length}
                  className="gold-button-glow group relative inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F7E4B2]/55 bg-gradient-to-r from-[#231b0e] via-[#3a2c12] to-[#231b0e] px-8 py-3.5 text-sm font-semibold tracking-[0.14em] text-[#F7E4B2] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E4B2] sm:px-10 sm:py-4 sm:text-base"
                >
                  <span>OPEN YOUR LITTLE SURPRISE ✨</span>
                </button>
              </motion.div>

              {visibleLines < MYSTERY_LINES.length && (
                <button
                  type="button"
                  onClick={() => setVisibleLines(MYSTERY_LINES.length)}
                  className="mt-4 text-xs tracking-[0.2em] text-[#A59D92]/70 uppercase transition-colors hover:text-[#E6C982]"
                >
                  Tap to reveal faster
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="butterfly-reveal"
              initial={{ opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative flex h-56 w-56 items-center justify-center sm:h-68 sm:w-68">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(230,201,130,0.34)_0%,rgba(226,168,180,0.12)_48%,transparent_72%)] blur-xl"
                />
                <div className="animate-float-gentle relative h-48 w-48 overflow-hidden rounded-full border border-[#E6C982]/45 shadow-[0_0_50px_rgba(212,175,55,0.35)] sm:h-56 sm:w-56">
                  <img
                    src="/src/assets/images/golden_butterfly_jewel_1796574765136.jpg"
                    alt="Sculpted golden butterfly resting on a dark velvet rose"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover animate-wing-flutter"
                  />
                </div>
              </div>
              <p className="font-serif text-2xl italic tracking-wide text-[#F7E4B2] sm:text-3xl">
                Stepping into eighteen...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, RotateCcw } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../data/birthdayContent';
import { audioEngine } from '../utils/audioEngine';
import { triggerCelebrationBurst } from './StarfieldCanvas';

export function AppreciationLetter() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    audioEngine.playPaperRustle();
    triggerCelebrationBurst('hearts-petals', window.innerWidth / 2, window.innerHeight * 0.55);
  };

  const handleCloseEnvelope = () => {
    setIsOpen(false);
    audioEngine.playPaperRustle();
  };

  return (
    <section
      id="appreciation-letter"
      className="relative overflow-hidden border-b border-[#E6C982]/12 bg-[#050507] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Rose Still-Life Accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/src/assets/images/pink_roses_velvet_still_life_1796574765095.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#050507]/85 to-[#050507]" />
      </div>

      <div className="relative z-20 mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.26em] text-[#E6C982]/80 uppercase">
            A Little Appreciation Letter
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F5EFE6] sm:text-5xl">
            Written From the Heart
          </h2>
        </div>

        <div className="mt-12 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={handleOpenEnvelope}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="velvet-surface group relative flex w-full max-w-lg cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E6C982]/30 px-6 py-16 text-center shadow-[0_30px_70px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C982] sm:px-10 sm:py-20"
              >
                {/* Envelope V-Flap Lines */}
                <svg
                  viewBox="0 0 400 240"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                >
                  <path
                    d="M0 0 L200 132 L400 0"
                    fill="none"
                    stroke="#E6C982"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M0 240 L155 104 M400 240 L245 104"
                    fill="none"
                    stroke="#E6C982"
                    strokeWidth="0.9"
                    strokeOpacity="0.25"
                  />
                </svg>

                {/* Golden Wax Seal */}
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F7E4B2]/70 bg-gradient-to-br from-[#e7c66d] via-[#b78a29] to-[#7c5815] shadow-[0_8px_28px_rgba(212,175,55,0.45)] transition-transform duration-300 group-hover:scale-105">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FFF4D6]/50">
                    <span className="font-serif text-2xl font-bold text-[#211706]">F</span>
                  </div>
                </div>

                <p className="relative z-10 mt-8 font-serif text-2xl font-medium tracking-wide text-[#F7E4B2] sm:text-3xl">
                  To My Bestiiiii, With Love 🖤
                </p>

                <span className="relative z-10 mt-4 inline-flex items-center gap-2 text-xs tracking-[0.22em] text-[#E2A8B4] uppercase">
                  <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap to break the wax seal</span>
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-2xl rounded-2xl border border-[#E6C982]/35 bg-gradient-to-b from-[#17131d] via-[#100d15] to-[#0b090f] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.9)] sm:p-12"
              >
                {/* Inner hairline stationery frame */}
                <div className="rounded-xl border border-[#E6C982]/18 p-5 sm:p-10">
                  <div className="flex items-center justify-between border-b border-[#E6C982]/15 pb-4">
                    <span className="text-xs tracking-[0.22em] text-[#E6C982]/80 uppercase">
                      For Syeda Faila Batool Kazmi
                    </span>
                    <button
                      type="button"
                      onClick={handleCloseEnvelope}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E6C982]/25 px-3 py-1 text-xs text-[#D8CFC2] transition-colors hover:border-[#E6C982]/55 hover:text-[#F7E4B2]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Fold Envelope</span>
                    </button>
                  </div>

                  <div className="mt-8 space-y-5 text-left">
                    {LETTER_PARAGRAPHS.map((paragraph, index) => {
                      const isGreeting = index === 0;
                      const isEighteen = index === 1;
                      const isClosing = index === LETTER_PARAGRAPHS.length - 1;
                      return (
                        <p
                          key={paragraph}
                          className={
                            isGreeting
                              ? 'font-handwritten text-3xl text-[#F7E4B2] sm:text-4xl'
                              : isEighteen
                                ? 'font-serif text-xl font-semibold tracking-wide text-[#E2A8B4] sm:text-2xl'
                                : isClosing
                                  ? 'pt-2 font-serif text-xl font-semibold text-[#F7E4B2] sm:text-2xl'
                                  : 'font-serif text-lg leading-relaxed text-[#EDE5D9] sm:text-xl'
                          }
                        >
                          {paragraph}
                        </p>
                      );
                    })}

                    <div className="pt-4 font-handwritten text-2xl leading-snug text-[#E2A8B4] sm:text-3xl">
                      <p>With endless love,</p>
                      <p className="text-[#F7E4B2]">Your Forever Best Friend. 🖤</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

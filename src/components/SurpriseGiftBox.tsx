import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { triggerCelebrationBurst } from './StarfieldCanvas';

interface SurpriseGiftBoxProps {
  onTriggerFinale: () => void;
}

export function SurpriseGiftBox({ onTriggerFinale }: SurpriseGiftBoxProps) {
  const [opened, setOpened] = useState(false);

  const handleOpenBox = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (opened) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    setOpened(true);
    audioEngine.playGiftUnbox();
    triggerCelebrationBurst('golden-explosion', cx, cy);
    window.setTimeout(() => {
      triggerCelebrationBurst('hearts-petals', cx, cy - 30);
    }, 280);
  };

  return (
    <section
      id="surprise-gift"
      className="relative overflow-hidden border-b border-[#E6C982]/12 bg-[#07060a] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-xs tracking-[0.26em] text-[#E6C982]/80 uppercase">
          A Promise Wrapped in Gold
        </p>
        <h2
          className="mt-3 font-serif text-3xl font-semibold text-[#F5EFE6] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Waitttt Bestiiiii... There&apos;s One More Surprise!
        </h2>

        {/* Interactive Black Gift Box with Glowing Golden Ribbon */}
        <div className="relative mt-14 flex flex-col items-center">
          {/* Bursting Golden Light behind open box */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,228,178,0.5)_0%,rgba(226,168,180,0.18)_45%,transparent_72%)] blur-2xl transition-all duration-700 ${
              opened ? 'scale-125 opacity-100' : 'scale-75 opacity-0'
            }`}
          />

          {/* Floating Butterflies & Hearts rising when opened */}
          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: -32 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 z-20 flex items-center gap-8"
              >
                <Heart className="h-5 w-5 fill-[#E2A8B4]/80 text-[#E2A8B4] animate-float-gentle" />
                <svg
                  viewBox="0 0 48 48"
                  className="h-9 w-9 text-[#F7E4B2] animate-wing-flutter"
                  fill="none"
                >
                  <path
                    d="M24 12C19 20 10 16 8 24C6 31 14 33 19 31C15 35 12 42 17 45C22 47 24 39 24 35C24 39 26 47 31 45C36 42 33 35 29 31C34 33 42 31 40 24C38 16 29 20 24 12Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="rgba(230,201,130,0.22)"
                  />
                </svg>
                <Heart
                  className="h-5 w-5 fill-[#E6C982]/80 text-[#E6C982] animate-float-gentle"
                  style={{ animationDelay: '0.6s' }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleOpenBox}
            aria-label={opened ? 'Gift box opened' : 'Click to untie ribbon and open gift box'}
            className="group relative flex h-56 w-56 cursor-pointer flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C982] sm:h-64 sm:w-64"
          >
            {/* Box Lid + Bow */}
            <motion.div
              animate={
                opened
                  ? { y: -42, rotate: -14, x: -16, opacity: 0.9 }
                  : { y: 0, rotate: 0, x: 0, opacity: 1 }
              }
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 flex w-full flex-col items-center"
            >
              {/* Sculpted Golden Ribbon Bow */}
              <motion.div
                animate={opened ? { scale: 0.65, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex items-end justify-center"
              >
                <div className="h-8 w-10 -mr-1.5 rounded-tl-full rounded-tr-full rounded-bl-full border-2 border-[#F7E4B2] bg-[#D4AF37]/25 shadow-[0_0_16px_rgba(212,175,55,0.45)] -rotate-12" />
                <div className="z-10 h-4 w-4 rounded-full border border-[#FFF4D6] bg-gradient-to-br from-[#F7E4B2] to-[#B68B29]" />
                <div className="h-8 w-10 -ml-1.5 rounded-tl-full rounded-tr-full rounded-br-full border-2 border-[#F7E4B2] bg-[#D4AF37]/25 shadow-[0_0_16px_rgba(212,175,55,0.45)] rotate-12" />
              </motion.div>

              {/* Lid */}
              <div className="relative h-10 w-52 rounded-lg border border-[#E6C982]/55 bg-gradient-to-b from-[#1e1924] to-[#0d0b11] shadow-[0_12px_30px_rgba(0,0,0,0.85)] sm:w-60">
                <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#b88f2d] via-[#f7e4b2] to-[#b88f2d] opacity-90" />
              </div>
            </motion.div>

            {/* Box Base */}
            <div className="relative z-10 h-36 w-48 overflow-hidden rounded-b-xl border border-t-0 border-[#E6C982]/40 bg-gradient-to-b from-[#131018] to-[#070609] shadow-[0_24px_60px_rgba(0,0,0,0.92)] sm:h-40 sm:w-56">
              {/* Vertical Golden Ribbon */}
              <motion.div
                animate={opened ? { opacity: 0.25, scaleY: 0.85 } : { opacity: 0.92, scaleY: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#b88f2d] via-[#f7e4b2] to-[#b88f2d]"
              />
              {/* Horizontal Golden Ribbon */}
              <motion.div
                animate={opened ? { opacity: 0.2, scaleX: 1.15 } : { opacity: 0.88, scaleX: 1 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#f7e4b2] via-[#d4af37] to-[#9b7520]"
              />
            </div>
          </button>

          {!opened && (
            <p className="mt-5 text-xs tracking-[0.22em] text-[#E6C982]/80 uppercase">
              Tap the gift box to untie the ribbon
            </p>
          )}
        </div>

        {/* Gift Reveal Promise + One Last Thing Button */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex max-w-2xl flex-col items-center space-y-8"
            >
              <div className="glass-obsidian rounded-2xl px-6 py-8 sm:px-10">
                <p className="font-serif text-xl leading-relaxed text-[#F7E4B2] sm:text-2xl">
                  Your gift is a promise that no matter how busy life gets, I will always cherish the
                  beautiful friendship we share.
                </p>
              </div>

              <button
                type="button"
                onClick={onTriggerFinale}
                className="gold-button-glow inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#F7E4B2]/65 bg-gradient-to-r from-[#261c0c] via-[#4c3815] to-[#261c0c] px-8 py-3.5 text-sm font-semibold tracking-[0.18em] text-[#F7E4B2] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E4B2]"
              >
                ONE LAST THING...
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

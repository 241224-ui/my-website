import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { COMPLIMENTS, REMINDER_CARDS } from '../data/birthdayContent';
import { audioEngine } from '../utils/audioEngine';

export function FunCorner() {
  const [complimentIdx, setComplimentIdx] = useState<number | null>(null);
  const [clickCount, setClickCount] = useState(0);

  const handleNextCompliment = () => {
    audioEngine.playComplimentChime();
    setClickCount((c) => c + 1);
    setComplimentIdx((prev) => {
      if (COMPLIMENTS.length <= 1) return 0;
      let next = Math.floor(Math.random() * COMPLIMENTS.length);
      if (next === prev) {
        next = (next + 1) % COMPLIMENTS.length;
      }
      return next;
    });
  };

  return (
    <section
      id="fun-corner"
      className="relative border-b border-[#E6C982]/12 bg-[#050507] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.26em] text-[#E6C982]/80 uppercase">
            The Fun Corner
          </p>
          <h2
            className="mt-3 font-serif text-3xl font-semibold text-[#F5EFE6] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Things We Need to Remind You About!
          </h2>
        </div>

        {/* 6 Animated Reminder Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REMINDER_CARDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="glass-obsidian flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 hover:border-[#E6C982]/40"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-serif text-sm tracking-[0.2em] tabular-nums ${
                    card.accent === 'gold' ? 'text-[#E6C982]' : 'text-[#E2A8B4]'
                  }`}
                >
                  0{card.id}.
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px w-10 ${
                    card.accent === 'gold' ? 'bg-[#E6C982]/35' : 'bg-[#E2A8B4]/35'
                  }`}
                />
              </div>

              <p className="mt-5 font-serif text-xl font-medium leading-snug text-[#F5EFE6] sm:text-2xl">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Random Compliment Reveal */}
        <div className="mt-14 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleNextCompliment}
            className="gold-button-glow inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#F7E4B2]/55 bg-gradient-to-r from-[#231b0e] via-[#3c2d12] to-[#231b0e] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7E4B2] uppercase transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7E4B2] sm:px-9 sm:text-sm"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>CLICK FOR A RANDOM COMPLIMENT</span>
          </button>

          <div className="mt-6 min-h-[96px] w-full max-w-xl">
            <AnimatePresence mode="wait">
              {complimentIdx !== null && (
                <motion.div
                  key={clickCount}
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-obsidian rounded-2xl px-6 py-5"
                >
                  <p className="font-serif text-xl italic leading-relaxed text-[#F7E4B2] sm:text-2xl">
                    “{COMPLIMENTS[complimentIdx]}”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

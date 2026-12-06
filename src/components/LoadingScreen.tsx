import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.7, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] px-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative flex h-20 w-20 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-[#D4AF37]/30 border-t-[#F7E4B2]"
          />
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 text-[#E6C982]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 6C20 14 10 10 8 18C6 25 14 27 19 25C15 29 12 36 17 40C22 43 24 34 24 30C24 34 26 43 31 40C36 36 33 29 29 25C34 27 42 25 40 18C38 10 28 14 24 6Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="space-y-2">
          <p className="font-serif text-2xl tracking-wide text-[#F5EFE6] sm:text-3xl">
            Preparing a little world for Faila
          </p>
          <p className="text-xs tracking-[0.22em] text-[#E6C982]/70 uppercase">
            Eighteen Years of Grace
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { StarfieldCanvas, triggerCelebrationBurst } from './components/StarfieldCanvas';
import { OpeningMystery } from './components/OpeningMystery';
import { TopBar } from './components/TopBar';
import { BirthdayRevealHero } from './components/BirthdayRevealHero';
import { FriendshipChapter } from './components/FriendshipChapter';
import { AppreciationLetter } from './components/AppreciationLetter';
import { PhotoGallery } from './components/PhotoGallery';
import { FunCorner } from './components/FunCorner';
import { SurpriseGiftBox } from './components/SurpriseGiftBox';
import { GrandFinale } from './components/GrandFinale';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [enteredWorld, setEnteredWorld] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [finaleActive, setFinaleActive] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);

  const handleToggleMusic = useCallback(() => {
    setMusicMuted((prev) => {
      const next = !prev;
      audioEngine.setMusicMuted(next);
      return next;
    });
  }, []);

  const handleToggleSfx = useCallback(() => {
    setSfxMuted((prev) => {
      const next = !prev;
      audioEngine.setSfxMuted(next);
      return next;
    });
  }, []);

  const handleTriggerFinale = useCallback(() => {
    setFinaleActive(true);
    const finaleEl = document.getElementById('grand-finale');
    finaleEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      triggerCelebrationBurst('finale');
      audioEngine.playCelebrationFanfare();
    }, 450);
  }, []);

  const handleReplay = useCallback(() => {
    setFinaleActive(false);
    setEnteredWorld(false);
    setSessionKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F5EFE6]">
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}

      <StarfieldCanvas intenseFinale={enteredWorld && finaleActive} />

      <AnimatePresence mode="wait">
        {!enteredWorld ? (
          <OpeningMystery
            key={`opening-${sessionKey}`}
            musicMuted={musicMuted}
            onToggleMusic={handleToggleMusic}
            onEnterExperience={() => {
              setEnteredWorld(true);
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
          />
        ) : (
          <motion.div
            key={`world-${sessionKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex min-h-screen flex-col"
          >
            <TopBar
              musicMuted={musicMuted}
              sfxMuted={sfxMuted}
              onToggleMusic={handleToggleMusic}
              onToggleSfx={handleToggleSfx}
            />

            <main className="flex-1">
              <BirthdayRevealHero />
              <FriendshipChapter />
              <AppreciationLetter />
              <PhotoGallery />
              <FunCorner />
              <SurpriseGiftBox onTriggerFinale={handleTriggerFinale} />
              <GrandFinale
                finaleActive={finaleActive}
                onActivateFinale={() => setFinaleActive(true)}
                onReplay={handleReplay}
              />
            </main>

            <footer className="border-t border-[#E6C982]/12 bg-[#030304] px-4 py-8 text-center">
              <p className="font-serif text-sm tracking-wide text-[#BFB6A8]">
                A Little World Made for Syeda Faila Batool Kazmi · 18th Birthday Edition
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

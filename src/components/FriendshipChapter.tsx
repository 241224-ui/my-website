import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import { TIMELINE_STAGES } from '../data/birthdayContent';
import { TimelineStage } from '../types';
import { compressImageFile, loadStoredRecord, saveStoredRecord } from '../utils/imageStorage';

const STORAGE_KEY = 'faila_timeline_photos_v1';

function StageIllustration({ type }: { type: TimelineStage['illustration'] }) {
  if (type === 'stars') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#E6C982]" fill="none" aria-hidden="true">
        <path
          d="M22 12L24.2 19.8L32 22L24.2 24.2L22 32L19.8 24.2L12 22L19.8 19.8L22 12Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M44 30L45.4 34.6L50 36L45.4 37.4L44 42L42.6 37.4L38 36L42.6 34.6L44 30Z"
          stroke="#E2A8B4"
          strokeWidth="1.3"
        />
        <path d="M25 25L41 34" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.65" />
      </svg>
    );
  }
  if (type === 'sparkles') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#E2A8B4]" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="14" stroke="#E6C982" strokeWidth="1.1" strokeDasharray="3 4" />
        <path
          d="M32 14V22M32 42V50M14 32H22M42 32H50"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="4" fill="#E6C982" opacity="0.85" />
      </svg>
    );
  }
  if (type === 'rose') {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#E2A8B4]" fill="none" aria-hidden="true">
        <path
          d="M32 48V28M32 38C25 38 22 34 22 30C27 30 30 33 32 38ZM32 35C38 35 42 31 42 27C37 27 34 30 32 35Z"
          stroke="#E6C982"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M32 28C26 28 23 22 27 17C30 14 34 14 37 17C41 22 38 28 32 28Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M29 21C31 19 33 19 35 21" stroke="#F7E4B2" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 text-[#E6C982]" fill="none" aria-hidden="true">
      <path
        d="M32 20C27 28 17 24 15 32C13 38 20 40 26 38C22 42 19 49 24 52C29 54 32 46 32 42C32 46 35 54 40 52C45 49 42 42 38 38C44 40 51 38 49 32C47 24 37 28 32 20Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="14" r="2" fill="#E2A8B4" />
    </svg>
  );
}

export function FriendshipChapter() {
  const [stagePhotos, setStagePhotos] = useState<Record<string, string>>(() =>
    loadStoredRecord<Record<string, string>>(STORAGE_KEY, {})
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activeStageRef = useRef<string | null>(null);

  const handleSelectPhoto = (stageId: string) => {
    activeStageRef.current = stageId;
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetStage = activeStageRef.current;
    e.target.value = '';
    if (!file || !targetStage) return;

    try {
      const dataUrl = await compressImageFile(file, 900);
      setStagePhotos((prev) => {
        const next = { ...prev, [targetStage]: dataUrl };
        saveStoredRecord(STORAGE_KEY, next);
        return next;
      });
    } catch {
      // Ignore invalid files gracefully
    }
  };

  const handleResetPhoto = (stageId: string) => {
    setStagePhotos((prev) => {
      const next = { ...prev };
      delete next[stageId];
      saveStoredRecord(STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <section
      id="friendship-chapter"
      className="relative border-b border-[#E6C982]/12 bg-[#07060a] px-4 py-20 sm:px-6 sm:py-28"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-5xl">
        {/* Emotional Narrative Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs tracking-[0.26em] text-[#E6C982]/80 uppercase">
            The Friendship Chapter
          </p>
          <h2
            className="mt-3 font-serif text-3xl font-semibold tracking-wide text-[#F5EFE6] sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Some friendships are written in the stars...
          </h2>

          <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-[#D8CFC2] sm:text-xl">
            <p>
              From unforgettable laughs to every milestone shared together, some people become more
              than just friends. They become a part of your story.
            </p>
            <p className="font-handwritten text-2xl text-[#E2A8B4] sm:text-3xl">
              And Bestiiiii, you are one of those people.
            </p>
            <p>
              Life changes, years pass, and everything around us grows different, but having a
              person like you in my life will always be something special.
            </p>
          </div>
        </motion.div>

        {/* Animated Timeline */}
        <div className="relative mt-16 sm:mt-20">
          {/* Vertical Spine on desktop & mobile */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/40 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {TIMELINE_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              const uploadedSrc = stagePhotos[stage.id];

              return (
                <motion.article
                  key={stage.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Star Node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#F7E4B2]/70 bg-[#07060a] shadow-[0_0_16px_rgba(212,175,55,0.5)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#E6C982]" />
                  </div>

                  {/* Narrative Card */}
                  <div
                    className={`glass-obsidian rounded-2xl p-6 sm:p-8 ${
                      isEven ? 'md:order-1 md:text-right' : 'md:order-2 md:text-left'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-4 ${
                        isEven ? 'md:flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <div className="animate-float-gentle shrink-0 rounded-xl border border-[#E6C982]/20 bg-[#120f18] p-2.5">
                        <StageIllustration type={stage.illustration} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs tracking-[0.2em] text-[#E6C982]/80 uppercase">
                          {stage.chapter}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                          {stage.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#CFC6B8] sm:text-base">
                      {stage.subtitle}
                    </p>
                  </div>

                  {/* Editable Placeholder Photo Frame */}
                  <div className={isEven ? 'md:order-2' : 'md:order-1'}>
                    <div className="group relative overflow-hidden rounded-2xl border border-[#E6C982]/22 bg-[#0d0b12] p-3">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-dashed border-[#E6C982]/25 bg-[radial-gradient(circle_at_center,rgba(226,168,180,0.08)_0%,rgba(12,10,16,0.95)_75%)]">
                        {uploadedSrc ? (
                          <>
                            <img
                              src={uploadedSrc}
                              alt={`${stage.title} memory`}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3">
                              <button
                                type="button"
                                onClick={() => handleSelectPhoto(stage.id)}
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E6C982]/40 bg-black/60 px-3 py-1 text-xs font-medium text-[#F7E4B2] backdrop-blur-sm transition-colors hover:bg-[#E6C982]/20"
                              >
                                <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Replace</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleResetPhoto(stage.id)}
                                aria-label={`Clear photo for ${stage.title}`}
                                className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs text-[#D8CFC2] backdrop-blur-sm transition-colors hover:text-white"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Clear</span>
                              </button>
                            </div>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSelectPhoto(stage.id)}
                            className="flex h-full w-full flex-col items-center justify-center gap-3 p-5 text-center transition-colors hover:bg-[#E6C982]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982]"
                          >
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6C982]/35 bg-[#191521] text-[#E6C982]">
                              <ImagePlus className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div className="space-y-1">
                              <p className="font-serif text-lg text-[#F5EFE6]">
                                {stage.title} Frame
                              </p>
                              <p className="text-xs text-[#B8AFA2]">{stage.framePrompt}</p>
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

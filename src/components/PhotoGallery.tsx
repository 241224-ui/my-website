import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  ImagePlus,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { INITIAL_GALLERY_PHOTOS } from '../data/birthdayContent';
import { GalleryPhoto } from '../types';
import { compressImageFile, loadStoredRecord, saveStoredRecord } from '../utils/imageStorage';

const GALLERY_STORAGE_KEY = 'faila_gallery_photos_v1';

const FLOATING_HEARTS = [
  { left: '8%', delay: 0, duration: 7.5, size: 14 },
  { left: '22%', delay: 1.8, duration: 9, size: 11 },
  { left: '46%', delay: 0.9, duration: 8.2, size: 16 },
  { left: '68%', delay: 2.4, duration: 7.8, size: 12 },
  { left: '88%', delay: 1.2, duration: 8.6, size: 15 },
];

export function PhotoGallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(() => {
    const stored = loadStoredRecord<GalleryPhoto[]>(GALLERY_STORAGE_KEY, INITIAL_GALLERY_PHOTOS);
    return INITIAL_GALLERY_PHOTOS.map((initial) => {
      const match = stored.find((item) => item.id === initial.id);
      return match ? { ...initial, caption: match.caption, imageDataUrl: match.imageDataUrl } : initial;
    });
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [slideshowIndex, setSlideshowIndex] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [editingCaption, setEditingCaption] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetIdRef = useRef<string | null>(null);

  useEffect(() => {
    saveStoredRecord(GALLERY_STORAGE_KEY, photos);
  }, [photos]);

  // Keyboard navigation for lightbox & slideshow
  useEffect(() => {
    if (lightboxIndex === null && !slideshowOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setSlideshowOpen(false);
        setEditingCaption(false);
      } else if (e.key === 'ArrowRight') {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
        } else if (slideshowOpen) {
          setSlideshowIndex((prev) => (prev + 1) % photos.length);
        }
      } else if (e.key === 'ArrowLeft') {
        if (lightboxIndex !== null) {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev - 1 + photos.length) % photos.length
          );
        } else if (slideshowOpen) {
          setSlideshowIndex((prev) => (prev - 1 + photos.length) % photos.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, slideshowOpen, photos.length]);

  // Auto-advance slideshow
  useEffect(() => {
    if (!slideshowOpen || !slideshowPlaying) return;
    const timer = window.setInterval(() => {
      setSlideshowIndex((prev) => (prev + 1) % photos.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [slideshowOpen, slideshowPlaying, photos.length]);

  const triggerUpload = (photoId: string) => {
    uploadTargetIdRef.current = photoId;
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = uploadTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId) return;

    try {
      const dataUrl = await compressImageFile(file, 1100);
      setPhotos((prev) =>
        prev.map((item) => (item.id === targetId ? { ...item, imageDataUrl: dataUrl } : item))
      );
    } catch {
      // Ignore unreadable files gracefully
    }
  };

  const handleClearPhoto = (photoId: string) => {
    setPhotos((prev) =>
      prev.map((item) => (item.id === photoId ? { ...item, imageDataUrl: null } : item))
    );
  };

  const handleCaptionChange = (photoId: string, caption: string) => {
    setPhotos((prev) =>
      prev.map((item) => (item.id === photoId ? { ...item, caption } : item))
    );
  };

  const uploadedCount = photos.filter((p) => Boolean(p.imageDataUrl)).length;

  return (
    <section
      id="photo-gallery"
      className="relative overflow-hidden border-b border-[#E6C982]/12 bg-[#07060a] px-4 py-20 sm:px-6 sm:py-28"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />

      {/* Subtle Floating Golden Hearts Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_HEARTS.map((heart, idx) => (
          <motion.div
            key={idx}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '-15%', opacity: [0, 0.45, 0.45, 0] }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ left: heart.left }}
            className="absolute text-[#E6C982]/40"
          >
            <Heart
              style={{ width: heart.size, height: heart.size }}
              className="fill-[#E6C982]/25"
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-20 mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-xs tracking-[0.26em] text-[#E6C982]/80 uppercase">
              The Photo Gallery · {uploadedCount} of {photos.length} Photos Added
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5EFE6] sm:text-5xl">
              Little Moments, Forever Memories
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#BFB6A8]">
              Click any frame to add your own favorite pictures together, edit captions, or launch
              the cinematic slideshow.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSlideshowIndex(0);
                setSlideshowPlaying(true);
                setSlideshowOpen(true);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6C982]/50 bg-[#1a150c] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F7E4B2] uppercase transition-colors hover:bg-[#2a2112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982]"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Cinematic Slideshow</span>
            </button>
          </div>
        </div>

        {/* 8-Slot Luxury Photo Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <motion.article
              key={photo.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
              className="glass-obsidian group flex flex-col overflow-hidden rounded-2xl p-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E6C982]/22 bg-[#0c0a10]">
                {photo.imageDataUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCaption(false);
                        setLightboxIndex(index);
                      }}
                      aria-label={`Expand ${photo.label}: ${photo.caption}`}
                      className="h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982]"
                    >
                      <img
                        src={photo.imageDataUrl}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-95">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCaption(false);
                          setLightboxIndex(index);
                        }}
                        aria-label={`Open ${photo.label} in lightbox`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C982]/40 bg-black/70 text-[#F7E4B2] backdrop-blur-sm transition-colors hover:bg-[#E6C982]/25"
                      >
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between bg-[radial-gradient(circle_at_top,rgba(230,201,130,0.09)_0%,rgba(11,9,15,0.98)_75%)] p-5 text-center">
                    <div className="flex w-full items-center justify-between text-[11px] tracking-[0.2em] text-[#E6C982]/70 uppercase">
                      <span>{photo.label}</span>
                      <Heart className="h-3.5 w-3.5 text-[#E2A8B4]/75" aria-hidden="true" />
                    </div>

                    <button
                      type="button"
                      onClick={() => triggerUpload(photo.id)}
                      className="flex flex-col items-center gap-3 rounded-xl px-3 py-4 transition-colors hover:bg-[#E6C982]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982]"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6C982]/35 bg-[#17131d] text-[#E6C982]">
                        <ImagePlus className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs leading-relaxed text-[#CFC6B8]">
                        {photo.prompt}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingCaption(false);
                        setLightboxIndex(index);
                      }}
                      className="text-[11px] tracking-[0.18em] text-[#E2A8B4]/80 uppercase transition-colors hover:text-[#F7E4B2]"
                    >
                      Preview Frame
                    </button>
                  </div>
                )}
              </div>

              {/* Caption & Quick Controls */}
              <div className="mt-3 flex items-center justify-between gap-2 px-1 pb-1">
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-medium text-[#F5EFE6]">
                    {photo.caption}
                  </p>
                  <p className="text-[11px] tracking-[0.16em] text-[#9D9488] uppercase">
                    {photo.label}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => triggerUpload(photo.id)}
                    aria-label={photo.imageDataUrl ? `Replace ${photo.label}` : `Upload ${photo.label}`}
                    title={photo.imageDataUrl ? 'Replace photo' : 'Upload photo'}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6C982]/25 text-[#E6C982] transition-colors hover:border-[#E6C982]/60 hover:bg-[#E6C982]/10"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {photo.imageDataUrl && (
                    <button
                      type="button"
                      onClick={() => handleClearPhoto(photo.id)}
                      aria-label={`Remove photo from ${photo.label}`}
                      title="Remove photo"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#A59D92] transition-colors hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={photos[lightboxIndex].label}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => {
                setLightboxIndex(null);
                setEditingCaption(false);
              }}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C982]/35 bg-[#121017] text-[#F7E4B2] transition-colors hover:bg-[#231d2b] sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + photos.length) % photos.length
                )
              }
              aria-label="Previous memory"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C982]/30 bg-black/70 text-[#F7E4B2] hover:bg-[#E6C982]/20 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
              }
              aria-label="Next memory"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C982]/30 bg-black/70 text-[#F7E4B2] hover:bg-[#E6C982]/20 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={photos[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-obsidian flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl p-4 sm:p-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6C982]/25 bg-[#09080c]">
                {photos[lightboxIndex].imageDataUrl ? (
                  <img
                    src={photos[lightboxIndex].imageDataUrl as string}
                    alt={photos[lightboxIndex].caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
                    <Heart className="h-10 w-10 text-[#E2A8B4]" aria-hidden="true" />
                    <p className="font-serif text-2xl text-[#F5EFE6]">
                      {photos[lightboxIndex].label}
                    </p>
                    <p className="max-w-sm text-sm text-[#BFB6A8]">
                      {photos[lightboxIndex].prompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => triggerUpload(photos[lightboxIndex].id)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#E6C982]/50 bg-[#231b0e] px-5 py-2 text-xs font-semibold tracking-wider text-[#F7E4B2] uppercase hover:bg-[#382a13]"
                    >
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Choose Photo</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs tracking-[0.2em] text-[#E6C982]/75 uppercase">
                    {photos[lightboxIndex].label} · {lightboxIndex + 1} / {photos.length}
                  </p>
                  {editingCaption ? (
                    <input
                      type="text"
                      value={photos[lightboxIndex].caption}
                      onChange={(e) =>
                        handleCaptionChange(photos[lightboxIndex].id, e.target.value)
                      }
                      onBlur={() => setEditingCaption(false)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') setEditingCaption(false);
                      }}
                      autoFocus
                      className="mt-1 w-full rounded-lg border border-[#E6C982]/40 bg-black/60 px-3 py-1.5 font-serif text-lg text-[#F5EFE6] focus:outline-none"
                    />
                  ) : (
                    <p className="mt-1 font-serif text-xl text-[#F5EFE6]">
                      {photos[lightboxIndex].caption}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingCaption((v) => !v)}
                    className="min-h-[38px] rounded-full border border-white/20 px-4 py-1.5 text-xs text-[#D8CFC2] hover:border-[#E6C982]/50 hover:text-[#F7E4B2]"
                  >
                    {editingCaption ? 'Save Caption' : 'Edit Caption'}
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerUpload(photos[lightboxIndex].id)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E6C982]/45 bg-[#231b0e] px-4 py-1.5 text-xs font-medium text-[#F7E4B2] hover:bg-[#382a13]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{photos[lightboxIndex].imageDataUrl ? 'Replace' : 'Add Photo'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Slideshow Modal */}
      <AnimatePresence>
        {slideshowOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Cinematic memories slideshow"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040306]/96 p-4 backdrop-blur-lg"
          >
            <div className="flex w-full max-w-3xl items-center justify-between pb-4">
              <p className="text-xs tracking-[0.24em] text-[#E6C982] uppercase">
                Cinematic Slideshow · {slideshowIndex + 1} / {photos.length}
              </p>
              <button
                type="button"
                onClick={() => setSlideshowOpen(false)}
                aria-label="Close slideshow"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6C982]/35 bg-[#121017] text-[#F7E4B2] hover:bg-[#241e2d]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#E6C982]/30 bg-[#0b090f] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.95)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#07060a]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={photos[slideshowIndex].id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {photos[slideshowIndex].imageDataUrl ? (
                      <img
                        src={photos[slideshowIndex].imageDataUrl as string}
                        alt={photos[slideshowIndex].caption}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(230,201,130,0.12)_0%,rgba(7,6,10,0.98)_75%)] p-8 text-center">
                        <Heart className="h-10 w-10 text-[#E2A8B4]" aria-hidden="true" />
                        <p className="font-serif text-3xl text-[#F7E4B2]">
                          {photos[slideshowIndex].label}
                        </p>
                        <p className="max-w-md font-serif text-lg italic text-[#D8CFC2]">
                          {photos[slideshowIndex].caption}
                        </p>
                        <p className="text-xs text-[#9D9488]">{photos[slideshowIndex].prompt}</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5">
                  <p className="font-serif text-2xl text-[#F5EFE6]">
                    {photos[slideshowIndex].caption}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSlideshowIndex((prev) => (prev - 1 + photos.length) % photos.length)
                }
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C982]/30 text-[#F7E4B2] hover:bg-[#E6C982]/15"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSlideshowPlaying((p) => !p)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6C982]/45 bg-[#231b0e] px-6 py-2 text-xs font-semibold tracking-wider text-[#F7E4B2] uppercase hover:bg-[#382a13]"
              >
                {slideshowPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setSlideshowIndex((prev) => (prev + 1) % photos.length)}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6C982]/30 text-[#F7E4B2] hover:bg-[#E6C982]/15"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

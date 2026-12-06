import { GalleryPhoto, ReminderCard, TimelineStage } from '../types';

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'beginning',
    chapter: 'Chapter I',
    title: 'The Beginning',
    subtitle: 'When our friendship started.',
    illustration: 'stars',
    framePrompt: 'Add a favorite photo or first memory frame',
  },
  {
    id: 'crazy-days',
    chapter: 'Chapter II',
    title: 'The Crazy Days',
    subtitle: 'All the laughter and silly moments.',
    illustration: 'sparkles',
    framePrompt: 'Add a favorite candid or funny moment',
  },
  {
    id: 'growing-together',
    chapter: 'Chapter III',
    title: 'Growing Together',
    subtitle: 'Stepping into a brand new chapter side by side.',
    illustration: 'rose',
    framePrompt: 'Add a snapshot from your favorite moments together',
  },
  {
    id: 'forever-besties',
    chapter: 'Chapter IV',
    title: 'Forever Besties',
    subtitle: 'A friendship worth keeping forever.',
    illustration: 'butterflies',
    framePrompt: 'Add your newest 18th birthday memory',
  },
];

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'memory-1',
    label: 'Memory I',
    prompt: 'Tap to add a favorite snapshot together',
    caption: 'Where our story first began',
    imageDataUrl: null,
  },
  {
    id: 'memory-2',
    label: 'Memory II',
    prompt: 'Tap to add a picture full of laughter',
    caption: 'Endless inside jokes & giggles',
    imageDataUrl: null,
  },
  {
    id: 'memory-3',
    label: 'Memory III',
    prompt: 'Tap to add a candid golden-hour photo',
    caption: 'Golden light, warm hearts',
    imageDataUrl: null,
  },
  {
    id: 'memory-4',
    label: 'Memory IV',
    prompt: 'Tap to add a silly selfie together',
    caption: 'Unfiltered & unforgettable',
    imageDataUrl: null,
  },
  {
    id: 'memory-5',
    label: 'Memory V',
    prompt: 'Tap to add a celebration or festive picture',
    caption: 'Dressed up & shining bright',
    imageDataUrl: null,
  },
  {
    id: 'memory-6',
    label: 'Memory VI',
    prompt: 'Tap to add a cozy hangout moment',
    caption: 'Little talks that meant everything',
    imageDataUrl: null,
  },
  {
    id: 'memory-7',
    label: 'Memory VII',
    prompt: 'Tap to add a milestone snapshot',
    caption: 'Growing wiser, staying true',
    imageDataUrl: null,
  },
  {
    id: 'memory-8',
    label: 'Memory VIII',
    prompt: 'Tap to add an 18th birthday portrait',
    caption: 'Here is to eighteen & forever',
    imageDataUrl: null,
  },
];

export const REMINDER_CARDS: ReminderCard[] = [
  { id: 1, text: "You're officially 18! 👑", accent: 'gold' },
  { id: 2, text: 'Never stop smiling.', accent: 'rose' },
  { id: 3, text: 'Never underestimate how special you are.', accent: 'gold' },
  { id: 4, text: 'Keep being your adorable, kind-hearted self.', accent: 'rose' },
  { id: 5, text: 'Your happiness matters.', accent: 'gold' },
  { id: 6, text: "You're stuck with me forever. 😂", accent: 'rose' },
];

export const COMPLIMENTS: string[] = [
  'Your kindness makes everyone around you feel safe, heard, and genuinely valued.',
  'Eighteen looks effortlessly radiant on you — never dim that gentle glow, Bestiiiii.',
  'You have one of the purest, warmest hearts anyone could ever wish to know.',
  'Even on ordinary days, your laugh turns the whole room brighter.',
  'Plot twist: no matter how grown-up 18 sounds, you are still my forever favorite human to annoy.',
  'Your grace, empathy, and quiet strength are genuinely inspiring.',
  'You deserve friendships as loyal, thoughtful, and soft-hearted as the one you give.',
  'Reminder: you are rare, cherished, and completely irreplaceable.',
  'May your 18th year bring you adventures as beautiful as your soul.',
  'Honestly, having you as my best friend is one of life’s sweetest blessings.',
  'Never forget how effortlessly cute and lovable your genuine nature is.',
  'You carry beauty not just in your smile, but in the way you treat people.',
  'Bestiiiii privilege level: unlocked for life — no cancellations allowed.',
  'May every silent prayer and big dream in your heart unfold gently for you.',
];

export const LETTER_PARAGRAPHS: string[] = [
  'My dearest Bestiiiii,',
  'EIGHTEEN! Can you believe it? 🥹',
  'From endless dreams and unforgettable laughs to stepping into a whole new chapter of life, time really flies.',
  'I just want you to know how special you are. Your cute nature, your kindness, and the beautiful heart you carry make you someone truly worth appreciating.',
  'I hope this new chapter brings you endless happiness, success, confidence, adventures and all the beautiful things your heart wishes for.',
  'Never let the world change that beautiful soul of yours.',
  'Thank you for being such a cherished part of my life. I hope we keep making memories, laughing over the silliest things and annoying each other for many more years.',
  "No matter how old we get, you'll always be my Bestiiiii.",
  'Happy 18th Birthday, my girl!',
];

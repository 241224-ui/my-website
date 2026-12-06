export interface GalleryPhoto {
  id: string;
  label: string;
  prompt: string;
  caption: string;
  imageDataUrl: string | null;
}

export interface TimelineStage {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  illustration: 'stars' | 'sparkles' | 'rose' | 'butterflies';
  framePrompt: string;
}

export interface ReminderCard {
  id: number;
  text: string;
  accent: 'gold' | 'rose';
}

export type BurstKind = 'golden-explosion' | 'fireworks' | 'confetti' | 'hearts-petals' | 'finale';

export interface CelebrationBurstDetail {
  kind: BurstKind;
  x?: number;
  y?: number;
}

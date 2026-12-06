import { Volume2, VolumeX, Sparkles } from 'lucide-react';

interface TopBarProps {
  musicMuted: boolean;
  sfxMuted: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
}

export function TopBar({
  musicMuted,
  sfxMuted,
  onToggleMusic,
  onToggleSfx,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6C982]/12 bg-[#050507]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        <a
          href="#birthday-reveal"
          className="font-serif text-lg font-semibold tracking-wide text-[#F7E4B2] whitespace-nowrap shrink-0 sm:text-xl"
        >
          For Faila
        </a>

        <nav
          aria-label="Birthday sections"
          className="hidden items-center gap-6 text-sm text-[#D6CEC2] md:flex"
        >
          <a
            href="#birthday-reveal"
            className="transition-colors duration-200 hover:text-[#F7E4B2] whitespace-nowrap shrink-0"
          >
            Wish
          </a>
          <a
            href="#friendship-chapter"
            className="transition-colors duration-200 hover:text-[#F7E4B2] whitespace-nowrap shrink-0"
          >
            Story
          </a>
          <a
            href="#appreciation-letter"
            className="transition-colors duration-200 hover:text-[#F7E4B2] whitespace-nowrap shrink-0"
          >
            Letter
          </a>
          <a
            href="#photo-gallery"
            className="transition-colors duration-200 hover:text-[#F7E4B2] whitespace-nowrap shrink-0"
          >
            Gallery
          </a>
          <a
            href="#grand-finale"
            className="transition-colors duration-200 hover:text-[#F7E4B2] whitespace-nowrap shrink-0"
          >
            Finale
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={sfxMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982] ${
              sfxMuted
                ? 'border-white/15 bg-white/5 text-[#A59D92]'
                : 'border-[#E6C982]/30 bg-[#E6C982]/10 text-[#E6C982]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{sfxMuted ? 'SFX Off' : 'SFX On'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicMuted ? 'Unmute background music' : 'Mute background music'}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C982] ${
              musicMuted
                ? 'border-white/15 bg-white/5 text-[#D6CEC2] hover:border-[#E6C982]/40'
                : 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#F7E4B2] hover:bg-[#D4AF37]/25'
            }`}
          >
            {musicMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{musicMuted ? 'Unmute Music' : 'Music On'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

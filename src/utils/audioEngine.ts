// Pure Web Audio API synthesizer for warm ambient music & delicate celebratory SFX.
// Starts strictly after explicit user interaction and cleans up cleanly.

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicLoopTimer: number | null = null;
  private stepIndex = 0;

  private isMusicPlaying = false;
  private musicMuted = false;
  private sfxMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicMuted ? 0 : 0.28;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxMuted ? 0 : 0.42;
      this.sfxGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    delayOffset: number,
    volume: number,
    type: OscillatorType,
    destination: GainNode | null,
    cutoffHz = 1800
  ) {
    const ctx = this.ctx;
    if (!ctx || !destination) return;

    const now = ctx.currentTime + delayOffset;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // Dreamy Dmaj9 -> Bm7 -> Gmaj7 -> A6 warm felt-piano/music-box progression
  private scheduleMusicBar() {
    if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;

    // Frequencies in Hz (warm registers)
    const chords: number[][] = [
      [146.83, 220.0, 277.18, 329.63, 369.99], // Dmaj9
      [123.47, 185.0, 220.0, 293.66, 369.99],  // Bm7
      [98.0, 196.0, 246.94, 293.66, 369.99],   // Gmaj7
      [110.0, 164.81, 220.0, 277.18, 329.63],  // A6
    ];

    const melodyPools: number[][] = [
      [587.33, 659.25, 739.99, 880.0],
      [493.88, 587.33, 739.99, 659.25],
      [493.88, 587.33, 739.99, 987.77],
      [554.37, 659.25, 880.0, 739.99],
    ];

    const chordIdx = this.stepIndex % chords.length;
    const chord = chords[chordIdx];
    const melody = melodyPools[chordIdx];

    // Warm soft pad base
    chord.slice(0, 3).forEach((freq, i) => {
      this.playTone(freq, 3.6, i * 0.08, 0.075, 'sine', this.musicGain, 900);
    });

    // Gentle arpeggiated music-box notes
    [0, 0.65, 1.3, 1.95, 2.6].forEach((offset, idx) => {
      const note = idx % 2 === 0 ? chord[(idx + 2) % chord.length] * 2 : melody[idx % melody.length];
      this.playTone(note, 1.9, offset, 0.055, 'triangle', this.musicGain, 1500);
    });

    this.stepIndex += 1;
  }

  public startMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.scheduleMusicBar();

    this.musicLoopTimer = window.setInterval(() => {
      this.scheduleMusicBar();
    }, 3400);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicLoopTimer !== null) {
      window.clearInterval(this.musicLoopTimer);
      this.musicLoopTimer = null;
    }
  }

  public setMusicMuted(muted: boolean) {
    this.musicMuted = muted;
    const ctx = this.ensureContext();
    if (ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(muted ? 0 : 0.28, ctx.currentTime, 0.08);
    }
    if (!muted && !this.isMusicPlaying) {
      this.startMusic();
    }
  }

  public setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
    const ctx = this.ensureContext();
    if (ctx && this.sfxGain) {
      this.sfxGain.gain.setTargetAtTime(muted ? 0 : 0.42, ctx.currentTime, 0.05);
    }
  }

  public isMusicMutedState() {
    return this.musicMuted;
  }

  public isSfxMutedState() {
    return this.sfxMuted;
  }

  public playSparkleBurst() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.9, i * 0.065, 0.14 - i * 0.012, 'sine', this.sfxGain, 3200);
    });
  }

  public playCandleLight(candleIndex: number) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const scale = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
    const freq = scale[candleIndex % scale.length];
    this.playTone(freq, 0.45, 0, 0.07, 'sine', this.sfxGain, 2400);
  }

  public playCelebrationFanfare() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    const arp = [293.66, 440.0, 587.33, 739.99, 880.0, 1174.66, 1479.98];
    arp.forEach((freq, i) => {
      this.playTone(freq, 1.4, i * 0.075, 0.15, 'triangle', this.sfxGain, 2800);
    });

    // Subtle soft celebratory firework shimmer pops
    [0.45, 0.9, 1.4].forEach((offset) => {
      this.playSoftPop(offset);
    });
  }

  private playSoftPop(delayOffset: number) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxGain || this.sfxMuted) return;

    const now = ctx.currentTime + delayOffset;
    const bufferSize = ctx.sampleRate * 0.18;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.8, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    noise.start(now);
  }

  public playPaperRustle() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.playTone(440, 0.6, 0, 0.08, 'sine', this.sfxGain, 1200);
    this.playTone(554.37, 0.8, 0.1, 0.08, 'sine', this.sfxGain, 1400);
  }

  public playGiftUnbox() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const notes = [369.99, 440.0, 587.33, 739.99, 880.0, 1174.66];
    notes.forEach((f, idx) => {
      this.playTone(f, 1.2, idx * 0.09, 0.12, 'sine', this.sfxGain, 2600);
    });
  }

  public playComplimentChime() {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.playTone(659.25, 0.5, 0, 0.1, 'triangle', this.sfxGain, 2500);
    this.playTone(880.0, 0.7, 0.08, 0.11, 'sine', this.sfxGain, 2600);
  }
}

export const audioEngine = new BirthdayAudioEngine();

import { ASSETS } from '../data/weddingData';

export type MusicPreset = 'tanpura-flute' | 'piano-romance' | 'temple-chimes' | 'silent';

/**
 * Reliable looping MP3 background audio controller for the wedding invitation.
 * Plays the bundled Navrai Maajhi wedding song by default and supports custom MP3 uploads.
 */
class InvitationAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private customObjectUrl: string | null = null;
  private muted = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(ASSETS.defaultSong);
      el.loop = true;
      el.preload = 'auto';
      el.volume = this.muted ? 0 : 0.72;
      this.audio = el;
    }
    return this.audio;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.audio) {
      this.audio.muted = muted;
      this.audio.volume = muted ? 0 : 0.72;
    }
  }

  public setPreset(_preset: MusicPreset) {
    // Keep the user's selected wedding song playing seamlessly.
    this.ensureAudio();
  }

  public async loadCustomAudio(file: File): Promise<string> {
    const el = this.ensureAudio();
    if (!el) throw new Error('Audio playback is not supported in this browser.');

    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
    }
    this.customObjectUrl = URL.createObjectURL(file);
    el.src = this.customObjectUrl;
    el.currentTime = 0;
    el.loop = true;
    el.volume = this.muted ? 0 : 0.72;
    el.load();
    return file.name;
  }

  public start(offsetSeconds?: number) {
    const el = this.ensureAudio();
    if (!el) return;
    if (typeof offsetSeconds === 'number' && offsetSeconds >= 0 && el.readyState >= 1) {
      try {
        el.currentTime = offsetSeconds;
      } catch {
        // ignore seek before ready
      }
    }
    el.muted = this.muted;
    el.volume = this.muted ? 0 : 0.72;
    el.play().catch(() => {
      // Autoplay blocked until direct user interaction
    });
  }

  public stop() {
    if (!this.audio) return;
    this.audio.pause();
  }
}

export const audioEngine = new InvitationAudioEngine();

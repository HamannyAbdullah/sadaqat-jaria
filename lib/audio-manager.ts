// ========================================================
// صدقات جارية - المدير الصوتي العالمي (Global Audio Manager)
// يضمن تشغيل تراك صوتي واحد فقط في نفس الوقت بدون أي تداخل
// ========================================================

type AudioTrackId = 'fatiha-welcome' | 'hero-audio' | 'quran-reader' | 'emotional-dua' | string;

interface TrackEntry {
  id: string;
  pause: () => void;
  stop?: () => void;
}

class GlobalAudioManager {
  private activeTrackId: string | null = null;
  private tracks: Map<string, TrackEntry> = new Map();
  private listeners: Set<(activeId: string | null) => void> = new Set();
  private fatihaAudio: HTMLAudioElement | null = null;
  private hasInteracted = false;
  private fatihaAutoplayAttempted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initFirstInteractionUnlock();
    }
  }

  // تسجيل مسار صوتي
  public register(id: string, pauseFn: () => void, stopFn?: () => void) {
    this.tracks.set(id, { id, pause: pauseFn, stop: stopFn });
    return () => {
      this.tracks.delete(id);
      if (this.activeTrackId === id) {
        this.activeTrackId = null;
        this.notify();
      }
    };
  }

  // تشغيل مسار صوتي وإيقاف أي مسار آخر فوراً
  public play(id: string) {
    if (this.activeTrackId && this.activeTrackId !== id) {
      const prevTrack = this.tracks.get(this.activeTrackId);
      if (prevTrack) {
        try {
          prevTrack.pause();
        } catch (e) {
          console.warn('Error pausing previous track:', e);
        }
      }
      // إيقاف الفاتحة الترحيبية أيضاً إن كانت تعمل
      if (this.activeTrackId !== 'fatiha-welcome' && this.fatihaAudio && !this.fatihaAudio.paused) {
        this.fatihaAudio.pause();
      }
    }

    this.activeTrackId = id;
    this.notify();
  }

  // إيقاف مسار
  public pause(id: string) {
    if (this.activeTrackId === id) {
      this.activeTrackId = null;
      this.notify();
    }
  }

  public getActiveTrackId(): string | null {
    return this.activeTrackId;
  }

  public isPlaying(id: string): boolean {
    return this.activeTrackId === id;
  }

  // اشتراك المكونات في حالة المشغل
  public subscribe(listener: (activeId: string | null) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn(this.activeTrackId));
  }

  // ========================================================
  // سورة الفاتحة الترحيبية (الشيخ محمد الفقيه)
  // ========================================================
  public setFatihaAudioElement(audio: HTMLAudioElement) {
    this.fatihaAudio = audio;
    this.register('fatiha-welcome', () => {
      if (this.fatihaAudio && !this.fatihaAudio.paused) {
        this.fatihaAudio.pause();
      }
    });

    // محاولة التشغيل التلقائي دائماً عند تعيين عنصر الصوت الجديد أو الانتقال لصفحة جديدة
    this.attemptFatihaAutoplay();
  }

  public async attemptFatihaAutoplay() {
    if (!this.fatihaAudio) return;

    try {
      this.fatihaAudio.volume = 0.85;
      await this.fatihaAudio.play();
      this.play('fatiha-welcome');
    } catch {
      // تم حظر التشغيل التلقائي من المتصفح -> سيعمل مع أول نقرة في الصفحة
      console.log('Autoplay blocked. Waiting for first user interaction...');
      if (!this.hasInteracted) {
        this.initFirstInteractionUnlock();
      }
    }
  }

  public toggleFatiha() {
    if (!this.fatihaAudio) return;
    if (this.isPlaying('fatiha-welcome') && !this.fatihaAudio.paused) {
      this.fatihaAudio.pause();
      this.pause('fatiha-welcome');
    } else {
      this.play('fatiha-welcome');
      this.fatihaAudio.play().catch(() => {});
    }
  }

  private initFirstInteractionUnlock() {
    const handleFirstInteraction = () => {
      if (this.hasInteracted) return;
      this.hasInteracted = true;

      // إزالة المستمعين
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);

      // إذا لم يكن هناك صوت آخر يعمل، نشغل الفاتحة
      if (!this.activeTrackId && this.fatihaAudio && this.fatihaAudio.paused) {
        this.fatihaAudio.volume = 0.85;
        this.fatihaAudio.play().then(() => {
          this.play('fatiha-welcome');
        }).catch(() => {});
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true, capture: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, capture: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true, capture: true });
  }
}

export const audioManager = new GlobalAudioManager();

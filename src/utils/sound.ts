// Web Audio API synthesizer for responsive luxury arcade sound design

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  private getCtx(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideToFreq?: number
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playClick() {
    this.tone(540, 0.06, 'triangle', 0.05, 0, 720);
  }

  public playSelect() {
    this.tone(660, 0.08, 'sine', 0.06, 0, 880);
  }

  public playSuccess() {
    this.tone(523.25, 0.12, 'triangle', 0.08, 0);
    this.tone(659.25, 0.12, 'triangle', 0.08, 0.08);
    this.tone(783.99, 0.22, 'sine', 0.09, 0.16);
  }

  public playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.24, 'triangle', 0.08, idx * 0.09);
    });
  }

  public playError() {
    this.tone(240, 0.14, 'sawtooth', 0.06, 0, 160);
    this.tone(180, 0.18, 'sawtooth', 0.05, 0.09, 120);
  }

  public playBouncerLock() {
    this.tone(150, 0.25, 'sawtooth', 0.08, 0, 95);
    this.tone(110, 0.35, 'square', 0.06, 0.18, 70);
  }

  public playUnlock() {
    this.tone(440, 0.12, 'sine', 0.07, 0);
    this.tone(554.37, 0.12, 'sine', 0.07, 0.07);
    this.tone(880, 0.28, 'triangle', 0.09, 0.14);
  }

  public playTick() {
    this.tone(920, 0.04, 'sine', 0.04);
  }

  public playTakeoverAlarm() {
    this.tone(220, 0.28, 'sawtooth', 0.07, 0, 440);
    this.tone(440, 0.28, 'sawtooth', 0.07, 0.28, 190);
    this.tone(210, 0.32, 'sawtooth', 0.07, 0.56, 420);
  }
}

export const soundEngine = new SoundEngine();

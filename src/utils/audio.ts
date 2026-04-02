export class AudioManager {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private oscillator: OscillatorNode | null = null;

  constructor() {
    if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.gainNode = this.audioContext.createGain();
      this.gainNode.connect(this.audioContext.destination);
    }
  }

  playReferenceTone(frequency: number, duration: number = 1000): void {
    if (!this.audioContext || !this.gainNode) return;

    const oscillator = this.audioContext.createOscillator();
    oscillator.connect(this.gainNode);
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    this.gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    oscillator.start();

    setTimeout(() => {
      this.gainNode!.gain.exponentialRampToValueAtTime(
        0.01,
        this.audioContext!.currentTime + 0.1
      );
      oscillator.stop(this.audioContext!.currentTime + 0.1);
    }, duration);
  }

  playMetronomeClick(): void {
    if (!this.audioContext || !this.gainNode) return;

    const oscillator = this.audioContext.createOscillator();
    oscillator.connect(this.gainNode);
    oscillator.frequency.value = 1000;
    oscillator.type = 'square';

    this.gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.05);
  }

  playAccentClick(): void {
    if (!this.audioContext || !this.gainNode) return;

    const oscillator = this.audioContext.createOscillator();
    oscillator.connect(this.gainNode);
    oscillator.frequency.value = 1200;
    oscillator.type = 'square';

    this.gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.05);
  }

  playCompletionSound(): void {
    if (!this.audioContext || !this.gainNode) return;

    const frequencies = [523.25, 659.25, 783.99]; // C, E, G
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.playReferenceTone(freq, 300);
      }, index * 150);
    });
  }

  setVolume(volume: number): void {
    if (this.gainNode) {
      this.gainNode.gain.value = volume;
    }
  }
}

// String frequencies (Hz)
export const STRING_FREQUENCIES = {
  G: 196.00,
  D: 293.66,
  A: 440.00,
  E: 659.25,
};

export const audioManager = new AudioManager();

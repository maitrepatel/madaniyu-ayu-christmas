// Gentle Web Audio API Christmas music-box & sound effects engine
// Zero external audio dependencies — starts strictly on user interaction.

class ChristmasSoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.volume = 0.25;
    this.loopTimer = null;
    this.noteIndex = 0;
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.45, delay = 0, type = 'sine', gainScale = 1) {
    const ctx = this.initContext();
    if (!ctx || !freq) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    const peak = Math.max(0.001, this.volume * 0.22 * gainScale);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  // Soft Jingle Bells / Magical Chime effect for gift opening, snow burst, hug
  playChime() {
    const notes = [659.25, 659.25, 659.25, 523.25, 783.99, 659.25, 1046.5];
    const times = [0, 0.14, 0.28, 0.46, 0.58, 0.72, 0.88];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.45, times[idx], 'triangle', 1.15);
    });
  }

  // Sparkle sound for snow cloud & hug
  playSparkle() {
    const notes = [783.99, 987.77, 1174.66, 1318.51, 1567.98];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.35, idx * 0.07, 'sine', 0.9);
    });
  }

  // Gentle music-box arrangement of "We Wish You a Merry Christmas" + "Jingle Bells"
  startMusic() {
    if (this.isPlaying) return;
    this.initContext();
    this.isPlaying = true;
    this.noteIndex = 0;

    // [frequency in Hz, duration in ms]
    const melody = [
      [392.0, 400], [523.25, 400], [523.25, 220], [587.33, 220], [523.25, 220], [493.88, 220],
      [440.0, 400], [440.0, 400], [440.0, 400],
      [587.33, 400], [587.33, 220], [659.25, 220], [587.33, 220], [523.25, 220],
      [493.88, 400], [392.0, 400], [392.0, 400],
      [659.25, 400], [659.25, 220], [698.46, 220], [659.25, 220], [587.33, 220],
      [523.25, 400], [440.0, 400], [392.0, 220], [392.0, 220],
      [440.0, 400], [587.33, 400], [493.88, 400], [523.25, 850],
      [0, 350],
      // Jingle Bells chorus
      [659.25, 260], [659.25, 260], [659.25, 500],
      [659.25, 260], [659.25, 260], [659.25, 500],
      [659.25, 260], [783.99, 260], [523.25, 360], [587.33, 200], [659.25, 800],
      [698.46, 260], [698.46, 260], [698.46, 360], [698.46, 200],
      [698.46, 260], [659.25, 260], [659.25, 260], [659.25, 180], [659.25, 180],
      [659.25, 260], [587.33, 260], [587.33, 260], [659.25, 260], [587.33, 450], [783.99, 600],
      [0, 500],
    ];

    const step = () => {
      if (!this.isPlaying) return;
      const [freq, ms] = melody[this.noteIndex % melody.length];
      if (freq > 0) {
        this.playTone(freq, ms / 1000 + 0.25, 0, 'sine', 0.65);
        // soft harmonic octave
        this.playTone(freq * 0.5, ms / 1000 + 0.3, 0, 'triangle', 0.2);
      }
      this.noteIndex += 1;
      this.loopTimer = setTimeout(step, ms);
    };

    step();
  }

  stopMusic() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
  }
}

export const soundEngine = new ChristmasSoundEngine();

// Pure Web Audio API romantic piano & warm strings synthesizer
// Zero external MP3 dependencies — boosted, compressed & crystal clear on laptop/phone speakers.

export interface TrackInfo {
  id: string;
  title: string;
  mood: string;
  tempoBpm: number;
}

export const ROMANTIC_TRACKS: TrackInfo[] = [
  {
    id: 'vela-y-corazon',
    title: 'Luz de Tu Corazón',
    mood: 'Piano romántico y cuerdas cálidas',
    tempoBpm: 68,
  },
  {
    id: 'siempre-contigo',
    title: 'Promesa de Invierno',
    mood: 'Arpa dulce y melodía de amor',
    tempoBpm: 74,
  },
  {
    id: 'bajo-las-estrellas',
    title: 'Bajo las Luces Contigo',
    mood: 'Balada nocturna suave',
    tempoBpm: 66,
  },
];

// Frequencies helper (Hz)
const NOTE: Record<string, number> = {
  G2: 98.0, A2: 110.0, B2: 123.47,
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.0, Bb5: 932.33, B5: 987.77,
  C6: 1046.5, D6: 1174.66, E6: 1318.51,
};

interface StepNote {
  melody?: string;
  harmony?: string;
  chord?: string[];
  bass?: string;
  beatDur?: number; // in eighth-note steps
}

// Track 1: Deeply romantic cinematic piano ballad (Cmaj9 -> G/B -> Am7 -> Fmaj7)
const TRACK_VELA: StepNote[] = [
  { bass: 'C3', chord: ['G3', 'B3', 'D4', 'E4'], melody: 'E5', beatDur: 8 },
  { harmony: 'G4' },
  { melody: 'D5' },
  { harmony: 'B4' },
  { melody: 'C5' },
  { harmony: 'E4' },
  { melody: 'G5' },
  { harmony: 'B4' },
  { bass: 'B2', chord: ['G3', 'D4', 'G4'], melody: 'D5', beatDur: 8 },
  { harmony: 'G4' },
  { melody: 'B4' },
  { harmony: 'D5' },
  { melody: 'E5' },
  { harmony: 'D5' },
  { melody: 'B4' },
  { harmony: 'G4' },
  { bass: 'A2', chord: ['E3', 'G3', 'C4', 'E4'], melody: 'C5', beatDur: 8 },
  { harmony: 'E4' },
  { melody: 'E5' },
  { harmony: 'G4' },
  { melody: 'A5' },
  { harmony: 'G5' },
  { melody: 'E5' },
  { harmony: 'C5' },
  { bass: 'F3', chord: ['A3', 'C4', 'E4'], melody: 'D5', beatDur: 8 },
  { harmony: 'C4' },
  { melody: 'E5' },
  { harmony: 'A4' },
  { melody: 'C5' },
  { harmony: 'G4' },
  { melody: 'A4' },
  { harmony: 'C5' },
  { bass: 'C3', chord: ['E3', 'G3', 'B3', 'D4'], melody: 'G5', beatDur: 8 },
  { harmony: 'E4' },
  { melody: 'A5' },
  { harmony: 'G5' },
  { melody: 'E5' },
  { harmony: 'B4' },
  { melody: 'G5' },
  { harmony: 'D5' },
  { bass: 'E3', chord: ['G3', 'B3', 'D4'], melody: 'B5', beatDur: 8 },
  { harmony: 'D4' },
  { melody: 'A5' },
  { harmony: 'G5' },
  { melody: 'E5' },
  { harmony: 'B4' },
  { melody: 'D5' },
  { harmony: 'G4' },
  { bass: 'F3', chord: ['A3', 'C4', 'E4'], melody: 'A5', beatDur: 8 },
  { harmony: 'C4' },
  { melody: 'G5' },
  { harmony: 'E5' },
  { melody: 'F5' },
  { harmony: 'C5' },
  { melody: 'E5' },
  { harmony: 'A4' },
  { bass: 'G2', chord: ['D3', 'G3', 'B3', 'C4'], melody: 'D5', beatDur: 8 },
  { harmony: 'G4' },
  { melody: 'E5' },
  { harmony: 'B4' },
  { melody: 'C5' },
  { harmony: 'G4' },
  { melody: 'G4' },
  {},
];

// Track 2: Sweet romantic harp waltz in G Major
const TRACK_PROMESA: StepNote[] = [
  { bass: 'G2', chord: ['B3', 'D4', 'Fs4'], melody: 'B5', beatDur: 6 },
  { harmony: 'D4' },
  { melody: 'A5' },
  { melody: 'G5' },
  { melody: 'Fs5' },
  { harmony: 'B4' },
  { bass: 'E3', chord: ['G3', 'B3', 'D4', 'Fs4'], melody: 'G5', beatDur: 6 },
  { harmony: 'D4' },
  { melody: 'Fs5' },
  { melody: 'E5' },
  { melody: 'D5' },
  { harmony: 'B4' },
  { bass: 'C3', chord: ['E3', 'G3', 'B3'], melody: 'E5', beatDur: 6 },
  { harmony: 'G4' },
  { melody: 'G5' },
  { melody: 'B5' },
  { melody: 'A5' },
  { melody: 'G5' },
  { bass: 'D3', chord: ['A3', 'D4', 'Fs4'], melody: 'Fs5', beatDur: 6 },
  { harmony: 'A4' },
  { melody: 'E5' },
  { melody: 'D5' },
  { melody: 'E5' },
  { harmony: 'A4' },
  { bass: 'G2', chord: ['B3', 'D4', 'Fs4'], melody: 'D5', beatDur: 6 },
  { harmony: 'G4' },
  { melody: 'G5' },
  { melody: 'A5' },
  { melody: 'B5' },
  { harmony: 'D5' },
  { bass: 'C3', chord: ['E3', 'G3', 'B3'], melody: 'C6', beatDur: 6 },
  { harmony: 'G4' },
  { melody: 'B5' },
  { melody: 'A5' },
  { melody: 'G5' },
  { harmony: 'E5' },
  { bass: 'D3', chord: ['A3', 'C4', 'Fs4'], melody: 'A5', beatDur: 6 },
  { harmony: 'D4' },
  { melody: 'G5' },
  { melody: 'Fs5' },
  { melody: 'D5' },
  { harmony: 'A4' },
  { bass: 'G2', chord: ['B3', 'D4', 'G4'], melody: 'G5', beatDur: 6 },
  { harmony: 'D4' },
  { melody: 'B4' },
  {},
  {},
  {},
];

// Track 3: Warm candlelit nocturnal ballad in Eb Major
const TRACK_NOCHE: StepNote[] = [
  { bass: 'Eb3', chord: ['G3', 'Bb3', 'D4'], melody: 'Bb4', beatDur: 8 },
  { harmony: 'G4' },
  { melody: 'C5' },
  { harmony: 'G4' },
  { melody: 'Eb5' },
  { harmony: 'Bb4' },
  { melody: 'D5' },
  { harmony: 'G4' },
  { bass: 'C3', chord: ['Eb3', 'G3', 'Bb3'], melody: 'C5', beatDur: 8 },
  { harmony: 'G4' },
  { melody: 'Eb5' },
  { harmony: 'Bb4' },
  { melody: 'G5' },
  { harmony: 'Eb5' },
  { melody: 'F5' },
  { harmony: 'C5' },
  { bass: 'Ab3', chord: ['C4', 'Eb4', 'G4'], melody: 'Eb5', beatDur: 8 },
  { harmony: 'C5' },
  { melody: 'C5' },
  { harmony: 'G4' },
  { melody: 'Bb4' },
  { harmony: 'G4' },
  { melody: 'C5' },
  { harmony: 'Eb4' },
  { bass: 'Bb3', chord: ['D4', 'F4', 'Ab4'], melody: 'D5', beatDur: 8 },
  { harmony: 'F4' },
  { melody: 'Eb5' },
  { harmony: 'Bb4' },
  { melody: 'F5' },
  { harmony: 'D5' },
  { melody: 'Bb4' },
  { harmony: 'F4' },
];

const SEQUENCES: Record<string, StepNote[]> = {
  'vela-y-corazon': TRACK_VELA,
  'siempre-contigo': TRACK_PROMESA,
  'bajo-las-estrellas': TRACK_NOCHE,
};

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private timer: number | null = null;
  private stepIndex = 0;
  private trackId = ROMANTIC_TRACKS[0].id;
  private playing = false;
  private volume = 0.85;

  private ensureContext(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        // Gentle compressor so music sounds rich, loud, and warm without distortion
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -16;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 4;
        this.compressor.attack.value = 0.01;
        this.compressor.release.value = 0.2;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;

        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);
      }

      if (this.ctx.state !== 'running') {
        void this.ctx.resume();
      }

      // Unlock audio buffer on iOS/mobile Safari & strict iframes
      const silentBuf = this.ctx.createBuffer(1, 1, 22050);
      const src = this.ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(this.ctx.destination);
      src.start(0);

      return this.ctx;
    } catch {
      return null;
    }
  }

  // Rich warm piano voice — bright & audible on laptop/mobile speakers
  private playPianoNote(freq: number, time: number, duration: number, level = 0.42) {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, time);
    filter.frequency.exponentialRampToValueAtTime(980, time + duration * 0.85);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.26;
    const g3 = this.ctx.createGain();
    g3.gain.value = 0.55;

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(level * 0.5, time + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc3.start(time);
    osc1.stop(time + duration + 0.08);
    osc2.stop(time + duration + 0.08);
    osc3.stop(time + duration + 0.08);
  }

  // Warm velvety strings pad
  private playWarmStrings(freqs: number[], time: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    freqs.forEach((freq) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(860, time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.09, time + 0.45);
      gain.gain.linearRampToValueAtTime(0.055, time + duration * 0.72);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + duration + 0.55);
    });
  }

  public start(trackId?: string) {
    if (trackId) {
      this.trackId = trackId;
      this.stepIndex = 0;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.playing) return;
    this.playing = true;

    const scheduleStep = () => {
      if (!this.playing || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const track = ROMANTIC_TRACKS.find((t) => t.id === this.trackId) ?? ROMANTIC_TRACKS[0];
      const seq = SEQUENCES[track.id] ?? TRACK_VELA;
      const stepMs = (60_000 / track.tempoBpm) / 2;
      const now = this.ctx.currentTime + 0.02;

      const step = seq[this.stepIndex % seq.length];
      if (step?.chord) {
        const chordDurSec = ((step.beatDur ?? 8) * stepMs) / 1000;
        const freqs = step.chord.map((n) => NOTE[n]).filter(Boolean);
        this.playWarmStrings(freqs, now, chordDurSec);
      }
      if (step?.bass && NOTE[step.bass]) {
        this.playPianoNote(NOTE[step.bass], now, 3.0, 0.28);
      }
      if (step?.harmony && NOTE[step.harmony]) {
        this.playPianoNote(NOTE[step.harmony], now, 1.8, 0.18);
      }
      if (step?.melody && NOTE[step.melody]) {
        this.playPianoNote(NOTE[step.melody], now, 2.4, 0.42);
      }

      this.stepIndex = (this.stepIndex + 1) % seq.length;
      this.timer = window.setTimeout(scheduleStep, stepMs);
    };

    scheduleStep();
  }

  public stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public setTrack(trackId: string) {
    const wasPlaying = this.playing;
    this.stop();
    this.trackId = trackId;
    this.stepIndex = 0;
    if (wasPlaying) {
      this.start();
    }
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public playChime() {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + 0.02;
      const chimeNotes = ['C5', 'E5', 'G5', 'B5', 'C6'];
      chimeNotes.forEach((n, idx) => {
        this.playPianoNote(NOTE[n], now + idx * 0.06, 1.4, 0.26);
      });
    } catch {
      // Ignore if audio context is blocked
    }
  }
}

export const musicEngine = new RomanticMusicEngine();
